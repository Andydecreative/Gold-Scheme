import type { Env } from '../types';
import { errorResponse, json } from '../lib/http';
import { sendMsg91Otp, verifyMsg91Otp } from './msg91';

const OTP_TTL_MINUTES = 5;
const OTP_MAX_ATTEMPTS = 5;
const SESSION_TTL_DAYS = 7;
const DEV_MOCK_OTP = '123456';

function isFixedTest(env: Env): boolean {
  return env.ENVIRONMENT === 'staging' && env.AUTH_PROVIDER === 'test';
}
function isOtpTest(env: Env): boolean { return isMock(env) || isFixedTest(env); }
function testMobile(env: Env): string { return env.TEST_CUSTOMER_MOBILE || ''; }
function testOtp(env: Env): string { return env.TEST_CUSTOMER_OTP || ''; }
const DEV_SECRET = 'local-development-only-not-for-deployment';

function isMock(env: Env): boolean {
  return env.ENVIRONMENT === 'development' && env.AUTH_PROVIDER === 'mock';
}
function secret(env: Env, value: string | undefined): string {
  return value || (isMock(env) ? DEV_SECRET : '');
}
function randomToken(bytes = 32): string {
  const data = crypto.getRandomValues(new Uint8Array(bytes));
  return btoa(String.fromCharCode(...data)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}
async function sha256(value: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
async function hmac(value: string, keyText: string): Promise<string> {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(keyText), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(value));
  return [...new Uint8Array(signature)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
function validMobile(value: unknown): value is string {
  return typeof value === 'string' && /^\+91[6-9]\d{9}$/.test(value);
}
async function bodyJson(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const value: unknown = await request.json();
    return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : null;
  } catch { return null; }
}
async function verifyTurnstile(token: unknown, request: Request, env: Env): Promise<boolean> {
  if (isMock(env) || isFixedTest(env)) return true;
  if (typeof token !== 'string' || !token || !env.TURNSTILE_SECRET_KEY) return false;
  const form = new FormData();
  form.set('secret', env.TURNSTILE_SECRET_KEY);
  form.set('response', token);
  const ip = request.headers.get('CF-Connecting-IP');
  if (ip) form.set('remoteip', ip);
  const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form, signal: AbortSignal.timeout(8000) });
  if (!response.ok) return false;
  const result = await response.json() as { success?: boolean; hostname?: string };
  return result.success === true && result.hostname === new URL(env.APP_ORIGIN).hostname;
}
function cookieValue(request: Request, name: string): string | null {
  for (const part of (request.headers.get('Cookie') || '').split(';')) {
    const [key, ...rest] = part.trim().split('=');
    if (key === name) return rest.join('=') || null;
  }
  return null;
}

export async function requestCustomerOtp(request: Request, env: Env, requestId: string): Promise<Response> {
  const otpSecret = secret(env, env.OTP_HMAC_SECRET || env.TEST_CUSTOMER_OTP);
  if ((!isOtpTest(env) && (env.AUTH_PROVIDER !== 'sms' || !env.MSG91_AUTHKEY || !env.MSG91_TEMPLATE_ID || !otpSecret || !env.TURNSTILE_SECRET_KEY)) || !otpSecret || (isFixedTest(env) && (!testMobile(env) || !testOtp(env)))) {
    return errorResponse(503, 'auth_unavailable', 'Sign-in is temporarily unavailable.', requestId);
  }
  const body = await bodyJson(request);
  if (!body || !validMobile(body.mobile)) return errorResponse(400, 'invalid_request', 'Enter a valid Indian mobile number.', requestId);
  if (isFixedTest(env) && body.mobile !== testMobile(env)) return errorResponse(404, 'account_not_found', 'No test account is available for this mobile number.', requestId);
  if (!await verifyTurnstile(body.turnstileToken, request, env)) return errorResponse(400, 'verification_required', 'Complete the security check and try again.', requestId);

  const ipHash = await sha256(request.headers.get('CF-Connecting-IP') || 'local-development');
  const recent = await env.DB.prepare(`
    SELECT COUNT(*) AS total FROM otp_challenges
     WHERE created_at >= strftime('%Y-%m-%dT%H:%M:%fZ', 'now', '-1 hour')
       AND (mobile_e164 = ? OR request_ip_hash = ?)
  `).bind(body.mobile, ipHash).first<{ total: number }>();
  if ((recent?.total ?? 0) >= 5) return errorResponse(429, 'rate_limited', 'Too many requests. Please try again later.', requestId);

  let providerRequestId = isMock(env) ? 'development-mock' : 'fixed-test';
  if (!isOtpTest(env)) {
    try { providerRequestId = await sendMsg91Otp(env, body.mobile); }
    catch {
      console.error(JSON.stringify({ level: 'error', requestId, msg: 'OTP provider request failed' }));
      return errorResponse(502, 'otp_delivery_failed', 'We could not send a code. Please try again later.', requestId);
    }
  }
  const challengeId = crypto.randomUUID();
  const expiresAt = new Date(Date.now() + OTP_TTL_MINUTES * 60_000).toISOString();
  const provider = isMock(env) ? 'MOCK' : isFixedTest(env) ? 'TEST' : 'MSG91';
  const binding = await hmac(isMock(env) ? `${body.mobile}|${DEV_MOCK_OTP}` : isFixedTest(env) ? `${body.mobile}|${testOtp(env)}` : `${body.mobile}|${providerRequestId}`, otpSecret);
  await env.DB.prepare(`
    INSERT INTO otp_challenges (id, mobile_e164, purpose, code_hmac, expires_at, max_attempts, request_ip_hash, provider, provider_message_id)
    VALUES (?, ?, 'LOGIN', ?, ?, ?, ?, ?, ?)
  `).bind(challengeId, body.mobile, binding, expiresAt, OTP_MAX_ATTEMPTS, ipHash, provider, providerRequestId).run();
  return json({ ok: true, challengeId, expiresInSeconds: OTP_TTL_MINUTES * 60, ...(isMock(env) ? { developmentOtp: DEV_MOCK_OTP } : {}) });
}

export async function verifyCustomerOtp(request: Request, env: Env, requestId: string): Promise<Response> {
  const sessionSecret = secret(env, env.SESSION_SECRET);
  const otpSecret = secret(env, env.OTP_HMAC_SECRET || env.TEST_CUSTOMER_OTP);
  if (!sessionSecret || !otpSecret || (!isOtpTest(env) && (env.AUTH_PROVIDER !== 'sms' || !env.MSG91_AUTHKEY)) || (isFixedTest(env) && (!testMobile(env) || !testOtp(env)))) {
    return errorResponse(503, 'auth_unavailable', 'Sign-in is temporarily unavailable.', requestId);
  }
  const body = await bodyJson(request);
  if (!body || !validMobile(body.mobile) || typeof body.challengeId !== 'string' || typeof body.otp !== 'string' || !/^\d{6}$/.test(body.otp)) {
    return errorResponse(400, 'invalid_request', 'Enter your mobile number and six-digit code.', requestId);
  }
  const provider = isMock(env) ? 'MOCK' : isFixedTest(env) ? 'TEST' : 'MSG91';
  const challenge = await env.DB.prepare(`
    SELECT id, code_hmac, expires_at, attempts, max_attempts, consumed_at, provider_message_id
      FROM otp_challenges WHERE id = ? AND mobile_e164 = ? AND purpose = 'LOGIN' AND provider = ?
  `).bind(body.challengeId, body.mobile, provider).first<{ id: string; code_hmac: string; expires_at: string; attempts: number; max_attempts: number; consumed_at: string | null; provider_message_id: string | null }>();
  if (!challenge || challenge.consumed_at || challenge.expires_at <= new Date().toISOString() || challenge.attempts >= challenge.max_attempts) {
    return errorResponse(400, 'invalid_or_expired_code', 'The code is invalid or expired. Request a new one.', requestId);
  }
  const attempt = await env.DB.prepare('UPDATE otp_challenges SET attempts = attempts + 1 WHERE id = ? AND consumed_at IS NULL AND attempts < max_attempts').bind(challenge.id).run();
  if ((attempt.meta?.changes ?? 0) !== 1) return errorResponse(400, 'invalid_or_expired_code', 'The code is invalid or expired. Request a new one.', requestId);

  let verified = false;
  if (isOtpTest(env)) {
    const expectedOtp = isMock(env) ? DEV_MOCK_OTP : testOtp(env);
    const expected = await hmac(`${body.mobile}|${expectedOtp}`, otpSecret);
    verified = body.mobile === (isMock(env) ? body.mobile : testMobile(env)) && body.otp === expectedOtp && expected === challenge.code_hmac;
  } else {
    try { verified = await verifyMsg91Otp(env, body.mobile, body.otp); }
    catch { return errorResponse(502, 'verification_unavailable', 'We could not verify the code. Please try again.', requestId); }
  }
  if (!verified) return errorResponse(400, 'invalid_or_expired_code', 'The code is invalid or expired. Request a new one.', requestId);

  const user = await env.DB.prepare("SELECT id, role, status FROM users WHERE mobile_e164 = ? AND role = 'CUSTOMER'").bind(body.mobile).first<{ id: string; role: string; status: string }>();
  if (!user || user.status !== 'ACTIVE') {
    await env.DB.prepare('UPDATE otp_challenges SET consumed_at = ? WHERE id = ? AND consumed_at IS NULL').bind(new Date().toISOString(), challenge.id).run();
    return errorResponse(401, 'sign_in_unavailable', 'We could not sign you in. Please contact the showroom.', requestId);
  }
  const consumed = await env.DB.prepare('UPDATE otp_challenges SET consumed_at = ? WHERE id = ? AND consumed_at IS NULL AND attempts <= max_attempts').bind(new Date().toISOString(), challenge.id).run();
  if ((consumed.meta?.changes ?? 0) !== 1) return errorResponse(400, 'invalid_or_expired_code', 'The code is invalid or expired. Request a new one.', requestId);

  const rawSession = randomToken();
  const tokenHash = await hmac(rawSession, sessionSecret);
  const csrfToken = await hmac(rawSession + '|csrf', sessionSecret);
  const csrfHash = await hmac(csrfToken, sessionSecret);
  const expiresAt = new Date(Date.now() + SESSION_TTL_DAYS * 86_400_000).toISOString();
  await env.DB.prepare('INSERT INTO sessions (token_hash, user_id, csrf_secret, expires_at) VALUES (?, ?, ?, ?)').bind(tokenHash, user.id, csrfHash, expiresAt).run();
  const cookie = `__Host-gold_session=${rawSession}; Path=/; HttpOnly; Secure; SameSite=None; Max-Age=${SESSION_TTL_DAYS * 86400}`;
  return json({ ok: true, user: { id: user.id, role: user.role }, csrfToken }, 200, { 'Set-Cookie': cookie });
}

export async function currentCustomer(request: Request, env: Env, requestId: string): Promise<Response> {
  const sessionSecret = secret(env, env.SESSION_SECRET);
  if (!sessionSecret) return errorResponse(503, 'auth_unavailable', 'Sign-in is temporarily unavailable.', requestId);
  const rawSession = cookieValue(request, '__Host-gold_session');
  if (!rawSession) return errorResponse(401, 'unauthorized', 'Sign in required.', requestId);
  const tokenHash = await hmac(rawSession, sessionSecret);
  const session = await env.DB.prepare(`
    SELECT u.id, u.role, u.status, s.expires_at FROM sessions s JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = ? AND s.revoked_at IS NULL AND s.expires_at > ?
  `).bind(tokenHash, new Date().toISOString()).first<{ id: string; role: string; status: string; expires_at: string }>();
  if (!session || session.status !== 'ACTIVE' || session.role !== 'CUSTOMER') return errorResponse(401, 'unauthorized', 'Sign in required.', requestId);
  const csrfToken = await hmac(rawSession + '|csrf', sessionSecret);
  return json({ ok: true, user: { id: session.id, role: session.role }, csrfToken, expiresAt: session.expires_at });
}

export async function logoutCustomer(request: Request, env: Env, requestId: string): Promise<Response> {
  const sessionSecret = secret(env, env.SESSION_SECRET);
  const rawSession = cookieValue(request, '__Host-gold_session');
  const csrfToken = request.headers.get('X-CSRF-Token');
  if (!sessionSecret) return errorResponse(503, 'auth_unavailable', 'Sign-in is temporarily unavailable.', requestId);
  if (!rawSession || !csrfToken) return errorResponse(401, 'unauthorized', 'Sign in required.', requestId);
  const tokenHash = await hmac(rawSession, sessionSecret);
  const csrfHash = await hmac(csrfToken, sessionSecret);
  const session = await env.DB.prepare('SELECT token_hash FROM sessions WHERE token_hash = ? AND csrf_secret = ? AND revoked_at IS NULL AND expires_at > ?')
    .bind(tokenHash, csrfHash, new Date().toISOString()).first();
  if (!session) return errorResponse(403, 'csrf_failed', 'Request could not be verified.', requestId);
  await env.DB.prepare('UPDATE sessions SET revoked_at = ? WHERE token_hash = ? AND revoked_at IS NULL').bind(new Date().toISOString(), tokenHash).run();
  return json({ ok: true }, 200, { 'Set-Cookie': '__Host-gold_session=; Path=/; HttpOnly; Secure; SameSite=None; Max-Age=0' });
}

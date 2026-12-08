import type { Env } from '../types';
import { errorResponse, json } from '../lib/http';

const SESSION_TTL_DAYS = 7;
const CERT_URL = 'https://www.googleapis.com/service_accounts/v1/jwk/securetoken@system.gserviceaccount.com';
type FirebaseClaims = { aud?: string; iss?: string; sub?: string; exp?: number; iat?: number; auth_time?: number; email?: string; email_verified?: boolean; name?: string };

function decodePart(value: string): Record<string, unknown> {
  const normalized = value.replace(/-/g, '+').replace(/_/g, '/');
  return JSON.parse(atob(normalized.padEnd(Math.ceil(normalized.length / 4) * 4, '='))) as Record<string, unknown>;
}
function cookieToken(bytes = 32): string {
  const data = crypto.getRandomValues(new Uint8Array(bytes));
  return btoa(String.fromCharCode(...data)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}
async function hmac(value: string, keyText: string): Promise<string> {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(keyText), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const signature = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(value));
  return [...new Uint8Array(signature)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
async function verifyFirebaseToken(token: unknown, projectId: string): Promise<FirebaseClaims | null> {
  if (typeof token !== 'string' || token.length > 12000) return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  try {
    const header = decodePart(parts[0]);
    const claims = decodePart(parts[1]) as FirebaseClaims;
    if (header.alg !== 'RS256' || typeof header.kid !== 'string') return null;
    const now = Math.floor(Date.now() / 1000);
    if (claims.aud !== projectId || claims.iss !== `https://securetoken.google.com/${projectId}`
      || typeof claims.sub !== 'string' || claims.sub.length < 1 || claims.sub.length > 128
      || typeof claims.exp !== 'number' || claims.exp <= now
      || typeof claims.iat !== 'number' || claims.iat > now + 60
      || typeof claims.auth_time !== 'number' || claims.auth_time > now + 60 || now - claims.auth_time > 86400
      || typeof claims.email !== 'string' || claims.email.length > 254
      || claims.email_verified !== true) return null;
    const response = await fetch(CERT_URL, { cf: { cacheTtl: 300, cacheEverything: true } });
    if (!response.ok) return null;
    const jwks = await response.json() as { keys?: JsonWebKey[] };
    const jwk = jwks.keys?.find((key) => (key as JsonWebKey & { kid?: string }).kid === header.kid);
    if (!jwk) return null;
    const publicKey = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    const signed = new TextEncoder().encode(parts[0] + '.' + parts[1]);
    const signatureText = parts[2].replace(/-/g, '+').replace(/_/g, '/');
    const signature = Uint8Array.from(atob(signatureText.padEnd(Math.ceil(signatureText.length / 4) * 4, '=')), (char) => char.charCodeAt(0));
    return await crypto.subtle.verify('RSASSA-PKCS1-v1_5', publicKey, signature, signed) ? claims : null;
  } catch { return null; }
}
async function bodyJson(request: Request): Promise<Record<string, unknown> | null> {
  try { const value: unknown = await request.json(); return value && typeof value === 'object' && !Array.isArray(value) ? value as Record<string, unknown> : null; }
  catch { return null; }
}

export async function exchangeFirebaseSession(request: Request, env: Env, requestId: string): Promise<Response> {
  if (!env.FIREBASE_PROJECT_ID || !env.SESSION_SECRET || env.AUTH_PROVIDER !== 'google') {
    return errorResponse(503, 'auth_unavailable', 'Google sign-in is not configured on the server.', requestId);
  }
  const body = await bodyJson(request);
  if (!body || typeof body.idToken !== 'string' || typeof body.fullName !== 'string'
    || body.fullName.trim().length < 2 || body.fullName.trim().length > 120
    || typeof body.mobile !== 'string' || !/^\+91[6-9]\d{9}$/.test(body.mobile)) {
    return errorResponse(400, 'invalid_request', 'Enter your full name and a valid Indian mobile number.', requestId);
  }
  const claims = await verifyFirebaseToken(body.idToken, env.FIREBASE_PROJECT_ID);
  if (!claims) return errorResponse(401, 'invalid_identity', 'Google identity could not be verified. Please sign in again.', requestId);
  const email = claims.email!.trim().toLowerCase();
  const existing = await env.DB.prepare("SELECT id, role, status FROM users WHERE firebase_uid = ? AND role = 'CUSTOMER'").bind(claims.sub!).first<{ id: string; role: string; status: string }>();
  if (existing && existing.status !== 'ACTIVE') return errorResponse(403, 'account_unavailable', 'This customer account is unavailable. Please contact the showroom.', requestId);
  if (!existing) {
    const conflict = await env.DB.prepare("SELECT id FROM users WHERE mobile_e164 = ? OR email = ?").bind(body.mobile, email).first();
    if (conflict) return errorResponse(409, 'account_link_required', 'An account may already exist with these details. Please contact the showroom to link it securely.', requestId);
  }
  const userId = existing?.id || crypto.randomUUID();
  const customerCode = 'SAJ-' + cookieToken(6).toUpperCase().replace(/[-_]/g, '').slice(0, 8);
  const rawSession = cookieToken();
  const tokenHash = await hmac(rawSession, env.SESSION_SECRET);
  const csrfToken = await hmac(rawSession + '|csrf', env.SESSION_SECRET);
  const csrfHash = await hmac(csrfToken, env.SESSION_SECRET);
  const expiresAt = new Date(Date.now() + SESSION_TTL_DAYS * 86400000).toISOString();
  if (existing) {
    await env.DB.prepare('INSERT INTO sessions (token_hash, user_id, csrf_secret, expires_at) VALUES (?, ?, ?, ?)').bind(tokenHash, userId, csrfHash, expiresAt).run();
  } else {
    await env.DB.batch([
      env.DB.prepare("INSERT INTO users (id, role, mobile_e164, email, firebase_uid, last_login_at) VALUES (?, 'CUSTOMER', ?, ?, ?, ?)").bind(userId, body.mobile, email, claims.sub, new Date().toISOString()),
      env.DB.prepare('INSERT INTO customer_profiles (user_id, customer_code, full_name, email) VALUES (?, ?, ?, ?)').bind(userId, customerCode, body.fullName.trim(), email),
      env.DB.prepare('INSERT INTO sessions (token_hash, user_id, csrf_secret, expires_at) VALUES (?, ?, ?, ?)').bind(tokenHash, userId, csrfHash, expiresAt),
    ]);
  }
  const cookie = `__Host-gold_session=${rawSession}; Path=/; HttpOnly; Secure; SameSite=None; Max-Age=${SESSION_TTL_DAYS * 86400}`;
  return json({ ok: true, user: { id: userId, role: 'CUSTOMER' }, csrfToken, isNewCustomer: !existing }, 200, { 'Set-Cookie': cookie });
}

import type { Env } from '../types';

interface Msg91Result {
  type?: string;
  request_id?: string;
  message?: string;
}

export async function sendMsg91Otp(env: Env, mobileE164: string): Promise<string> {
  if (!env.MSG91_AUTHKEY || !env.MSG91_TEMPLATE_ID) {
    throw new Error('MSG91 is not configured');
  }

  const url = new URL('https://control.msg91.com/api/v5/otp');
  url.searchParams.set('template_id', env.MSG91_TEMPLATE_ID);
  url.searchParams.set('mobile', mobileE164.replace('+', ''));
  url.searchParams.set('otp_length', '6');
  url.searchParams.set('otp_expiry', '5');
  url.searchParams.set('realTimeResponse', '1');

  const response = await fetch(url, {
    method: 'POST',
    headers: { authkey: env.MSG91_AUTHKEY, 'content-type': 'application/json' },
    body: JSON.stringify({}),
    signal: AbortSignal.timeout(10_000),
  });
  const result = await response.json() as Promise<Msg91Result>;
  if (!response.ok || result.type !== 'success' || !result.request_id) {
    throw new Error('MSG91 OTP request failed');
  }
  return result.request_id;
}

export async function verifyMsg91Otp(
  env: Env,
  mobileE164: string,
  otp: string,
): Promise<boolean> {
  if (!env.MSG91_AUTHKEY) throw new Error('MSG91 is not configured');

  const url = new URL('https://control.msg91.com/api/v5/otp/verify');
  url.searchParams.set('mobile', mobileE164.replace('+', ''));
  url.searchParams.set('otp', otp);

  const response = await fetch(url, {
    method: 'GET',
    headers: { authkey: env.MSG91_AUTHKEY },
    signal: AbortSignal.timeout(10_000),
  });
  const result = await response.json<Msg91Result>();
  // MSG91 can return HTTP 200 for an invalid or expired OTP. Check the response type.
  return response.ok && result.type === 'success';
}

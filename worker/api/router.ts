import type { Env } from '../types';
import { errorResponse, json } from '../lib/http';
import { currentCustomer, logoutCustomer, requestCustomerOtp, verifyCustomerOtp } from '../auth/customer';
import { exchangeFirebaseSession } from '../auth/firebase';

export interface RequestContext {
  request: Request;
  env: Env;
  ctx: ExecutionContext;
  url: URL;
  requestId: string;
}
type Handler = (c: RequestContext) => Promise<Response> | Response;
const routes = new Map<string, Handler>();

routes.set('GET /api/health', async ({ env }) => {
  let database: 'ok' | 'unavailable' = 'ok';
  try { await env.DB.prepare('SELECT 1').first(); } catch { database = 'unavailable'; }
  return json({ status: database === 'ok' ? 'ok' : 'degraded', environment: env.ENVIRONMENT, database });
});

routes.set('GET /api/public/schemes', async ({ env }) => {
  const now = new Date().toISOString();
  const result = await env.DB.prepare(`
    SELECT s.code, s.scheme_type, s.gold_purity, v.version_number, v.name, v.description,
           v.duration_months, v.fixed_instalment_paise, v.min_contribution_paise,
           v.max_contribution_paise, v.payment_frequency, v.due_day_of_month,
           v.terms_markdown, v.terms_sha256, v.published_at
      FROM schemes s JOIN scheme_versions v ON v.scheme_id = s.id
     WHERE s.is_available = 1 AND (s.available_from IS NULL OR s.available_from <= ?)
       AND (s.available_until IS NULL OR s.available_until > ?) AND v.status = 'PUBLISHED'
       AND v.version_number = (SELECT MAX(v2.version_number) FROM scheme_versions v2
         WHERE v2.scheme_id = s.id AND v2.status = 'PUBLISHED')
     ORDER BY s.scheme_type, s.gold_purity, v.name
  `).bind(now, now).all();
  return json({ schemes: result.results, asOf: now });
});

routes.set('GET /api/public/rates', async ({ env }) => {
  const now = new Date().toISOString();
  const result = await env.DB.prepare(`
    SELECT r.purity, r.price_per_gram_paise, r.currency, r.effective_from FROM gold_rates r
     WHERE r.approval_status = 'APPROVED' AND r.effective_from <= ?
       AND r.effective_from = (SELECT MAX(r2.effective_from) FROM gold_rates r2
         WHERE r2.purity = r.purity AND r2.approval_status = 'APPROVED' AND r2.effective_from <= ?)
     ORDER BY r.purity
  `).bind(now, now).all();
  return json({ rates: result.results, asOf: now, purpose: 'DISPLAY_ONLY' });
});

routes.set('POST /api/auth/firebase/session', ({ request, env, requestId }) => exchangeFirebaseSession(request, env, requestId));
routes.set('GET /api/auth/me', ({ request, env, requestId }) => currentCustomer(request, env, requestId));
routes.set('POST /api/auth/otp/request', ({ request, env, requestId }) => requestCustomerOtp(request, env, requestId));
routes.set('POST /api/auth/otp/verify', ({ request, env, requestId }) => verifyCustomerOtp(request, env, requestId));
routes.set('POST /api/auth/logout', ({ request, env, requestId }) => logoutCustomer(request, env, requestId));
routes.set('POST /api/admin/auth/login', ({ requestId }) =>
  errorResponse(501, 'not_implemented', 'Staff sign-in is not available yet.', requestId));

function configProblem(env: Env): string | null {
  if (env.AUTH_PROVIDER === 'mock' && env.ENVIRONMENT !== 'development') return 'mock authentication provider is not permitted outside development';
  if (env.AUTH_PROVIDER === 'test' && (env.ENVIRONMENT !== 'staging' || !env.TEST_CUSTOMER_MOBILE || !env.TEST_CUSTOMER_OTP)) return 'fixed OTP authentication is permitted only on configured staging';
  if (env.ENVIRONMENT === 'production' && env.AUTH_PROVIDER !== 'google') return 'production requires Firebase Google authentication';
  if (env.ENVIRONMENT === 'staging' && env.AUTH_PROVIDER !== 'google' && env.AUTH_PROVIDER !== 'sms' && env.AUTH_PROVIDER !== 'test') return 'staging requires Google, SMS or explicitly configured fixed test authentication';
  return null;
}
function withCors(response: Response, origin: string | null): Response {
  if (!origin) return response;
  const headers = new Headers(response.headers);
  headers.set('Access-Control-Allow-Origin', origin);
  headers.set('Access-Control-Allow-Credentials', 'true');
  headers.append('Vary', 'Origin');
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
}

export async function handleApi(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  const requestId = crypto.randomUUID();
  const url = new URL(request.url);
  const origin = request.headers.get('Origin');
  if (origin && origin !== env.APP_ORIGIN) return errorResponse(403, 'origin_not_allowed', 'Origin is not allowed.', requestId);
  if (request.method === 'OPTIONS') {
    if (!origin) return errorResponse(400, 'invalid_preflight', 'Origin is required.', requestId);
    return new Response(null, { status: 204, headers: {
      'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Credentials': 'true',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, X-CSRF-Token',
      'Access-Control-Max-Age': '600', Vary: 'Origin',
    } });
  }
  const problem = configProblem(env);
  if (problem) {
    console.error(JSON.stringify({ level: 'error', requestId, msg: problem }));
    return errorResponse(500, 'misconfigured', 'Service is not configured correctly.', requestId);
  }
  const handler = routes.get(`${request.method} ${url.pathname}`);
  if (!handler) {
    const known = [...routes.keys()].some((key) => key.endsWith(` ${url.pathname}`));
    return known ? errorResponse(405, 'method_not_allowed', 'Method not allowed.', requestId)
      : errorResponse(404, 'not_found', 'Not found.', requestId);
  }
  try { return withCors(await handler({ request, env, ctx, url, requestId }), origin); }
  catch (err) {
    console.error(JSON.stringify({ level: 'error', requestId, msg: err instanceof Error ? err.message : 'unknown' }));
    return errorResponse(500, 'internal_error', 'Something went wrong.', requestId);
  }
}

import type { Env } from '../types';
import { errorResponse, json } from '../lib/http';\nimport { currentCustomer, logoutCustomer, requestCustomerOtp, verifyCustomerOtp } from '../auth/customer';

export interface RequestContext {
  request: Request;
  env: Env;
  ctx: ExecutionContext;
  url: URL;
  requestId: string;
}

type Handler = (c: RequestContext) => Promise<Response> | Response;
const routes = new Map<string, Handler>();

const health: Handler = async ({ env }) => {
  let database: 'ok' | 'unavailable' = 'ok';
  try { await env.DB.prepare('SELECT 1').first(); } catch { database = 'unavailable'; }
  return json({ status: database === 'ok' ? 'ok' : 'degraded', environment: env.ENVIRONMENT, database });
};
routes.set('GET /api/health', health);

/**
 * Public scheme catalogue. Only currently available schemes with a published,
 * immutable version are exposed. Draft and retired versions are never returned.
 */
const publicSchemes: Handler = async ({ env }) => {
  const now = new Date().toISOString();
  const result = await env.DB.prepare(`
    SELECT s.code, s.scheme_type, s.gold_purity,
           v.version_number, v.name, v.description, v.duration_months,
           v.fixed_instalment_paise, v.min_contribution_paise,
           v.max_contribution_paise, v.payment_frequency, v.due_day_of_month,
           v.terms_markdown, v.terms_sha256, v.published_at
      FROM schemes s
      JOIN scheme_versions v ON v.scheme_id = s.id
     WHERE s.is_available = 1
       AND (s.available_from IS NULL OR s.available_from <= ?)
       AND (s.available_until IS NULL OR s.available_until > ?)
       AND v.status = 'PUBLISHED'
       AND v.version_number = (
         SELECT MAX(v2.version_number) FROM scheme_versions v2
          WHERE v2.scheme_id = s.id AND v2.status = 'PUBLISHED'
       )
     ORDER BY s.scheme_type, s.gold_purity, v.name
  `).bind(now, now).all();
  return json({ schemes: result.results, asOf: now });
};
routes.set('GET /api/public/schemes', publicSchemes);

/**
 * Returns approved business rates for display only. This endpoint is NOT a
 * payment quote or a rate lock. The payment-credit service must snapshot and
 * revalidate an approved rate inside the same database transaction as credit.
 */
const publicRates: Handler = async ({ env }) => {
  const now = new Date().toISOString();
  const result = await env.DB.prepare(`
    SELECT r.purity, r.price_per_gram_paise, r.currency, r.effective_from
      FROM gold_rates r
     WHERE r.approval_status = 'APPROVED'
       AND r.effective_from <= ?
       AND r.effective_from = (
         SELECT MAX(r2.effective_from) FROM gold_rates r2
          WHERE r2.purity = r.purity
            AND r2.approval_status = 'APPROVED'
            AND r2.effective_from <= ?
       )
     ORDER BY r.purity
  `).bind(now, now).all();
  return json({ rates: result.results, asOf: now, purpose: 'DISPLAY_ONLY' });
};
routes.set('GET /api/public/rates', publicRates);

// Authentication remains disabled until SMS delivery, OTP abuse controls and session security are configured.
const notImplemented: Handler = ({ requestId }) =>
  errorResponse(501, 'not_implemented', 'This endpoint is not available yet.', requestId);
routes.set('GET /api/auth/me', ({ request, env, requestId }) => currentCustomer(request, env, requestId));\nroutes.set('POST /api/auth/otp/request', notImplemented);
routes.set('POST /api/auth/otp/verify', notImplemented);
routes.set('POST /api/auth/logout', notImplemented);
routes.set('POST /api/admin/auth/login', notImplemented);

function configProblem(env: Env): string | null {
  if (env.AUTH_PROVIDER === 'mock' && env.ENVIRONMENT !== 'development') {
    return 'mock authentication provider is not permitted outside development';
  }
  return null;
}

export async function handleApi(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  const requestId = crypto.randomUUID();
  const url = new URL(request.url);
  const problem = configProblem(env);
  if (problem) {
    console.error(JSON.stringify({ level: 'error', requestId, msg: problem }));
    return errorResponse(500, 'misconfigured', 'Service is not configured correctly.', requestId);
  }
  const handler = routes.get(`${request.method} ${url.pathname}`);
  if (!handler) {
    const known = [...routes.keys()].some((k) => k.endsWith(` ${url.pathname}`));
    return known
      ? errorResponse(405, 'method_not_allowed', 'Method not allowed.', requestId)
      : errorResponse(404, 'not_found', 'Not found.', requestId);
  }
  try { return withCors(await handler({ request, env, ctx, url, requestId }), origin); }
  catch (err) {
    console.error(JSON.stringify({ level: 'error', requestId, msg: err instanceof Error ? err.message : 'unknown' }));
    return errorResponse(500, 'internal_error', 'Something went wrong.', requestId);
  }
}

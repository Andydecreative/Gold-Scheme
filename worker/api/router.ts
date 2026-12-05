import type { Env } from '../types';
import { errorResponse, json } from '../lib/http';

export interface RequestContext {
  request: Request;
  env: Env;
  ctx: ExecutionContext;
  url: URL;
  requestId: string;
}

type Handler = (c: RequestContext) => Promise<Response> | Response;

/** Exact-match routes keyed "METHOD /path". Parameterised routes arrive with the features that need them. */
const routes = new Map<string, Handler>();

const health: Handler = async ({ env }) => {
  let database: 'ok' | 'unavailable' = 'ok';
  try {
    await env.DB.prepare('SELECT 1').first();
  } catch {
    database = 'unavailable'; // details go to logs, never to the client
  }
  return json({ status: database === 'ok' ? 'ok' : 'degraded', environment: env.ENVIRONMENT, database });
};
routes.set('GET /api/health', health);

// Authentication is intentionally NOT enabled in Milestone 1.
const notImplemented: Handler = ({ requestId }) =>
  errorResponse(501, 'not_implemented', 'This endpoint is not available yet.', requestId);
routes.set('POST /api/auth/otp/request', notImplemented);
routes.set('POST /api/auth/otp/verify', notImplemented);
routes.set('POST /api/auth/logout', notImplemented);
routes.set('POST /api/admin/auth/login', notImplemented);

/**
 * Refuse to serve if the mock OTP provider is configured anywhere except local development.
 * This guard runs on every API request so a misconfigured deploy fails closed.
 */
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

  try {
    return await handler({ request, env, ctx, url, requestId });
  } catch (err) {
    console.error(JSON.stringify({ level: 'error', requestId, msg: err instanceof Error ? err.message : 'unknown' }));
    return errorResponse(500, 'internal_error', 'Something went wrong.', requestId);
  }
}

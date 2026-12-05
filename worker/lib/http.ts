const BASE_HEADERS: Record<string, string> = {
  'Cache-Control': 'no-store',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
};

export function json(body: unknown, status = 200, extra: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...BASE_HEADERS, ...extra },
  });
}

/** Standard error envelope. Never include stack traces, SQL, or secrets in `message`. */
export function errorResponse(status: number, code: string, message: string, requestId?: string): Response {
  return json({ error: { code, message, requestId } }, status);
}

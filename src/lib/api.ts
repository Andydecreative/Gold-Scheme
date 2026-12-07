const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '') ?? '';

export async function apiRequest(path: string, init: RequestInit = {}): Promise<Response> {
  const headers = new Headers(init.headers);
  if (init.body && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
  // Empty API_BASE intentionally uses the current origin. Staging serves the SPA and API
  // from the same Worker hostname so secure session cookies remain first-party.
  return fetch(API_BASE + path, { ...init, headers, credentials: 'include' });
}

export function getApiError(data: { error?: string; message?: string }, fallback: string): string {
  return data.message || data.error || fallback;
}

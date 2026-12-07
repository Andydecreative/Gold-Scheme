const API_BASE = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '');

export async function apiRequest(path: string, init: RequestInit = {}): Promise<Response> {
  if (!API_BASE) throw new Error('The customer sign-in service is not configured.');
  const headers = new Headers(init.headers);
  if (init.body && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
  return fetch(API_BASE + path, { ...init, headers, credentials: 'include' });
}

export function getApiError(data: { error?: string; message?: string }, fallback: string): string {
  return data.message || data.error || fallback;
}

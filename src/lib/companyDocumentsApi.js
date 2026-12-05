import { getAccessToken } from './neonClient.js';

const API = (import.meta.env.VITE_QYNEXA_API_URL || (import.meta.env.DEV ? 'http://127.0.0.1:8787' : '')).replace(/\/$/, '');
export async function documentsRequest(path, options = {}) {
  if (!API) throw new Error('The document API is not configured.');
  const access = await getAccessToken(), token = typeof access === 'string' ? access : access?.token;
  const headers = new Headers(options.headers || {});
  if (token) headers.set('Authorization', 'Bearer ' + token);
  if (options.body && !(options.body instanceof FormData) && typeof options.body !== 'string') {
    headers.set('Content-Type', 'application/json');
    options = { ...options, body: JSON.stringify(options.body) };
  }
  const response = await fetch(API + '/company-documents' + path, { ...options, headers });
  if (!response.ok) {
    const payload = await response.json().catch(() => null);
    throw new Error(payload?.error || 'Request failed (' + response.status + ')');
  }
  return response;
}
export async function documentsJson(path, options) {
  return (await documentsRequest(path, options)).json();
}

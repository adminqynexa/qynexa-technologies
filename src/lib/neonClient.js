import { createAuthClient, createInternalNeonAuth } from '@neondatabase/auth';
import { SupabaseAuthAdapter } from '@neondatabase/auth/vanilla';
const authUrl = import.meta.env.VITE_NEON_AUTH_URL;
const apiUrl = import.meta.env.VITE_QYNEXA_API_URL || (import.meta.env.DEV ? 'http://127.0.0.1:8787' : '');
if (!authUrl) throw new Error('VITE_NEON_AUTH_URL is not configured.');
export const neonAuth = createInternalNeonAuth(authUrl, { adapter: SupabaseAuthAdapter() });
export const auth = neonAuth.adapter;
export const recoveryAuth = createAuthClient(authUrl);
export const getAccessToken = () => neonAuth.getJWTToken();
async function request(path, { method = 'GET', body, headers = {} } = {}) {
  if (!apiUrl) throw new Error('VITE_QYNEXA_API_URL is not configured.');
  const tokenValue = await getAccessToken();
  const token = typeof tokenValue === 'string' ? tokenValue : tokenValue?.token;
  const requestHeaders = new Headers(headers);
  if (token) requestHeaders.set('Authorization', 'Bearer ' + token);
  if (body !== undefined && !(body instanceof Blob) && !(body instanceof ArrayBuffer)) {
    requestHeaders.set('Content-Type', 'application/json'); body = JSON.stringify(body);
  }
  const response = await fetch(apiUrl.replace(/\/$/, '') + path, { method, headers: requestHeaders, body });
  const type = response.headers.get('content-type') || '';
  if (!response.ok) {
    let message = 'Request failed (' + response.status + ')';
    if (type.includes('application/json')) { const payload = await response.json().catch(() => null); if (payload?.error) message = payload.error; }
    else message = await response.text().catch(() => message) || message;
    throw new Error(message);
  }
  if (type.includes('application/json')) return response.json();
  return response;
}
class QueryBuilder {
  constructor(table) { this.table = table; this.operation = 'select'; this.values = null; this.filters = []; this.sort = null; this.cardinality = 'many'; this.pending = null; }
  select() { this.returning = true; return this; }
  insert(values) { this.operation = 'insert'; this.values = values; return this; }
  update(values) { this.operation = 'update'; this.values = values; return this; }
  eq(column, value) { this.filters.push({ column, value }); return this; }
  order(column, options = {}) { this.sort = { column, ascending: options.ascending !== false }; return this; }
  maybeSingle() { this.cardinality = 'maybeSingle'; return this.execute(); }
  single() { this.cardinality = 'single'; return this.execute(); }
  then(resolve, reject) { return this.execute().then(resolve, reject); }
  execute() {
    if (!this.pending) this.pending = (async () => {
      try {
        const payload = await request('/data', { method: 'POST', body: { table: this.table, operation: this.operation, values: this.values, filters: this.filters, sort: this.sort, returning: this.returning !== false } });
        const rows = payload.data || [];
        if (this.cardinality === 'single') { if (rows.length !== 1) throw new Error('Expected one row, received ' + rows.length + '.'); return { data: rows[0], error: null }; }
        if (this.cardinality === 'maybeSingle') { if (rows.length > 1) throw new Error('Expected at most one row.'); return { data: rows[0] || null, error: null }; }
        return { data: rows, error: null };
      } catch (error) { return { data: null, error: { message: error.message || 'Request failed' } }; }
    })();
    return this.pending;
  }
}
const storage = {
  from(bucket) {
    return {
      async upload(path, file) {
        try { await request('/storage/' + encodeURIComponent(bucket) + '?key=' + encodeURIComponent(path), { method: 'PUT', body: file, headers: { 'Content-Type': file.type || 'application/octet-stream' } }); return { data: { path }, error: null }; }
        catch (error) { return { data: null, error: { message: error.message || 'Upload failed' } }; }
      },
      async createSignedUrl(path) {
        try { const response = await request('/storage/' + encodeURIComponent(bucket) + '?key=' + encodeURIComponent(path)); return { data: { signedUrl: URL.createObjectURL(await response.blob()) }, error: null }; }
        catch (error) { return { data: null, error: { message: error.message || 'File request failed' } }; }
      },
    };
  },
};
const neonClient = { auth, from(table) { return new QueryBuilder(table); }, storage };
export default neonClient;

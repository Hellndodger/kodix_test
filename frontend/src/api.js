// Vite exposes env vars via import.meta.env; use VITE_API_BASE or default to localhost
/**
 * apiFetch
 *
 * Lightweight wrapper around fetch used by the frontend. Automatically prefixes the
 * API base URL and attaches Authorization header when a token is available.
 *
 * @param {string} path - API path (will be appended to API_BASE)
 * @param {object} [options] - fetch options (method, body, headers)
 * @param {string} [token] - optional explicit token to use instead of localStorage
 * @returns {Promise<any>} parsed JSON response
 * @throws {Error} when response is not ok; added `status` and `body` to the Error object
 */
const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000/api";

export async function apiFetch(path, options = {}, token) {
  const headers = options.headers ? { ...options.headers } : {};
  // Prefer explicit token param; otherwise try localStorage (AuthContext stores it there)
  const effectiveToken = token || (() => {
    try { return localStorage.getItem('token'); } catch { return null; }
  })();
  if (effectiveToken) headers["Authorization"] = `Bearer ${effectiveToken}`;

  if (!headers["Content-Type"] && !(options.body instanceof FormData)) {
    // Do not set Content-Type for GET requests without body
    if (options.method && options.method.toUpperCase() !== 'GET') {
      headers["Content-Type"] = "application/json";
    }
  }

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  if (!res.ok) {
    const text = await res.text();
    let body;
    try {
      body = JSON.parse(text);
    } catch {
      body = { message: text };
    }
    const err = new Error(body.error || body.message || res.statusText);
    err.status = res.status;
    err.body = body;
    throw err;
  }
  return res.json();
}

export default apiFetch;

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const api = {
  get: (path) => fetch(`${API}${path}`).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }),
  post: (path, body, token) => fetch(`${API}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify(body),
  }).then(async (r) => ({ ok: r.ok, status: r.status, data: await r.json().catch(() => ({})) })),
  patch: (path, body, token) => fetch(`${API}${path}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify(body),
  }).then((r) => ({ ok: r.ok })),
  put: (path, body, token) => fetch(`${API}${path}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: JSON.stringify(body),
  }).then((r) => ({ ok: r.ok })),
};

export const formatINR = (n) => `₹${Number(n).toLocaleString('en-IN')}`;

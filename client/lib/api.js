export async function api(path, opts = {}) {
  const res = await fetch(path, {
    headers: { "Content-Type": "application/json", ...(opts.headers || {}) },
    ...opts,
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || "Request failed"), { status: res.status, data });
  return data;
}

export const Articles = {
  search: (q) => api(`/api/articles${q ? `?search=${encodeURIComponent(q)}` : ""}`),
  create: (payload) => api(`/api/articles`, { method: "POST", body: payload }),
};

export const Forums = {
  list: () => api(`/api/forums`),
  create: (payload) => api(`/api/forums`, { method: "POST", body: payload }),
};

export const Threads = {
  list: (forum) => api(`/api/threads${forum?`?forum=${encodeURIComponent(forum)}`:''}`),
  create: (payload) => api(`/api/threads`, { method: 'POST', body: payload }),
  get: (id) => api(`/api/threads/${id}`),
  reply: (id, body) => api(`/api/threads/${id}/posts`, { method: 'POST', body }),
};

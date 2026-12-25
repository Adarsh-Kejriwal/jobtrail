async function request(path = '', options = {}) {
  const res = await fetch(`/api/applications${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => null);
  if (!res.ok || data === null) {
    throw new Error(data?.message ?? 'Cannot reach the server. Check that the API is running.');
  }
  return data;
}

export const api = {
  list: (params, signal) => request(`?${new URLSearchParams(params)}`, { signal }),
  create: (body) => request('', { method: 'POST', body: JSON.stringify(body) }),
  update: (id, body) => request(`/${id}`, { method: 'PATCH', body: JSON.stringify(body) }),
  remove: (id) => request(`/${id}`, { method: 'DELETE' }),
};

export const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];

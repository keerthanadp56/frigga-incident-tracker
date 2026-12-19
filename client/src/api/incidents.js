const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });

  const payload = await res.json().catch(() => ({}));
  if (!res.ok) {
    const detailText = Array.isArray(payload.details) ? ` (${payload.details.join(', ')})` : '';
    throw new Error((payload.message || 'Request failed') + detailText);
  }
  return payload;
}

export function fetchIncidents({ status = 'ALL', severity = 'ALL', q = '' } = {}) {
  const params = new URLSearchParams();
  if (status !== 'ALL') params.set('status', status);
  if (severity !== 'ALL') params.set('severity', severity);
  if (q.trim()) params.set('q', q.trim());
  const query = params.toString() ? `?${params.toString()}` : '';
  return request(`/incidents${query}`);
}

export function createIncident(body) {
  return request('/incidents', { method: 'POST', body: JSON.stringify(body) });
}

export function updateIncident(id, body) {
  return request(`/incidents/${id}`, { method: 'PATCH', body: JSON.stringify(body) });
}

export function deleteIncident(id) {
  return request(`/incidents/${id}`, { method: 'DELETE' });
}

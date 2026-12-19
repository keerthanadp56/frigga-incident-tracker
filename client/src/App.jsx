import { useEffect, useMemo, useState } from 'react';
import HeroHeader from './components/HeroHeader';
import IncidentList from './components/IncidentList';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function App() {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [title, setTitle] = useState('');
  const [service, setService] = useState('');
  const [severity, setSeverity] = useState('SEV3');
  const [status, setStatus] = useState('Investigating');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [severityFilter, setSeverityFilter] = useState('ALL');

  async function loadIncidents() {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE}/api/incidents`);
      if (!res.ok) throw new Error(`Failed to load incidents (${res.status})`);
      const json = await res.json();
      const list = Array.isArray(json) ? json : Array.isArray(json?.data) ? json.data : [];
      setIncidents(list);
    } catch (err) {
      setError(err.message || 'Unable to fetch incidents');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadIncidents();
  }, []);

  async function handleCreate(e) {
    e.preventDefault();
    if (!title.trim() || !service.trim()) return;

    setSubmitting(true);
    setError('');
    try {
      const res = await fetch(`${API_BASE}/api/incidents`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: title.trim(),
          service: service.trim(),
          severity,
          status,
          description: description.trim(),
        }),
      });
      if (!res.ok) throw new Error(`Create failed (${res.status})`);
      setTitle('');
      setService('');
      setDescription('');
      await loadIncidents();
    } catch (err) {
      setError(err.message || 'Failed to create incident');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleStatusChange(id, nextStatus) {
    setError('');
    try {
      const res = await fetch(`${API_BASE}/api/incidents/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (!res.ok) throw new Error(`Update failed (${res.status})`);
      setIncidents((prev) =>
        prev.map((item) => ((item._id || item.id) === id ? { ...item, status: nextStatus } : item))
      );
    } catch (err) {
      setError(err.message || 'Failed to update status');
    }
  }

  async function handleDelete(id) {
    setError('');
    try {
      const res = await fetch(`${API_BASE}/api/incidents/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error(`Delete failed (${res.status})`);
      setIncidents((prev) => prev.filter((item) => (item._id || item.id) !== id));
    } catch (err) {
      setError(err.message || 'Failed to delete incident');
    }
  }

  const activeCount = useMemo(
    () => incidents.filter((i) => (i.status || '').toLowerCase() !== 'resolved').length,
    [incidents]
  );

  const filteredIncidents = useMemo(() => {
    const q = search.trim().toLowerCase();
    return incidents.filter((item) => {
      const matchesStatus = statusFilter === 'ALL' || item.status === statusFilter;
      const matchesSeverity = severityFilter === 'ALL' || item.severity === severityFilter;
      const matchesSearch =
        !q ||
        [item.title, item.service, item.description]
          .filter(Boolean)
          .some((field) => field.toLowerCase().includes(q));
      return matchesStatus && matchesSeverity && matchesSearch;
    });
  }, [incidents, search, statusFilter, severityFilter]);

  return (
    <main className="container">
      <HeroHeader activeCount={activeCount} />

      <section className="form-panel" style={{ padding: '20px 22px' }}>
        <h2 style={{ marginTop: 0 }}>Report Incident</h2>
        <form onSubmit={handleCreate} style={{ display: 'grid', gap: 12 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
            <input
              type="text"
              placeholder="Incident title (e.g., Elevated 502s)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
            <input
              type="text"
              placeholder="Service (e.g., auth-api)"
              value={service}
              onChange={(e) => setService(e.target.value)}
              required
            />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
            <select value={severity} onChange={(e) => setSeverity(e.target.value)}>
              <option value="SEV1">SEV1</option>
              <option value="SEV2">SEV2</option>
              <option value="SEV3">SEV3</option>
              <option value="SEV4">SEV4</option>
            </select>
            <select value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="Investigating">Investigating</option>
              <option value="Identified">Identified</option>
              <option value="Monitoring">Monitoring</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>
          <textarea
            rows={3}
            placeholder="Impact, logs, or mitigation notes..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <button type="submit" className="primary" disabled={submitting}>
            {submitting ? 'Creating...' : 'Create Incident'}
          </button>
        </form>
      </section>

      <section className="filter-bar" style={{ padding: 16, marginTop: 20 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: 12 }}>
          <input
            type="search"
            placeholder="Search title, service, notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="ALL">All Statuses</option>
            <option value="Investigating">Investigating</option>
            <option value="Identified">Identified</option>
            <option value="Monitoring">Monitoring</option>
            <option value="Resolved">Resolved</option>
          </select>
          <select value={severityFilter} onChange={(e) => setSeverityFilter(e.target.value)}>
            <option value="ALL">All Severities</option>
            <option value="SEV1">SEV1</option>
            <option value="SEV2">SEV2</option>
            <option value="SEV3">SEV3</option>
            <option value="SEV4">SEV4</option>
          </select>
        </div>
      </section>

      {error && (
        <p className="subtitle" style={{ color: '#fb7185', marginTop: 14 }}>
          {error}
        </p>
      )}

      {loading ? (
        <p className="subtitle" style={{ marginTop: 20 }}>Loading incidents...</p>
      ) : (
        <IncidentList
          incidents={filteredIncidents}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
        />
      )}
    </main>
  );
}
import { useEffect, useState } from 'react';
import {
  createIncident,
  deleteIncident,
  fetchIncidents,
  updateIncident,
} from './api/incidents';
import IncidentForm from './components/IncidentForm';
import FilterBar from './components/FilterBar';
import IncidentList from './components/IncidentList';

export default function App() {
  const [incidents, setIncidents] = useState([]);
  const [filters, setFilters] = useState({ status: 'ALL', severity: 'ALL', q: '' });
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [busyId, setBusyId] = useState(null);
  const [error, setError] = useState('');

  async function load(currentFilters = filters) {
    setLoading(true);
    setError('');
    try {
      const res = await fetchIncidents(currentFilters);
      setIncidents(res.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load(filters);
  }, [filters.status, filters.severity, filters.q]);

  async function handleCreate(payload) {
    setBusy(true);
    try {
      await createIncident(payload);
      await load(filters);
    } finally {
      setBusy(false);
    }
  }

  async function handleStatusChange(id, status) {
    setBusyId(id);
    setError('');
    try {
      await updateIncident(id, { status });
      await load(filters);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(id) {
    setBusyId(id);
    setError('');
    try {
      await deleteIncident(id);
      setIncidents((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusyId(null);
    }
  }

  const openCount = incidents.filter((i) => i.status !== 'Resolved').length;

  return (
    <main style={{ maxWidth: 820, margin: '32px auto', padding: '0 16px', fontFamily: 'system-ui' }}>
      <header style={{ marginBottom: 20 }}>
        <h1 style={{ margin: 0 }}>FriggaPulse</h1>
        <p style={{ margin: '4px 0 0', color: '#4b5563' }}>
          Incident & Service Status Tracker — Active/Open: <strong>{openCount}</strong>
        </p>
      </header>

      <IncidentForm onSubmit={handleCreate} busy={busy} />
      <FilterBar filters={filters} onChange={setFilters} />

      {error && (
        <div style={{ padding: 10, background: '#fef2f2', color: '#991b1b', borderRadius: 6, marginBottom: 12 }}>
          {error}
        </div>
      )}

      {loading ? (
        <p>Loading incidents...</p>
      ) : (
        <IncidentList
          incidents={incidents}
          onStatusChange={handleStatusChange}
          onDelete={handleDelete}
          busyId={busyId}
        />
      )}
    </main>
  );
}

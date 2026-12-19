import { useState } from 'react';

const INITIAL = {
  title: '',
  service: '',
  severity: 'SEV3',
  status: 'Investigating',
  description: '',
};

export default function IncidentForm({ onSubmit, busy }) {
  const [form, setForm] = useState(INITIAL);
  const [error, setError] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.service.trim()) {
      setError('Title and service name are required.');
      return;
    }
    setError('');
    try {
      await onSubmit({
        ...form,
        title: form.title.trim(),
        service: form.service.trim(),
        description: form.description.trim(),
      });
      setForm(INITIAL);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 10, marginBottom: 24 }}>
      <h2>Report Incident</h2>
      {error && <p style={{ color: '#b91c1c', margin: 0 }}>{error}</p>}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <input
          name="title"
          placeholder="Incident title (e.g., Elevated 502s)"
          value={form.title}
          onChange={handleChange}
          required
        />
        <input
          name="service"
          placeholder="Service (e.g., auth-api)"
          value={form.service}
          onChange={handleChange}
          required
        />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <select name="severity" value={form.severity} onChange={handleChange}>
          <option value="SEV1">SEV1</option>
          <option value="SEV2">SEV2</option>
          <option value="SEV3">SEV3</option>
          <option value="SEV4">SEV4</option>
        </select>
        <select name="status" value={form.status} onChange={handleChange}>
          <option value="Investigating">Investigating</option>
          <option value="Identified">Identified</option>
          <option value="Resolved">Resolved</option>
        </select>
      </div>
      <textarea
        name="description"
        rows={2}
        placeholder="Impact, logs, or mitigation notes..."
        value={form.description}
        onChange={handleChange}
      />
      <button type="submit" disabled={busy}>
        {busy ? 'Saving...' : 'Create Incident'}
      </button>
    </form>
  );
}

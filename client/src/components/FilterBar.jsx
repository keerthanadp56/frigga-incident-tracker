export default function FilterBar({ filters, onChange }) {
  return (
    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
      <input
        placeholder="Search title, service, notes..."
        value={filters.q}
        onChange={(e) => onChange({ ...filters, q: e.target.value })}
        style={{ flex: 1, minWidth: 200 }}
      />
      <select
        value={filters.status}
        onChange={(e) => onChange({ ...filters, status: e.target.value })}
      >
        <option value="ALL">All Statuses</option>
        <option value="Investigating">Investigating</option>
        <option value="Identified">Identified</option>
        <option value="Resolved">Resolved</option>
      </select>
      <select
        value={filters.severity}
        onChange={(e) => onChange({ ...filters, severity: e.target.value })}
      >
        <option value="ALL">All Severities</option>
        <option value="SEV1">SEV1</option>
        <option value="SEV2">SEV2</option>
        <option value="SEV3">SEV3</option>
        <option value="SEV4">SEV4</option>
      </select>
    </div>
  );
}

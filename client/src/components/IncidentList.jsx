export default function IncidentList({ incidents, onStatusChange, onDelete, busyId }) {
  if (!incidents.length) {
    return <p style={{ color: '#555' }}>No incidents match the current filters.</p>;
  }

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      {incidents.map((item) => (
        <div
          key={item._id}
          style={{
            border: '1px solid #d1d5db',
            borderRadius: 8,
            padding: 14,
            display: 'flex',
            justifyContent: 'space-between',
            gap: 12,
            alignItems: 'flex-start',
          }}
        >
          <div>
            <strong>{item.title}</strong>{' '}
            <span style={{ fontSize: 12, padding: '2px 6px', background: '#f3f4f6', borderRadius: 4 }}>
              {item.service}
            </span>{' '}
            <span style={{ fontSize: 12, fontWeight: 600 }}>{item.severity}</span>
            {item.description && <p style={{ margin: '6px 0 0', color: '#374151' }}>{item.description}</p>}
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <select
              value={item.status}
              disabled={busyId === item._id}
              onChange={(e) => onStatusChange(item._id, e.target.value)}
            >
              <option value="Investigating">Investigating</option>
              <option value="Identified">Identified</option>
              <option value="Resolved">Resolved</option>
            </select>
            <button
              type="button"
              disabled={busyId === item._id}
              onClick={() => onDelete(item._id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

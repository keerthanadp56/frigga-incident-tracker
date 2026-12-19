import SeveritySymbol from './SeveritySymbol';

export default function IncidentList({ incidents, onStatusChange, onDelete }) {
  if (!incidents.length) {
    return <p className="subtitle" style={{ marginTop: 20 }}>No incidents match the current filters.</p>;
  }

  return (
    <section style={{ display: 'grid', gap: 14, marginTop: 20 }}>
      {incidents.map((incident) => {
        const id = incident._id || incident.id;
        return (
          <article key={id} className="card" style={{ padding: '18px 20px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                flexWrap: 'wrap',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <strong style={{ fontSize: 17 }}>{incident.title}</strong>
                <span className="service-tag">{incident.service}</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13.5 }}>
                  <SeveritySymbol severity={incident.severity} />
                  {incident.severity}
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <select
                  value={incident.status || 'Investigating'}
                  onChange={(e) => onStatusChange(id, e.target.value)}
                  style={{ width: 'auto', padding: '7px 10px' }}
                >
                  <option value="Investigating">Investigating</option>
                  <option value="Identified">Identified</option>
                  <option value="Monitoring">Monitoring</option>
                  <option value="Resolved">Resolved</option>
                </select>
                <button type="button" onClick={() => onDelete(id)}>
                  Delete
                </button>
              </div>
            </div>

            {incident.description && (
              <p className="subtitle" style={{ marginTop: 10 }}>
                {incident.description}
              </p>
            )}
          </article>
        );
      })}
    </section>
  );
}
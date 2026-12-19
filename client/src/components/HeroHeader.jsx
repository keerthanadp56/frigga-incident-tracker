export default function HeroHeader({ activeCount }) {
  return (
    <header className="hero-banner">
      <div className="hero-brand">
        <div className="pulse-symbol" aria-hidden="true">
          <img
            src="/logo.png"
            alt=""
            className="brand-logo"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <span className="pulse-dot" />
        </div>
        <div>
          <h1>FriggaPulse</h1>
          <p className="subtitle">
            Incident &amp; Service Status Tracker — Active/Open: <strong>{activeCount}</strong>
          </p>
        </div>
      </div>
    </header>
  );
}
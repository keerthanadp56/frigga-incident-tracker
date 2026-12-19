export default function SeveritySymbol({ severity }) {
  const level = (severity || 'SEV3').toUpperCase();

  if (level === 'SEV1') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 3L21 19H3L12 3Z" stroke="#fb7185" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M12 9.5V13.5M12 16.5H12.01" stroke="#fb7185" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }

  if (level === 'SEV2') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="16" height="16" rx="4" stroke="#f59e0b" strokeWidth="2.2" />
        <path d="M12 8V13M12 16H12.01" stroke="#f59e0b" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }

  if (level === 'SEV4') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8" stroke="#6ee7b7" strokeWidth="2.2" />
        <path d="M9 12.5L11.2 14.5L15.5 9.5" stroke="#6ee7b7" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8" stroke="#38bdf8" strokeWidth="2.2" />
      <path d="M12 8V12L15 14" stroke="#38bdf8" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}
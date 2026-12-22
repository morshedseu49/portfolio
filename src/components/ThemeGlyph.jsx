export default function ThemeGlyph({ dark }) {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
      {dark ? (
        <g fill="currentColor" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5" />
        </g>
      ) : (
        <path fill="currentColor" d="M20.5 14.3A8.7 8.7 0 0 1 9.7 3.5a8.700 8.700 0 1 0 10.800 10.800Z" />
      )}
    </svg>
  );
}

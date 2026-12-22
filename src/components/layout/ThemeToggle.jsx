import { useTheme } from '../../hooks/useTheme';

export default function ThemeToggle() {
  const [theme, toggle] = useTheme();
  const dark = theme === 'dark';

  return (
    <button className="theme-toggle" type="button" onClick={toggle} aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        {dark ? (
          <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="12" cy="12" r="4.5" fill="currentColor" />
            <path d="M12 2v2.5M12 19.5V22M2 12h2.500M19.500 12H22M4.900 4.900l1.800 1.800M17.300 17.300l1.800 1.800M4.900 19.100l1.800-1.800M17.300 6.700l1.800-1.800" />
          </g>
        ) : (
          <path fill="currentColor" d="M20.500 14.300A8.700 8.700 0 0 1 9.700 3.500a8.700 8.700 0 1 0 10.800 10.800Z" />
        )}
      </svg>
    </button>
  );
}

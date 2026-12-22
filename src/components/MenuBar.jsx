import { useEffect, useRef, useState } from 'react';
import { apps, dockApps } from '../data/apps';
import { useDhakaTime } from '../hooks/useDhakaTime';

export default function MenuBar({ activeId, open, dispatch, appearance }) {
  const [menu, setMenu] = useState(null);
  const bar = useRef(null);
  const time = useDhakaTime();

  useEffect(() => {
    if (!menu) return undefined;
    const away = (e) => { if (!bar.current.contains(e.target)) setMenu(null); };
    const esc = (e) => { if (e.key === 'Escape') setMenu(null); };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('keydown', esc);
    };
  }, [menu]);

  const onWindow = (type) => () => dispatch({ type, id: activeId });
  const menus = {
    Go: dockApps.map((id) => [apps[id].name, () => open(id)]),
    View: ['auto', 'light', 'dark'].map((mode) => [
      { auto: 'Match device', light: 'Light', dark: 'Dark' }[mode],
      () => appearance.setTheme(mode),
      appearance.theme === mode,
    ]),
    Window: [
      ['Minimise', onWindow('minimise'), false, !activeId],
      ['Zoom', onWindow('zoom'), false, !activeId],
      ['Close', onWindow('close'), false, !activeId],
      ['Close all', () => dispatch({ type: 'closeAll' }), false, !activeId],
    ],
  };

  return (
    <header className="menubar" ref={bar}>
      <span className="menubar-logo" aria-hidden="true">M</span>
      <span className="menubar-app">{activeId ? apps[activeId].name : 'Golam Morshed'}</span>
      {Object.entries(menus).map(([name, items]) => (
        <div className="menu" key={name} onPointerEnter={() => { if (menu) setMenu(name); }}>
          <button type="button" aria-expanded={menu === name} onClick={() => setMenu(menu === name ? null : name)}>{name}</button>
          {menu === name && (
            <ul className="menu-list">
              {items.map(([label, run, checked, disabled]) => (
                <li key={label}>
                  <button type="button" disabled={disabled} aria-pressed={checked || undefined} onClick={() => { run(); setMenu(null); }}>
                    <span aria-hidden="true">{checked ? '✓' : ''}</span>{label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
      <button type="button" className="menubar-strong" onClick={() => open('quickview')}>For recruiters</button>
      <span className="menubar-space" />
      <button
        type="button"
        className="theme-button"
        aria-label={`Switch to ${appearance.dark ? 'light' : 'dark'} mode`}
        onClick={() => appearance.setTheme(appearance.dark ? 'light' : 'dark')}
      >
        <ThemeGlyph dark={appearance.dark} />
      </button>
      <span className="menubar-time">Dhaka, {time}</span>
    </header>
  );
}

export function ThemeGlyph({ dark }) {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
      {dark ? (
        <g fill="currentColor" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.400 1.400M17.600 17.600 19 19M5 19l1.400-1.400M17.600 6.400 19 5" />
        </g>
      ) : (
        <path fill="currentColor" d="M20.500 14.300A8.700 8.700 0 0 1 9.700 3.500a8.700 8.700 0 1 0 10.800 10.800Z" />
      )}
    </svg>
  );
}

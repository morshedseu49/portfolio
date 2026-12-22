import { useEffect, useRef, useState } from 'react';
import { apps, dockApps } from '../data/apps';
import StatusMenus from './StatusMenus';

export default function MenuBar({ activeId, open, dispatch, onSearch, system, appearance }) {
  const [menu, setMenu] = useState(null);
  const bar = useRef(null);
  const hoveredAt = useRef(0);

  // With a menu open, pointing at another one switches to it. A click that lands
  // just after that switch is meant to open the menu, so it must not close it.
  const hoverMenu = (id) => {
    if (!menu || menu === id) return;
    hoveredAt.current = performance.now();
    setMenu(id);
  };
  const toggleMenu = (id) => {
    if (menu !== id) setMenu(id);
    else if (performance.now() - hoveredAt.current > 400) setMenu(null);
  };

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
        <div className="menu" key={name} onPointerEnter={() => hoverMenu(name)}>
          <button type="button" aria-expanded={menu === name} onClick={() => toggleMenu(name)}>{name}</button>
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
      <StatusMenus menu={menu} hoverMenu={hoverMenu} toggleMenu={toggleMenu} onSearch={() => { setMenu(null); onSearch(); }} openSettings={() => { setMenu(null); open('settings'); }} system={system} appearance={appearance} />
    </header>
  );
}

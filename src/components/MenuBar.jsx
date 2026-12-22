import { useEffect, useRef, useState } from 'react';
import { apps } from '../data/apps';
import StatusMenus from './StatusMenus';

// Runs an edit command on the field the visitor was typing in, which keeps focus while the menu is used.
const editor = (command) => () => document.execCommand(command);
const paste = async () => {
  try { document.execCommand('insertText', false, await navigator.clipboard.readText()); } catch { /* the visitor said no */ }
};

export default function MenuBar({ activeId, windows, open, dispatch, setLayer, system, desk, tour, appearance }) {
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
  const place = (label, id, keys) => ({ label, keys, run: () => open('finder', id) });
  // Each menu is a list of { label, run, checked, disabled, keys }, or null for a line.
  const menus = {
    M: [
      { label: 'About This Site', run: () => open('about') },
      { label: 'Privacy', run: () => open('privacy') },
      null,
      { label: 'System Settings…', run: () => open('settings') },
      { label: 'App Store…', run: () => open('store') },
      null,
      { label: 'Sleep', run: () => setLayer('sleep') },
      { label: 'Restart…', run: () => setLayer('restart') },
      { label: 'Shut Down…', run: () => setLayer('off') },
      null,
      { label: 'Lock Screen', run: () => setLayer('lock') },
    ],
    File: [
      { label: 'New Finder Window', keys: 'F', run: () => open('finder') },
      { label: 'New Folder', run: () => desk.addFolder() },
      { label: 'Open Resume', keys: 'R', run: () => open('resume') },
      null,
      { label: 'Close Window', keys: 'W', run: onWindow('close'), disabled: !activeId },
    ],
    Edit: [
      { label: 'Undo', run: editor('undo') },
      { label: 'Redo', run: editor('redo') },
      null,
      { label: 'Cut', run: editor('cut') },
      { label: 'Copy', run: editor('copy') },
      { label: 'Paste', run: paste },
      { label: 'Select All', run: editor('selectAll') },
    ],
    View: [
      ...['auto', 'light', 'dark'].map((mode) => ({
        label: { auto: 'Match Device', light: 'Light Mode', dark: 'Dark Mode' }[mode],
        run: () => appearance.setTheme(mode),
        checked: appearance.theme === mode,
      })),
      null,
      { label: 'Clean Up Desktop', run: desk.tidy },
      { label: 'Change Wallpaper…', run: () => open('settings', 'wallpaper') },
    ],
    Go: [
      place('Home', 'home'),
      place('Applications', 'applications'),
      place('Desktop', 'desktop'),
      place('Documents', 'documents'),
      place('Downloads', 'downloads'),
      place('Projects', 'projects'),
      place('AirDrop', 'airdrop'),
      null,
      { label: 'Launchpad', keys: 'L', run: () => open('launchpad') },
    ],
    Window: [
      { label: 'Minimise', run: onWindow('minimise'), disabled: !activeId },
      { label: 'Zoom', run: onWindow('zoom'), disabled: !activeId },
      { label: 'Close All', run: () => dispatch({ type: 'closeAll' }), disabled: !windows.length },
      ...(windows.length ? [null] : []),
      ...windows.map(({ id }) => ({ label: apps[id].name, run: () => open(id), checked: id === activeId })),
    ],
    Help: [
      { label: 'Take the Quick Tour', run: () => tour.start('tour') },
      { label: 'Recruiter Fast Track', run: () => tour.start('recruiter') },
      { label: 'Keyboard Shortcuts', keys: '?', run: () => setLayer('shortcuts') },
      null,
      { label: 'Recruiter Quick View', keys: 'E', run: () => open('quickview') },
      { label: 'Ask a Question', keys: 'S', run: () => open('messages') },
      { label: 'Email Me', keys: 'M', run: () => open('contact') },
    ],
  };
  const names = Object.keys(menus);
  const button = (name) => (
    <div className={`menu menu-${name}`} key={name} onPointerEnter={() => hoverMenu(name)}>
      <button type="button" aria-label={name === 'M' ? 'Morshed menu' : undefined} aria-expanded={menu === name} onPointerDown={(e) => e.preventDefault()} onClick={() => toggleMenu(name)}>{name === 'M' ? <span className="menubar-logo">M</span> : name}</button>
      {menu === name && (
        <ul className="menu-list" onPointerDown={(e) => e.preventDefault()}>
          {menus[name].map((item, i) => (item ? (
            <li key={item.label}>
              <button type="button" disabled={item.disabled} aria-pressed={item.checked || undefined} onClick={() => { setMenu(null); item.run(); }}>
                {'checked' in item && <span aria-hidden="true">{item.checked ? '✓' : ''}</span>}{item.label}{item.keys && system.prefs.shortcuts && <kbd>{item.keys}</kbd>}
              </button>
            </li>
          ) : <li key={i} role="separator" />))}
        </ul>
      )}
    </div>
  );

  return (
    <header className="menubar" ref={bar}>
      {button('M')}
      <span className="menubar-app">{activeId ? apps[activeId].name : 'Golam Morshed'}</span>
      {names.slice(1).map(button)}
      <button type="button" className="menubar-strong" onClick={() => open('quickview')}>For recruiters</button>
      <span className="menubar-space" />
      <StatusMenus menu={menu} hoverMenu={hoverMenu} toggleMenu={toggleMenu} onSearch={() => { setMenu(null); setLayer('search'); }} open={(...app) => { setMenu(null); open(...app); }} system={system} appearance={appearance} />
    </header>
  );
}

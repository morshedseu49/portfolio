import { Suspense, useCallback, useEffect, useState } from 'react';
import MenuBar from './MenuBar';
import Dock from './Dock';
import Window from './Window';
import DeskIcons from './DeskIcons';
import ContextMenu from './ContextMenu';
import Guide from './Guide';
import Launchpad from './Launchpad';
import Power from './Power';
import Search from './Search';
import Shortcuts, { appKeys } from './Shortcuts';
import Tour from './Tour';
import Weather from './Weather';
import { kinds, projects } from '../data/projects';
import { decks } from '../data/stories';
import { appViews } from '../apps';
import { useKeys } from '../hooks/useKeys';

export default function Desktop({ windows, activeId, dispatch, appearance, system, desk, tour, layer, setLayer }) {
  const [sticky, setSticky] = useState(true);
  const [context, setContext] = useState(null);
  const closeContext = useCallback(() => setContext(null), []);
  const closeLayer = () => setLayer(null);
  const bare = system.focus;

  const open = (id, target) => {
    if (id === 'launchpad') { setLayer('launchpad'); return; }
    dispatch({ type: 'open', id, target });
    desk.visit(id);
  };
  const onWindow = (type) => () => { if (activeId) dispatch({ type, id: activeId }); };
  const cycle = (by) => {
    const shown = windows.filter((win) => !win.min);
    const next = shown[(shown.findIndex((win) => win.id === activeId) + by + shown.length) % shown.length];
    if (next) dispatch({ type: 'focus', id: next.id });
  };

  useEffect(() => {
    const press = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setLayer('search');
      }
    };
    window.addEventListener('keydown', press);
    return () => window.removeEventListener('keydown', press);
  }, [setLayer]);
  useKeys(system.prefs.shortcuts, {
    ...Object.fromEntries(Object.entries(appKeys).map(([key, id]) => [key, () => open(id)])),
    '/': () => setLayer('search'),
    '?': () => setLayer('shortcuts'),
    w: onWindow('close'),
    ']': () => cycle(1),
    '[': () => cycle(-1),
  }, false);

  const showMenu = (e, item) => {
    e.preventDefault();
    e.stopPropagation();
    const box = e.currentTarget.getBoundingClientRect();
    // Opened from the keyboard, the event has no pointer position.
    const [x, y] = e.clientX || e.clientY ? [e.clientX, e.clientY] : [box.left + 20, box.top + 20];
    setContext({
      x,
      y,
      items: item ? [
        ['Open', () => { if (item.app) open(item.app, item.target); }, !item.app],
        ['Move to Bin', () => desk.bin(item.id)],
        null,
        ['Get Info', () => open('info', item.id)],
        ['Rename', () => desk.setRenaming(item.id)],
        null,
        ['Clean Up', desk.tidy],
      ] : [
        ['New Folder', () => desk.addFolder({ x: x - 46, y: y - 30 })],
        ['Get Info', () => open('info', 'desktop')],
        null,
        ['Change Wallpaper…', () => open('settings', 'wallpaper')],
        ['Sort By Name', desk.sort],
        ['Clean Up', desk.tidy],
        null,
        ['Show Desktop Settings', () => open('settings', 'dock')],
      ],
    });
  };

  const shared = { open, appearance, system, desk, tour };
  return (
    <div className="desktop">
      <MenuBar {...shared} activeId={activeId} windows={windows} dispatch={dispatch} setLayer={setLayer} />
      <main onContextMenu={(e) => { if (!e.target.closest('.window, .sticky, .weather')) showMenu(e); }}>
        {!bare && <Weather clock24={system.prefs.clock24} />}
        {sticky && !bare && (
          <aside className="sticky" aria-label="Start here">
            <button type="button" className="sticky-close" aria-label="Remove note" onClick={() => setSticky(false)}>×</button>
            <p className="sticky-title">Start here 👋</p>
            <p>{projects.length} projects, including government, airport, military and banking systems.</p>
            <p className="sticky-counts">{Object.entries(kinds).map(([name, test]) => <span key={name}><b>{projects.filter(test).length}</b> {name.toLowerCase()}</span>)}</p>
            <button type="button" className="sticky-pill" onClick={() => open('casestudies')}>★ Case Studies <span>{decks.length}</span></button>
            <button type="button" className="sticky-button" onClick={() => open('projects')}>See all projects →</button>
          </aside>
        )}
        {!bare && system.prefs.icons && <DeskIcons desk={desk} open={open} showMenu={showMenu} />}
        {windows.map((win) => {
          const View = appViews[win.id];
          const active = win.id === activeId;
          return (
            <Window key={win.id} win={win} active={active} dispatch={dispatch}>
              <Suspense fallback={<p className="empty">Loading…</p>}><View {...shared} target={win.target} active={active} /></Suspense>
            </Window>
          );
        })}
      </main>
      <Dock windows={windows} open={open} system={system} desk={desk} />
      {!bare && <Guide tour={tour} setLayer={setLayer} shortcuts={system.prefs.shortcuts} />}
      {context && <ContextMenu {...context} onClose={closeContext} />}
      {layer === 'search' && <Search open={open} onClose={closeLayer} />}
      {layer === 'launchpad' && <Launchpad open={open} onClose={closeLayer} />}
      {layer === 'shortcuts' && <Shortcuts onClose={closeLayer} />}
      {['lock', 'sleep', 'off', 'restart'].includes(layer) && <Power mode={layer} setLayer={setLayer} open={open} system={system} />}
      {tour.guide && <Tour tour={tour} open={open} />}
      {system.brightness < 100 && <div className="dimmer" style={{ opacity: (100 - system.brightness) / 100 }} />}
    </div>
  );
}

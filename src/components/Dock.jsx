import AppIcon from './AppIcon';
import { apps, dockApps } from '../data/apps';
import { external, github, linkedin } from '../data/links';
import { threads } from '../data/questions';

export default function Dock({ windows, open, system, desk }) {
  const unread = threads.length - desk.read.length;
  const item = (id) => (
    <button type="button" className={`dock-item dock-${id}`} key={id} onClick={() => open(id)}>
      <AppIcon id={id} empty={!desk.inBin.length} />
      <span className="dock-label">{apps[id].name}</span>
      {id === 'messages' && unread > 0 && <span className="count">{unread}<span className="sr-only"> new</span></span>}
      {windows.some((win) => win.id === id) && <span className="dock-dot" />}
    </button>
  );
  return (
    <nav className={`dock${system.prefs.magnify ? ' magnify' : ''}`} aria-label="Apps" style={{ '--dock-size': `${system.prefs.dock}px` }}>
      {dockApps.map(item)}
      {[['github', github], ['linkedin', linkedin]].map(([id, link]) => (
        <a className="dock-item" key={id} href={link.href} {...external}>
          <AppIcon id={id} />
          <span className="dock-label">{link.title}</span>
        </a>
      ))}
      <span className="dock-line" />
      {item('bin')}
    </nav>
  );
}

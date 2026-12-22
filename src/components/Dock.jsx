import AppIcon from './AppIcon';
import { apps, dockApps } from '../data/apps';
import { external, github, linkedin } from '../data/links';

export default function Dock({ windows, open }) {
  return (
    <nav className="dock" aria-label="Apps">
      {dockApps.map((id) => (
        <button type="button" className="dock-item" key={id} onClick={() => open(id)}>
          <AppIcon id={id} />
          <span className="dock-label">{apps[id].name}</span>
          {windows.some((win) => win.id === id) && <span className="dock-dot" />}
        </button>
      ))}
      <span className="dock-line" />
      {[['github', github], ['linkedin', linkedin]].map(([id, link]) => (
        <a className="dock-item" key={id} href={link.href} {...external}>
          <AppIcon id={id} />
          <span className="dock-label">{link.title}</span>
        </a>
      ))}
    </nav>
  );
}

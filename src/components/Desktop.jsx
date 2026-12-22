import { useState } from 'react';
import MenuBar from './MenuBar';
import Dock from './Dock';
import Window from './Window';
import { live, projects } from '../data/projects';
import { appViews } from '../apps';
import { useSystem } from '../hooks/useSystem';

const Folder = () => (
  <svg viewBox="0 0 64 54" aria-hidden="true">
    <path d="M3 9a5 5 0 0 1 5-5h15l6 6h27a5 5 0 0 1 5 5v31a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5Z" fill="#3d9df0" />
    <path d="M3 18h58v28a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5Z" fill="#79c3ff" />
  </svg>
);
const File = ({ tag, color }) => (
  <svg viewBox="0 0 64 54" aria-hidden="true">
    <path d="M14 1h25l12 12v40H14Z" fill="#f4f6fa" /><path d="M39 1v12h12Z" fill="#c3cad8" />
    <rect x="8" y="25" width="42" height="17" rx="3" fill={color} />
    <text x="29" y="38" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="800">{tag}</text>
  </svg>
);

const icons = [
  ['For recruiters', <File tag="HIRE" color="#0a6fe8" />, 'quickview'],
  ['Resume.pdf', <File tag="PDF" color="#d02b3f" />, 'resume'],
  ['Projects', <Folder />, 'projects'],
  ['Experience', <Folder />, 'notes', 'role-0'],
  ['Say hi.txt', <File tag="CHAT" color="#0a8f4e" />, 'contact'],
];

export default function Desktop({ windows, activeId, dispatch, open, onSearch, appearance }) {
  const [sticky, setSticky] = useState(true);
  const system = useSystem();

  return (
    <div className="desktop">
      <MenuBar activeId={activeId} open={open} dispatch={dispatch} onSearch={onSearch} system={system} appearance={appearance} />
      <main>
        {sticky && !system.focus && (
          <aside className="sticky" aria-label="Start here">
            <button type="button" className="sticky-close" aria-label="Remove note" onClick={() => setSticky(false)}>×</button>
            <p className="sticky-title">Start here 👋</p>
            <p>{projects.length} projects, including government, airport, military and banking systems. {live.length} are public websites.</p>
            <button type="button" className="sticky-button" onClick={() => open('projects')}>See all projects</button>
          </aside>
        )}
        <ul className="desk-icons" hidden={system.focus}>
          {icons.map(([label, icon, app, target]) => (
            <li key={label}>
              <button type="button" onClick={() => open(app, target)}>{icon}<span>{label}</span></button>
            </li>
          ))}
        </ul>
        {windows.map((win) => {
          const View = appViews[win.id];
          return (
            <Window key={win.id} win={win} active={win.id === activeId} dispatch={dispatch}>
              <View target={win.target} open={open} appearance={appearance} />
            </Window>
          );
        })}
      </main>
      <Dock windows={windows} open={open} />
      {system.brightness < 100 && <div className="dimmer" style={{ opacity: (100 - system.brightness) / 100 }} />}
    </div>
  );
}

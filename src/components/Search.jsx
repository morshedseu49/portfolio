import { useEffect, useRef, useState } from 'react';
import AppIcon from './AppIcon';
import { apps, dockApps } from '../data/apps';
import { notes } from '../data/notes';
import { projects } from '../data/projects';
import { github, linkedin } from '../data/links';

const items = [
  ...dockApps.map((id) => ({ title: apps[id].name, kind: 'App', icon: id, app: id })),
  ...projects.map((project) => ({ title: project.title, kind: 'Project', icon: 'projects', app: 'projects', target: project.title, words: `${project.sub} ${project.points.join(' ')}` })),
  ...notes.map((note) => ({ title: note.title, kind: 'Note', icon: 'notes', app: 'notes', target: note.id, words: `${note.preview} ${note.keywords || ''}` })),
  { title: 'GitHub', kind: 'Link', icon: 'github', href: github.href },
  { title: 'LinkedIn', kind: 'Link', icon: 'linkedin', href: linkedin.href },
];

function find(query) {
  const text = query.trim().toLowerCase();
  if (!text) return items.filter((item) => item.kind === 'App');
  const score = (item) => {
    const title = item.title.toLowerCase();
    if (title.startsWith(text)) return 3;
    if (title.includes(text)) return 2;
    return item.words?.toLowerCase().includes(text) ? 1 : 0;
  };
  return items.map((item) => [score(item), item]).filter(([points]) => points).sort((a, b) => b[0] - a[0]).slice(0, 8).map(([, item]) => item);
}

export default function Search({ onClose, open }) {
  const dialog = useRef(null);
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const results = find(query);

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);
  useEffect(() => { document.getElementById(`result-${index}`)?.scrollIntoView({ block: 'nearest' }); }, [index]);

  const choose = (item) => {
    if (!item) return;
    // Opening an app can unmount this dialog before its close event fires, so report it here too.
    dialog.current.close();
    onClose();
    if (item.href) window.open(item.href, '_blank', 'noopener,noreferrer');
    else open(item.app, item.target);
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const step = e.key === 'ArrowDown' ? 1 : -1;
      if (results.length) setIndex((index + step + results.length) % results.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      choose(results[index]);
    }
  };

  return (
    <dialog ref={dialog} className="spotlight" aria-label="Search" onClose={onClose} onClick={(e) => { if (e.target === dialog.current) dialog.current.close(); }}>
      <div className="spotlight-box">
        <input
          type="text"
          role="combobox"
          aria-label="Search projects, notes and apps"
          aria-expanded={results.length > 0}
          aria-controls="search-results"
          aria-activedescendant={results.length ? `result-${index}` : undefined}
          placeholder="Search projects, notes and apps"
          autoComplete="off"
          autoFocus
          value={query}
          onChange={(e) => { setQuery(e.target.value); setIndex(0); }}
          onKeyDown={onKeyDown}
        />
        <ul id="search-results" role="listbox" aria-label="Results">
          {results.map((item, i) => (
            <li key={`${item.kind}-${item.title}`} id={`result-${i}`} role="option" aria-selected={i === index} onPointerMove={() => setIndex(i)} onClick={() => choose(item)}>
              <AppIcon id={item.icon} /><strong>{item.title}</strong><span>{item.kind}</span>
            </li>
          ))}
        </ul>
        {results.length === 0 && <p className="empty">Nothing matches “{query}”.</p>}
      </div>
    </dialog>
  );
}

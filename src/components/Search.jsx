import { useEffect, useState } from 'react';
import AppIcon from './AppIcon';
import Dialog from './Dialog';
import { allApps, apps } from '../data/apps';
import { notes } from '../data/notes';
import { projects } from '../data/projects';
import { email, github, linkedin, resumeUrl } from '../data/links';

const items = [
  ...['notes', 'projects', 'messages', 'quickview', 'calendar', 'settings', 'finder', 'arcade', ...allApps]
    .filter((id, i, list) => list.indexOf(id) === i)
    .map((id) => ({ title: apps[id].name, kind: 'App', icon: id, app: id, words: apps[id].blurb })),
  ...projects.map((project) => ({ title: project.title, kind: 'Project', icon: 'projects', app: 'projects', target: project.title, words: `${project.sub} ${project.points.join(' ')}` })),
  ...notes.map((note) => ({ title: note.title, kind: 'Note', icon: 'notes', app: 'notes', target: note.id, words: `${note.preview} ${note.keywords || ''}` })),
  { title: 'LinkedIn', kind: 'Link', icon: 'linkedin', href: linkedin.href },
  { title: 'GitHub', kind: 'Link', icon: 'github', href: github.href },
  { title: 'Email me', kind: email.value, icon: 'contact', app: 'contact' },
  { title: 'Download resume', kind: 'PDF', icon: 'resume', href: resumeUrl },
];
const suggestions = [...items.slice(0, 8), ...items.slice(-4)];

function find(query) {
  const text = query.trim().toLowerCase();
  if (!text) return suggestions;
  const score = (item) => {
    const title = item.title.toLowerCase();
    if (title.startsWith(text)) return 3;
    if (title.includes(text)) return 2;
    return item.words?.toLowerCase().includes(text) ? 1 : 0;
  };
  return items.map((item) => [score(item), item]).filter(([points]) => points).sort((a, b) => b[0] - a[0]).slice(0, 8).map(([, item]) => item);
}

export default function Search({ onClose, open }) {
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const results = find(query);
  const suggesting = !query.trim();

  useEffect(() => { document.getElementById(`result-${index}`)?.scrollIntoView({ block: 'nearest' }); }, [index]);

  const choose = (item) => {
    if (!item) return;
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
    <Dialog className="spotlight" label="Search" onClose={onClose}>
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
        <ul id="search-results" className={suggesting ? 'suggesting' : undefined} role="listbox" aria-label={suggesting ? 'Suggestions' : 'Results'}>
          {results.map((item, i) => (
            <li key={`${item.kind}-${item.title}`} id={`result-${i}`} className={item.kind === 'App' ? 'is-app' : undefined} role="option" aria-selected={i === index} onPointerMove={() => setIndex(i)} onClick={() => choose(item)}>
              <AppIcon id={item.icon} /><strong>{item.title}</strong><span>{item.kind}</span>
            </li>
          ))}
        </ul>
        {results.length === 0 && <p className="empty">Nothing matches “{query}”.</p>}
      </div>
    </Dialog>
  );
}

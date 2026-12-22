import { useEffect, useState } from 'react';
import AppIcon from '../components/AppIcon';
import FileArt from '../components/FileArt';
import { allApps, apps } from '../data/apps';
import { experiences } from '../data/experiences';
import { projects } from '../data/projects';
import { resumeUrl } from '../data/links';

const folder = (label, place) => ({ label, kind: 'Folder', place });
const file = (label, kind, tag, color, app, target) => ({ label, kind, tag, color, app, target });
const program = (id) => ({ label: apps[id].name, kind: 'App', app: id, icon: id });
const pdf = { ...file('Golam_Morshed_Resume.pdf', 'PDF document', 'PDF', '#d02b3f'), href: resumeUrl };

const side = [
  ['Favourites', { recents: 'Recents', applications: 'Applications', desktop: 'Desktop', documents: 'Documents', downloads: 'Downloads', projects: 'Projects', experience: 'Experience' }],
  ['Locations', { home: 'Morshed', airdrop: 'AirDrop', bin: 'Bin' }],
];
const names = Object.assign({}, ...side.map(([, places]) => places));

function contents(place, desk) {
  switch (place) {
    case 'home': return ['applications', 'desktop', 'documents', 'downloads', 'projects', 'experience'].map((id) => folder(names[id], id));
    case 'recents': return desk.recent.filter((id) => allApps.includes(id) && id !== 'finder').map(program);
    case 'applications': return allApps.filter((id) => id !== 'finder').map(program);
    case 'desktop': return desk.onDesk;
    case 'documents': return [
      file('Resume.pdf', 'PDF document', 'PDF', '#d02b3f', 'resume'),
      file('About me', 'Note', 'NOTE', '#8a6400', 'notes', 'hello'),
      file('Skills.txt', 'Text document', 'TEXT', '#5b6275', 'notes', 'skills'),
      file('Education', 'Note', 'NOTE', '#8a6400', 'notes', 'education'),
      file('Certifications', 'Note', 'NOTE', '#8a6400', 'notes', 'certifications'),
      file('Published paper', 'Note', 'NOTE', '#8a6400', 'notes', 'publication'),
    ];
    case 'downloads': return [pdf];
    case 'projects': return projects.map((item) => file(item.title, item.sub, 'WORK', '#2f3f9e', 'projects', item.title));
    case 'experience': return experiences.map((job, i) => file(job.role, job.date, 'ROLE', '#0b6b3f', 'notes', `role-${i}`));
    default: return [];
  }
}

export default function Finder({ target, desk, open }) {
  const [trail, setTrail] = useState({ list: [target?.value || 'home'], at: 0 });
  const [view, setView] = useState('grid');
  const [query, setQuery] = useState('');
  const place = trail.list[trail.at];
  const go = (id) => {
    if (id === 'bin') { open('bin'); return; }
    setQuery('');
    setTrail((old) => (old.list[old.at] === id ? old : { list: [...old.list.slice(0, old.at + 1), id], at: old.at + 1 }));
  };
  const move = (by) => setTrail((old) => ({ ...old, at: old.at + by }));
  useEffect(() => { if (target) go(target.value); }, [target]); // eslint-disable-line

  const words = query.trim().toLowerCase();
  const items = contents(place, desk).filter((item) => item.label.toLowerCase().includes(words));
  const title = names[place] || desk.find(place.replace('folder:', ''))?.label || 'Folder';
  const run = (item) => {
    if (item.place) go(item.place);
    else if (item.app === 'finder' && item.target) go(item.target);
    else open(item.app, item.target);
  };

  return (
    <div className="finder">
      <div className="finder-side">
        {side.map(([heading, places]) => (
          <div role="group" aria-label={heading} key={heading}>
            <p className="list-heading">{heading}</p>
            {Object.entries(places).map(([id, name]) => <button type="button" key={id} aria-pressed={id === place} onClick={() => go(id)}>{name}</button>)}
          </div>
        ))}
      </div>
      <div className="files">
        <div className="toolbar">
          <button type="button" className="pill" aria-label="Back" disabled={trail.at === 0} onClick={() => move(-1)}>‹</button>
          <button type="button" className="pill" aria-label="Forward" disabled={trail.at === trail.list.length - 1} onClick={() => move(1)}>›</button>
          <h2>{title}</h2>
          <button type="button" className="pill" onClick={() => setView(view === 'grid' ? 'list' : 'grid')}>{view === 'grid' ? 'List' : 'Icons'}</button>
          <input className="search" type="search" aria-label={`Search ${title}`} placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        {place === 'airdrop' ? (
          <div className="centre">
            <span className="radar" aria-hidden="true" />
            <h3>No one is nearby right now</h3>
            <p className="muted">You can still send me something by email.</p>
            <button type="button" className="button" onClick={() => open('contact')}>Write an email</button>
          </div>
        ) : (
          <ul className={`file-grid file-${view}`}>
            {items.map((item) => {
              const inside = <>{item.icon ? <AppIcon id={item.icon} /> : <FileArt item={item} />}<span>{item.label}</span>{view === 'list' && <small>{item.kind}</small>}</>;
              return (
                <li key={item.id || item.label}>
                  {item.href ? <a href={item.href} download>{inside}</a> : <button type="button" onClick={() => run(item)}>{inside}</button>}
                </li>
              );
            })}
          </ul>
        )}
        {place !== 'airdrop' && items.length === 0 && <p className="empty">{words ? `Nothing here matches “${query}”.` : 'This folder is empty.'}</p>}
      </div>
    </div>
  );
}

import { useState } from 'react';
import AppIcon from '../components/AppIcon';
import { allApps, apps } from '../data/apps';

const list = allApps.filter((id) => id !== 'store');
const updates = [
  ['Finder, Messages, Calendar and Arcade', 'New apps, plus Launchpad, a guided tour and files you can drag to the Bin.'],
  ['Menu bar', 'Battery, Wi-Fi, search, control centre and calendar.'],
  ['Desktop', 'The portfolio became a small computer with windows, a dock and a phone version.'],
];

export default function Store({ open }) {
  const [tab, setTab] = useState('Discover');
  const [query, setQuery] = useState('');
  const words = query.trim().toLowerCase();
  const shown = list.filter((id) => (words
    ? `${apps[id].name} ${apps[id].blurb}`.toLowerCase().includes(words)
    : tab === 'Discover' || apps[id].type === tab));

  return (
    <div className="finder">
      <div className="finder-side" role="group" aria-label="Categories">
        {['Discover', 'Stories', 'Tools', 'Games', 'Updates'].map((name) => (
          <button type="button" key={name} aria-pressed={!words && name === tab} onClick={() => { setTab(name); setQuery(''); }}>{name}</button>
        ))}
      </div>
      <div className="finder-main">
        <input className="search" type="search" aria-label="Search apps" placeholder="Search apps" value={query} onChange={(e) => setQuery(e.target.value)} />
        <h2 className="page-title store-title">{words ? 'Results' : tab}</h2>
        {tab === 'Discover' && !words && (
          <button type="button" className="store-hero" onClick={() => open('playbook')}>
            <span><small>Featured story</small><strong>My Playbook</strong><span>{apps.playbook.blurb}</span></span><AppIcon id="playbook" />
          </button>
        )}
        {tab === 'Updates' && !words ? (
          <ul className="updates">{updates.map(([title, text]) => <li key={title}><strong>{title}</strong><p>{text}</p></li>)}</ul>
        ) : (
          <ul className="store-list">
            {shown.map((id) => (
              <li key={id}><AppIcon id={id} /><p><strong>{apps[id].name}</strong><span>{apps[id].blurb}</span></p><button type="button" className="pill" aria-label={`Open ${apps[id].name}`} onClick={() => open(id)}>Open</button></li>
            ))}
          </ul>
        )}
        {shown.length === 0 && (words || tab !== 'Updates') && <p className="empty">No apps match “{query}”.</p>}
      </div>
    </div>
  );
}

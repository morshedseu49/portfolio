import { useState } from 'react';
import AppIcon from './AppIcon';
import Dialog from './Dialog';
import { allApps, apps } from '../data/apps';
import { external, github, linkedin } from '../data/links';

export default function Launchpad({ open, onClose }) {
  const [query, setQuery] = useState('');
  const matches = (name) => name.toLowerCase().includes(query.trim().toLowerCase());
  const shown = allApps.filter((id) => id !== 'launchpad' && matches(apps[id].name));
  const links = [['github', github], ['linkedin', linkedin]].filter(([, link]) => matches(link.title));
  const start = (id) => { onClose(); open(id); };

  return (
    <Dialog className="launchpad" label="Launchpad" onClose={onClose}>
      <div className="launchpad-page" onClick={(e) => { if (!e.target.closest('button, a, input')) onClose(); }}>
        <form onSubmit={(e) => { e.preventDefault(); if (shown[0]) start(shown[0]); }}>
          <input type="search" aria-label="Search apps" placeholder="Search" autoFocus value={query} onChange={(e) => setQuery(e.target.value)} />
        </form>
        <ul>
          {shown.map((id) => <li key={id}><button type="button" onClick={() => start(id)}><AppIcon id={id} />{apps[id].name}</button></li>)}
          {links.map(([id, link]) => <li key={id}><a href={link.href} {...external}><AppIcon id={id} />{link.title}</a></li>)}
        </ul>
        {shown.length + links.length === 0 && <p>No apps match “{query}”.</p>}
      </div>
    </Dialog>
  );
}

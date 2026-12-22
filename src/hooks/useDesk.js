import { useState } from 'react';

const start = [
  { id: 'hire', label: 'For recruiters', kind: 'Shortcut', tag: 'HIRE', color: '#0a6fe8', app: 'quickview' },
  { id: 'resume', label: 'Resume.pdf', kind: 'PDF document', tag: 'PDF', color: '#d02b3f', app: 'resume' },
  { id: 'projects', label: 'Projects', kind: 'Folder', app: 'finder', target: 'projects' },
  { id: 'experience', label: 'Experience', kind: 'Folder', app: 'finder', target: 'experience' },
  { id: 'hi', label: 'Say hi.txt', kind: 'Text document', tag: 'CHAT', color: '#0a8f4e', app: 'messages' },
  { id: 'old-1', label: 'final_v2_really_final.zip', kind: 'Archive', tag: 'ZIP', color: '#5b6275', junk: true, binned: true },
  { id: 'old-2', label: 'todo_someday.txt', kind: 'Text document', tag: 'TEXT', color: '#5b6275', junk: true, binned: true },
];

// The files on the desktop and in the Bin. They reset when the page reloads.
export function useDesk() {
  const [items, setItems] = useState(start);
  const [renaming, setRenaming] = useState(null);
  const [recent, setRecent] = useState([]);
  const [read, setRead] = useState([]);
  const edit = (id, change) => setItems((old) => old.map((item) => (item.id === id ? { ...item, ...change } : item)));

  return {
    onDesk: items.filter((item) => !item.binned),
    inBin: items.filter((item) => item.binned),
    find: (id) => items.find((item) => item.id === id),
    renaming,
    setRenaming,
    addFolder: (at) => {
      const id = `folder-${Date.now()}`;
      setItems((old) => [...old, { id, label: 'untitled folder', kind: 'Folder', app: 'finder', target: `folder:${id}`, own: true, at }]);
      setRenaming(id);
    },
    rename: (id, label) => { if (label.trim()) edit(id, { label: label.trim() }); setRenaming(null); },
    move: (id, at) => edit(id, { at }),
    bin: (id) => edit(id, { binned: true, at: null }),
    putBack: (id) => edit(id, { binned: false }),
    // Portfolio files are never lost: emptying the Bin returns them to the desktop.
    emptyBin: () => setItems((old) => old.filter((item) => !item.binned || !(item.junk || item.own)).map((item) => ({ ...item, binned: false }))),
    tidy: () => setItems((old) => old.map((item) => ({ ...item, at: null }))),
    sort: () => setItems((old) => [...old].sort((a, b) => a.label.localeCompare(b.label)).map((item) => ({ ...item, at: null }))),
    recent,
    visit: (id) => setRecent((old) => [id, ...old.filter((other) => other !== id)].slice(0, 12)),
    read,
    markRead: (id) => setRead((old) => (old.includes(id) ? old : [...old, id])),
  };
}

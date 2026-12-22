import { useEffect, useRef, useState } from 'react';
import { useKeys } from '../hooks/useKeys';
import { useSaved } from '../hooks/useSaved';
import { notes } from '../data/notes';

const none = [];

export default function Notes({ target, open, active }) {
  const [own, setOwn] = useSaved('notes', none);
  const [selected, setSelected] = useState(target?.value || notes[0].id);
  const [reading, setReading] = useState(Boolean(target));
  const [query, setQuery] = useState('');
  const page = useRef(null);

  const show = (id) => { setSelected(id); setReading(true); };
  useEffect(() => { if (target) show(target.value); }, [target]);
  useEffect(() => { page.current.scrollTop = 0; }, [selected]);

  const words = query.trim().toLowerCase();
  const all = [...own.map((item) => ({ ...item, group: 'Written by you', emoji: '✏️', title: item.text.split('\n')[0].trim() || 'New note', preview: 'Saved in this browser only' })), ...notes];
  const found = all.filter((note) => `${note.title} ${note.preview} ${note.keywords || ''}`.toLowerCase().includes(words));
  const groups = [...new Set(found.map((note) => note.group))];
  const note = all.find((item) => item.id === selected);

  const step = (by) => {
    const next = found[found.findIndex((item) => item.id === selected) + by];
    if (next) show(next.id);
  };
  useKeys(active, { j: () => step(1), ArrowDown: () => step(1), k: () => step(-1), ArrowUp: () => step(-1) });

  const write = () => {
    const id = `own-${Date.now()}`;
    setOwn([{ id, text: '' }, ...own]);
    setQuery('');
    show(id);
  };
  const remove = () => { setOwn(own.filter((item) => item.id !== note.id)); show(notes[0].id); setReading(false); };

  return (
    <div className={`split${reading ? ' reading' : ''}`}>
      <div className="split-list">
        <input className="search" type="search" placeholder="Search notes" aria-label="Search notes" value={query} onChange={(e) => setQuery(e.target.value)} />
        <button type="button" className="new-note" onClick={write}>New note</button>
        {groups.map((group) => (
          <section key={group}>
            <h2 className="list-heading">{group}</h2>
            {found.filter((item) => item.group === group).map((item) => (
              <button type="button" className="note-row" key={item.id} aria-current={item.id === selected || undefined} onClick={() => show(item.id)}>
                <strong>{item.emoji} {item.title}</strong>
                <span>{item.preview}</span>
              </button>
            ))}
          </section>
        ))}
        {found.length === 0 && <p className="empty">No notes match “{query}”.</p>}
      </div>
      <article className="split-page prose" ref={page}>
        <button type="button" className="split-back" onClick={() => setReading(false)}>‹ All notes</button>
        {note.body ? (
          <><h2 className="page-title">{note.title} {note.emoji}</h2>{note.body({ open })}</>
        ) : (
          <div className="own-note" key={note.id}>
            <textarea aria-label="Your note" placeholder="Write something. Only you can see it." autoFocus value={note.text} onChange={(e) => setOwn(own.map((item) => (item.id === note.id ? { ...item, text: e.target.value } : item)))} />
            <button type="button" className="pill" onClick={remove}>Delete note</button>
          </div>
        )}
      </article>
    </div>
  );
}

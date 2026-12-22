import { useEffect, useRef, useState } from 'react';
import { notes } from '../data/notes';

export default function Notes({ target, open }) {
  const [selected, setSelected] = useState(target?.value || notes[0].id);
  const [reading, setReading] = useState(Boolean(target));
  const [query, setQuery] = useState('');
  const page = useRef(null);

  const show = (id) => { setSelected(id); setReading(true); };
  useEffect(() => { if (target) show(target.value); }, [target]);
  useEffect(() => { page.current.scrollTop = 0; }, [selected]);

  const words = query.trim().toLowerCase();
  const found = notes.filter((note) => `${note.title} ${note.preview} ${note.keywords || ''}`.toLowerCase().includes(words));
  const groups = [...new Set(found.map((note) => note.group))];
  const note = notes.find((item) => item.id === selected);

  return (
    <div className={`split${reading ? ' reading' : ''}`}>
      <div className="split-list">
        <input className="search" type="search" placeholder="Search notes" aria-label="Search notes" value={query} onChange={(e) => setQuery(e.target.value)} />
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
        <h2 className="page-title">{note.title} {note.emoji}</h2>
        {note.body({ open })}
      </article>
    </div>
  );
}

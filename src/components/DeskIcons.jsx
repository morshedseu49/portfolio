import { useEffect, useRef, useState } from 'react';
import FileArt from './FileArt';

const ROW = 98;
const overBin = (x, y) => {
  const box = document.querySelector('.dock-bin')?.getBoundingClientRect();
  return box && x > box.left - 14 && x < box.right + 14 && y > box.top - 14 && y < box.bottom + 14;
};

function DeskIcon({ item, place, desk, open, showMenu }) {
  const drag = useRef(null);
  const [offset, setOffset] = useState(null);
  const moved = useRef(false);
  const renaming = desk.renaming === item.id;

  const down = (e) => {
    moved.current = false;
    if (e.button !== 0 || renaming) return;
    const box = e.currentTarget.getBoundingClientRect();
    drag.current = { x: e.clientX, y: e.clientY, left: box.left, top: box.top };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e) => {
    if (!drag.current) return;
    const next = { x: e.clientX - drag.current.x, y: e.clientY - drag.current.y };
    if (!moved.current && Math.hypot(next.x, next.y) < 5) return;
    moved.current = true;
    setOffset(next);
  };
  const up = (e) => {
    const from = drag.current;
    drag.current = null;
    setOffset(null);
    if (!from || !moved.current || e.type === 'pointercancel') return;
    if (overBin(e.clientX, e.clientY)) desk.bin(item.id);
    else desk.move(item.id, { x: Math.max(0, from.left + e.clientX - from.x), y: Math.max(30, from.top + e.clientY - from.y) });
  };

  const style = item.at
    ? { left: `min(${item.at.x}px, calc(100vw - 96px))`, top: `min(${item.at.y}px, calc(100dvh - 190px))` }
    : place;
  if (offset) Object.assign(style, { transform: `translate(${offset.x}px, ${offset.y}px)`, zIndex: 100001 });

  return (
    <li style={style}>
      {renaming ? (
        <form onSubmit={(e) => { e.preventDefault(); desk.rename(item.id, e.currentTarget.elements.name.value); }}>
          <FileArt item={item} />
          <input name="name" aria-label="File name" defaultValue={item.label} autoFocus onFocus={(e) => e.target.select()} onBlur={(e) => desk.rename(item.id, e.target.value)} onKeyDown={(e) => { if (e.key === 'Escape') desk.setRenaming(null); }} />
        </form>
      ) : (
        <button type="button" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onContextMenu={(e) => showMenu(e, item)} onClick={() => { if (!moved.current && item.app) open(item.app, item.target); }}>
          <FileArt item={item} /><span>{item.label}</span>
        </button>
      )}
    </li>
  );
}

export default function DeskIcons({ desk, ...actions }) {
  const [rows, setRows] = useState(5);
  useEffect(() => {
    const fit = () => setRows(Math.max(1, Math.floor((window.innerHeight - 160) / ROW)));
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);
  return (
    <ul className="desk-icons">
      {desk.onDesk.map((item, i) => (
        <DeskIcon key={item.id} item={item} desk={desk} place={{ right: 14 + Math.floor(i / rows) * 100, top: 42 + (i % rows) * ROW }} {...actions} />
      ))}
    </ul>
  );
}

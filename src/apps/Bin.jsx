import { useState } from 'react';
import FileArt from '../components/FileArt';

export default function Bin({ desk }) {
  const [selected, setSelected] = useState(null);
  const items = desk.inBin;
  const chosen = items.find((item) => item.id === selected);
  return (
    <div className="files">
      <div className="toolbar">
        <span className="muted">{items.length} {items.length === 1 ? 'item' : 'items'}</span>
        <button type="button" className="pill" disabled={!chosen} onClick={() => desk.putBack(selected)}>Put back</button>
        <button type="button" className="pill" disabled={!items.length} onClick={desk.emptyBin}>Empty Bin</button>
      </div>
      <ul className="file-grid">
        {items.map((item) => (
          <li key={item.id}>
            <button type="button" aria-pressed={item.id === selected} onClick={() => setSelected(item.id)} onDoubleClick={() => desk.putBack(item.id)}><FileArt item={item} /><span>{item.label}</span></button>
          </li>
        ))}
      </ul>
      <p className="empty">{items.length ? 'Select a file to put it back.' : 'The Bin is empty.'} You can drag a desktop icon onto the Bin in the dock. My own files return to the desktop when you empty it.</p>
    </div>
  );
}

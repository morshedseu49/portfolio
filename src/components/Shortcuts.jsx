import Dialog from './Dialog';
import { apps } from '../data/apps';

export const appKeys = { l: 'launchpad', f: 'finder', n: 'notes', s: 'messages', m: 'contact', p: 'projects', u: 'music', c: 'calendar', r: 'resume', t: 'terminal', e: 'quickview', g: 'arcade' };

const others = [
  ['/', 'Search everything'],
  ['Ctrl K or ⌘ K', 'Search, even while typing'],
  ['W', 'Close the front window'],
  ['] and [', 'Next and previous window'],
  ['J and K', 'Next and previous note'],
  ['→ and ←', 'Next and previous project or slide'],
  ['Esc', 'Close a menu, layer or window'],
  ['?', 'Show this list'],
];

export default function Shortcuts({ onClose }) {
  const row = ([key, text]) => <div key={key}><dt>{text}</dt><dd><kbd>{key}</kbd></dd></div>;
  return (
    <Dialog className="sheet" label="Keyboard shortcuts" onClose={onClose}>
      <div className="sheet-box">
        <h2>Keyboard shortcuts <button type="button" className="pill" onClick={onClose}>Close</button></h2>
        <dl>
          {Object.entries(appKeys).map(([key, id]) => row([key.toUpperCase(), apps[id].name]))}
          {others.map(row)}
        </dl>
        <p className="muted">Single keys work when you aren't typing. You can turn them off in Settings, General.</p>
      </div>
    </Dialog>
  );
}

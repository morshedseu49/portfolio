import FileArt from '../components/FileArt';
import { apps } from '../data/apps';

export default function Info({ target, desk }) {
  const item = desk.find(target?.value) || { label: 'Desktop', kind: 'Folder' };
  const rows = {
    Kind: item.kind,
    Where: item.binned ? 'Bin' : item.id ? 'Desktop' : 'Morshed',
    [item.id ? 'Opens in' : 'Items']: item.id ? apps[item.app]?.name || 'Nothing' : desk.onDesk.length,
  };
  return (
    <div className="page info">
      <p><FileArt item={item} /><strong>{item.label}</strong></p>
      <dl>{Object.entries(rows).map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
    </div>
  );
}

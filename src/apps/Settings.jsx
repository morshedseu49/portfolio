import { useCallback, useEffect, useId, useState } from 'react';
import { createPortal } from 'react-dom';
import ContextMenu from '../components/ContextMenu';
import Glyph from '../components/Glyph';
import Switch from '../components/Switch';
import portrait from '../assets/images/morshed-cutout.webp';
import { useBattery, useOnline } from '../hooks/useDevice';
import { allApps } from '../data/apps';
import { devices, hotspot, known, others } from '../data/networks';
import { live, projects } from '../data/projects';

const options = {
  theme: { auto: 'Auto', light: 'Light', dark: 'Dark' },
  accent: { blue: 'Blue', purple: 'Purple', red: 'Red', orange: 'Orange', green: 'Green' },
  wallpaper: { river: 'River', plaid: 'Plaid', sunset: 'Sunset', forest: 'Forest', aurora: 'Aurora', dunes: 'Dunes', mint: 'Mint', night: 'Night' },
};

// words helps the search box find a pane by what is inside it.
const panes = {
  wifi: { name: 'Wi-Fi', color: '#0a7bff', words: 'network internet hotspot', text: 'Connect this computer to the internet. Turn on Wi-Fi, then choose a network to join.' },
  bluetooth: { name: 'Bluetooth', color: '#0a7bff', words: 'keyboard trackpad headphones earbuds device', text: 'Connect the accessories you use for music, typing and games.' },
  general: { name: 'General', color: '#8a8a90', words: 'about privacy shortcuts keyboard system', text: 'What this computer is and how it behaves.' },
  appearance: { name: 'Appearance', color: '#0a7bff', words: 'theme dark light accent colour color', text: 'Choose the theme and the accent colour.' },
  wallpaper: { name: 'Wallpaper', color: '#1f9fd6', words: 'background desktop picture' },
  dock: { name: 'Desktop & Dock', color: '#606066', words: 'size icons magnify clean up', text: 'Adjust the dock and the icons on your desktop.' },
  menubar: { name: 'Menu Bar', color: '#606066', words: 'date clock 24-hour time', text: 'Choose what the menu bar shows.' },
  focus: { name: 'Focus', color: '#5d55e0', words: 'quiet hide icons', text: 'Hides the desktop icons and the yellow note, so only your windows are left.' },
  battery: { name: 'Battery', color: '#1c9a45', words: 'low power energy', text: 'Low Power turns off animation and blur.' },
};
const phonePanes = ['appearance', 'wallpaper', 'general'];

const Tile = ({ id }) => <span className="set-tile" style={{ background: panes[id].color }}><Glyph name={id} /></span>;

function Choice({ name, title, hideTitle, value, onChange }) {
  const group = useId();
  return (
    <fieldset className={`choice choice-${name}`}>
      <legend className={hideTitle ? 'sr-only' : undefined}>{title}</legend>
      {Object.entries(options[name]).map(([id, label]) => (
        <label key={id} title={label}>
          <input type="radio" name={group} checked={value === id} onChange={() => onChange(id)} />
          <span className={`swatch ${name}-${id}`}>{name === 'theme' && <i />}</span>
          <span>{label}</span>
        </label>
      ))}
    </fieldset>
  );
}

const Row = ({ label, children }) => <div className="set-row"><span>{label}</span><span className="set-end">{children}</span></div>;
const Group = ({ title, children }) => <section>{title && <h3>{title}</h3>}<div className="set-card">{children}</div></section>;

export default function Settings({ target, appearance, system, desk, open, isPhone }) {
  const [trail, setTrail] = useState(() => ({ list: [target?.value || (isPhone ? 'appearance' : 'wifi')], at: 0 }));
  const [query, setQuery] = useState('');
  const [details, setDetails] = useState(false);
  const [menu, setMenu] = useState(null);
  const closeMenu = useCallback(() => setMenu(null), []);
  const battery = useBattery();
  const online = useOnline();
  const { prefs, setPref } = system;

  const pane = trail.list[trail.at];
  const go = (id) => setTrail((old) => (old.list[old.at] === id ? old : { list: [...old.list.slice(0, old.at + 1), id], at: old.at + 1 }));
  const move = (by) => setTrail((old) => ({ ...old, at: old.at + by }));
  useEffect(() => { if (target) go(target.value); }, [target]);

  const pref = (key, label) => <Row label={label}><Switch label={label} on={prefs[key]} onChange={(value) => setPref(key, value)} /></Row>;
  // The panes that turn one thing on or off have their switch in the heading.
  const switchHead = (key) => (
    <header className="set-head">
      <Tile id={pane} />
      <div><h2>{panes[pane].name}</h2><p>{panes[pane].text}</p></div>
      <Switch label={panes[pane].name} on={system[key]} onChange={() => system.flip(key)} />
    </header>
  );
  const plainHead = () => <header className="set-head set-head-centre"><Tile id={pane} /><h2>{panes[pane].name}</h2><p>{panes[pane].text}</p></header>;

  const showMenu = (e, name) => {
    const box = e.currentTarget.getBoundingClientRect();
    setMenu({
      x: box.right - 210,
      y: box.bottom + 4,
      items: [
        ['Join This Network', () => system.set('network', name), system.network === name],
        ['Copy Network Name', () => navigator.clipboard?.writeText(name).catch(() => {})],
      ],
    });
  };
  const network = (name, icon = 'wifi') => (
    <div className="set-row" key={name}>
      <button type="button" className="set-join" aria-pressed={system.network === name} onClick={() => system.set('network', name)}><span aria-hidden="true">{system.network === name ? '✓' : ''}</span>{name}</button>
      <span className="set-end"><Glyph name="lock" /><Glyph name={icon} /><button type="button" className="set-more" aria-label={`Options for ${name}`} onClick={(e) => showMenu(e, name)}><Glyph name="more" /></button></span>
    </div>
  );

  const views = {
    wifi: () => (
      <>
        {switchHead('wifi')}
        {system.wifi && (
          <>
            <Group>
              <Row label={<strong>{system.network}</strong>}>
                <span className="set-on">Connected</span><Glyph name="lock" /><Glyph name={system.network === hotspot ? 'phone' : 'wifi'} />
                <button type="button" className="pill" aria-expanded={details} onClick={() => setDetails(!details)}>Details…</button>
              </Row>
              {details && <><Row label="Security">WPA3 Personal</Row><Row label="Your real device">{online ? 'Online' : 'Offline'}</Row></>}
            </Group>
            <Group title="Personal Hotspots">{network(hotspot, 'phone')}</Group>
            <Group title="Known Network">{network(known)}</Group>
            <Group title="Other Networks">{others.map((name) => network(name))}</Group>
          </>
        )}
        <p className="set-note">These networks belong to the pretend computer. Your own connection doesn't change.</p>
      </>
    ),
    bluetooth: () => (
      <>
        {switchHead('bluetooth')}
        {system.bluetooth && (
          <Group title="My Devices">
            {devices.map((device) => {
              const on = system.devices.includes(device.id);
              return (
                <div className="set-row" key={device.id}>
                  <Glyph name={device.id} />
                  <span className="set-device"><strong>{device.name}</strong>{on ? `Connected, ${device.charge}%` : 'Not connected'}</span>
                  <button type="button" className="pill" aria-label={`${on ? 'Disconnect' : 'Connect'} ${device.name}`} onClick={() => system.set('devices', on ? system.devices.filter((id) => id !== device.id) : [...system.devices, device.id])}>{on ? 'Disconnect' : 'Connect'}</button>
                </div>
              );
            })}
          </Group>
        )}
        <p className="set-note">These devices belong to the pretend computer. Nothing connects to yours.</p>
      </>
    ),
    general: () => (
      <>
        {plainHead()}
        <Group title="About">
          <Row label="Name">Morshed's Portfolio</Row>
          <Row label="Built">In Dhaka, Bangladesh</Row>
          <Row label="Engine">React and Vite</Row>
          <Row label="Projects">{projects.length}, {live.length} public</Row>
          <Row label="Apps">{allApps.length}</Row>
          <Row label="System">Morshed OS</Row>
        </Group>
        {!isPhone && <Group title="Keyboard">{pref('shortcuts', 'Single-key shortcuts')}</Group>}
        <div className="button-row">
          <button type="button" className="pill" onClick={() => open('about')}>About this site</button>
          <button type="button" className="pill" onClick={() => open('privacy')}>Privacy</button>
        </div>
      </>
    ),
    appearance: () => (
      <>
        {plainHead()}
        <Group>
          <Choice name="theme" title="Appearance" value={appearance.theme} onChange={appearance.setTheme} />
          <Choice name="accent" title="Accent colour" value={appearance.accent} onChange={appearance.setAccent} />
        </Group>
      </>
    ),
    wallpaper: () => (
      <>
        <header className="set-head set-wall"><span className={`swatch wallpaper-${appearance.wallpaper}`} /><div><h2>{options.wallpaper[appearance.wallpaper]}</h2><p>Current wallpaper</p></div></header>
        <section><h3>All wallpapers</h3><Choice name="wallpaper" title="Wallpaper" hideTitle value={appearance.wallpaper} onChange={appearance.setWallpaper} /></section>
      </>
    ),
    dock: () => (
      <>
        {plainHead()}
        <Group title="Dock">
          <Row label="Size"><input type="range" aria-label="Dock size" min="36" max="64" value={prefs.dock} onChange={(e) => setPref('dock', Number(e.target.value))} /></Row>
          {pref('magnify', 'Magnification')}
        </Group>
        <Group title="Desktop">
          {pref('icons', 'Show desktop icons')}
          <Row label="Tidy up desktop icons"><button type="button" className="pill" onClick={desk.tidy}>Clean Up</button></Row>
        </Group>
      </>
    ),
    menubar: () => <>{plainHead()}<Group>{pref('date', 'Show the date')}{pref('clock24', 'Use a 24-hour clock')}</Group></>,
    focus: () => <>{switchHead('focus')}<p className="set-note">Focus is {system.focus ? 'on' : 'off'}.</p></>,
    battery: () => (
      <>
        {plainHead()}
        <Group>
          <Row label="Low Power"><Switch label="Low Power" on={system.lowPower} onChange={() => system.flip('lowPower')} /></Row>
          <Row label="Your battery">{battery ? `${battery.level}%${battery.charging ? ', charging' : ''}` : 'Not shared by this browser'}</Row>
        </Group>
      </>
    ),
  };

  const words = query.trim().toLowerCase();
  const shown = Object.entries(panes).filter(([id, item]) => (!isPhone || phonePanes.includes(id)) && `${item.name} ${item.words}`.toLowerCase().includes(words));

  return (
    <div className="finder settings">
      <div className="finder-side" role="group" aria-label="Settings">
        <input className="search" type="search" aria-label="Search settings" placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} />
        <button type="button" className="settings-me" onClick={() => open('quickview')}><span className="avatar"><img src={portrait} alt="" /></span><span><strong>Md. Golam Morshed</strong>Morshed ID</span></button>
        {shown.map(([id, item]) => (
          <button type="button" className="set-pick" key={id} aria-pressed={id === pane} onClick={() => go(id)}><Tile id={id} />{item.name}</button>
        ))}
        {shown.length === 0 && <p className="set-note">No settings match “{query}”.</p>}
      </div>
      <div className="set-main">
        <div className="set-bar">
          <button type="button" aria-label="Back" disabled={trail.at === 0} onClick={() => move(-1)}>‹</button>
          <button type="button" aria-label="Forward" disabled={trail.at === trail.list.length - 1} onClick={() => move(1)}>›</button>
          <strong>{panes[pane].name}</strong>
        </div>
        <div className="set-page" key={pane}>{views[pane]()}</div>
      </div>
      {menu && createPortal(<ContextMenu {...menu} onClose={closeMenu} />, document.body)}
    </div>
  );
}

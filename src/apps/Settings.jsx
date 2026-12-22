import { useEffect, useId, useState } from 'react';
import Switch from '../components/Switch';
import portrait from '../assets/images/morshed-cutout.webp';
import { useBattery, useOnline } from '../hooks/useDevice';
import { allApps } from '../data/apps';
import { live, projects } from '../data/projects';

const options = {
  theme: { auto: 'Match device', light: 'Light', dark: 'Dark' },
  accent: { blue: 'Blue', red: 'Red', green: 'Green', orange: 'Orange', purple: 'Purple' },
  wallpaper: { river: 'River', plaid: 'Plaid', sunset: 'Sunset', forest: 'Forest', aurora: 'Aurora', dunes: 'Dunes', mint: 'Mint', night: 'Night' },
};

function Choice({ name, title, value, onChange }) {
  const group = useId();
  return (
    <fieldset className={`choice choice-${name}`}>
      <legend>{title}</legend>
      {Object.entries(options[name]).map(([id, label]) => (
        <label key={id}>
          <input type="radio" name={group} checked={value === id} onChange={() => onChange(id)} />
          <span className={`swatch ${name}-${id}`} />
          {label}
        </label>
      ))}
    </fieldset>
  );
}

const Rows = ({ items }) => <dl className="setting-rows">{Object.entries(items).map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>;
const Toggle = ({ label, on, onChange }) => <div><dt>{label}</dt><dd><Switch label={label} on={on} onChange={onChange} /></dd></div>;

const panes = { general: 'General', appearance: 'Appearance', wallpaper: 'Wallpaper', dock: 'Desktop & Dock', menubar: 'Menu Bar', focus: 'Focus', wifi: 'Wi-Fi', bluetooth: 'Bluetooth', battery: 'Battery' };
const phonePanes = ['general', 'appearance', 'wallpaper'];

export default function Settings({ target, appearance, system, desk, open, isPhone }) {
  const [pane, setPane] = useState(target?.value || (isPhone ? 'appearance' : 'general'));
  useEffect(() => { if (target) setPane(target.value); }, [target]);
  const battery = useBattery();
  const online = useOnline();
  const { prefs, setPref } = system;
  const pref = (key, label) => <Toggle label={label} on={prefs[key]} onChange={(value) => setPref(key, value)} />;
  const flip = (key, label) => <Toggle label={label} on={system[key]} onChange={() => system.flip(key)} />;

  const views = {
    general: () => (
      <>
        <Rows items={{ Name: 'Morshed\'s Portfolio', Built: 'In Dhaka, Bangladesh', Engine: 'React and Vite', Projects: `${projects.length}, ${live.length} public`, Apps: allApps.length, System: 'Morshed OS' }} />
        {!isPhone && <dl className="setting-rows">{pref('shortcuts', 'Single-key shortcuts')}</dl>}
        <div className="button-row">
          <button type="button" className="button button-soft" onClick={() => open('about')}>About this site</button>
          <button type="button" className="button button-soft" onClick={() => open('privacy')}>Privacy</button>
        </div>
      </>
    ),
    appearance: () => (
      <>
        <Choice name="theme" title="Theme" value={appearance.theme} onChange={appearance.setTheme} />
        <Choice name="accent" title="Accent colour" value={appearance.accent} onChange={appearance.setAccent} />
      </>
    ),
    wallpaper: () => <Choice name="wallpaper" title="Pick a wallpaper" value={appearance.wallpaper} onChange={appearance.setWallpaper} />,
    dock: () => (
      <>
        <dl className="setting-rows">
          <div><dt>Dock size</dt><dd><input type="range" aria-label="Dock size" min="36" max="64" value={prefs.dock} onChange={(e) => setPref('dock', Number(e.target.value))} /></dd></div>
          {pref('magnify', 'Magnify icons on hover')}
          {pref('icons', 'Show desktop icons')}
        </dl>
        <button type="button" className="button button-soft" onClick={desk.tidy}>Clean up desktop icons</button>
      </>
    ),
    menubar: () => <dl className="setting-rows">{pref('date', 'Show the date')}{pref('clock24', 'Use a 24-hour clock')}</dl>,
    focus: () => <><dl className="setting-rows">{flip('focus', 'Focus')}</dl><p className="muted">Hides the desktop icons and the yellow note, so only your windows are left.</p></>,
    wifi: () => <><dl className="setting-rows">{flip('wifi', 'Wi-Fi')}</dl><Rows items={{ Network: system.wifi ? system.network : 'Not connected', 'Your real connection': online ? 'Online' : 'Offline' }} /><p className="muted">The switch is part of the pretend computer. It doesn't change your device.</p></>,
    bluetooth: () => <><dl className="setting-rows">{flip('bluetooth', 'Bluetooth')}</dl><p className="muted">The switch is part of the pretend computer. It doesn't change your device.</p></>,
    battery: () => <><Rows items={{ 'Your battery': battery ? `${battery.level}%${battery.charging ? ', charging' : ''}` : 'Not shared by this browser' }} /><dl className="setting-rows">{flip('lowPower', 'Low Power')}</dl><p className="muted">Low Power turns off animation and blur.</p></>,
  };

  return (
    <div className="finder settings">
      <div className="finder-side" role="group" aria-label="Settings">
        <p className="settings-me"><span className="avatar"><img src={portrait} alt="" /></span><span><strong>Golam Morshed</strong>Morshed OS</span></p>
        {Object.entries(panes).filter(([id]) => !isPhone || phonePanes.includes(id)).map(([id, name]) => (
          <button type="button" key={id} aria-pressed={id === pane} onClick={() => setPane(id)}>{name}</button>
        ))}
      </div>
      <div className="finder-main"><h2 className="page-title">{panes[pane]}</h2>{views[pane]()}</div>
    </div>
  );
}

import { useState } from 'react';
import { hotspot, known, others as otherNetworks } from '../data/networks';
import Switch from './Switch';
import ThemeGlyph from './ThemeGlyph';
import { useBattery, useFullscreen, useOnline } from '../hooks/useDevice';
import { clockTime, useNow } from '../hooks/useNow';

const Icon = ({ children, width = 18 }) => (
  <svg viewBox="0 0 24 24" width={width} height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);

const BatteryIcon = ({ battery }) => (
  <svg viewBox="0 0 30 18" width="25" height="15" aria-hidden="true">
    <rect x="1" y="2.5" width="24" height="13" rx="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <path d="M27 6.500v5c1.300-.4 2-1.300 2-2.500s-.7-2.100-2-2.500Z" fill="currentColor" />
    <rect x="3.500" y="5" width={19 * ((battery?.level ?? 100) / 100)} height="8" rx="2" fill="currentColor" />
  </svg>
);

const WifiIcon = ({ online }) => (
  <Icon>
    <path d="M2.500 9.500a14 14 0 0 1 19 0M6 13.300a9 9 0 0 1 12 0M9.500 17a4 4 0 0 1 5 0" opacity={online ? 1 : 0.4} />
    <circle cx="12" cy="20" r=".8" fill="currentColor" />
    {!online && <path d="M4 3l16 18" />}
  </Icon>
);

function Calendar({ now, clock24, open }) {
  const year = now.getFullYear();
  const month = now.getMonth();
  const blanks = (new Date(year, month, 1).getDay() + 6) % 7;
  const days = new Date(year, month + 1, 0).getDate();
  return (
    <div className="calendar">
      <p className="panel-title">{now.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</p>
      <ol>
        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => <li className="calendar-day" key={day}>{day}</li>)}
        {Array.from({ length: blanks }, (_, i) => <li key={`blank-${i}`} aria-hidden="true" />)}
        {Array.from({ length: days }, (_, i) => (
          <li key={i} aria-current={i + 1 === now.getDate() ? 'date' : undefined}>{i + 1}</li>
        ))}
      </ol>
      <p className="calendar-dhaka">It's <strong>{clockTime(now, { timeZone: 'Asia/Dhaka', clock24 })}</strong> for me in Dhaka.</p>
      <button type="button" className="panel-row" onClick={() => open('calendar')}>Open Calendar…</button>
    </div>
  );
}

function BatteryPanel({ battery, system, openSettings }) {
  let source = "This browser doesn't share battery details";
  if (battery) source = `Power Source: ${battery.charging ? 'Power Adapter' : 'Battery'}`;
  return (
    <>
      <div className="panel-head"><p className="panel-title">Battery</p>{battery && <span>{battery.level}%</span>}</div>
      <p className="panel-note">{source}</p>
      <hr />
      <p className="panel-label">Energy Mode</p>
      <button type="button" className="panel-row" aria-pressed={system.lowPower} onClick={() => system.flip('lowPower')}>
        <span className={`badge${system.lowPower ? ' badge-yellow' : ' badge-off'}`}><BatteryIcon battery={{ level: 25 }} /></span>
        Low Power<small>{system.lowPower ? 'On' : 'Off'}</small>
      </button>
      <hr />
      <p className="panel-note">{system.music.playing ? 'Using energy: Music' : 'No Apps Using Significant Energy'}</p>
      <hr />
      <button type="button" className="panel-row" onClick={openSettings}>Battery Settings…</button>
    </>
  );
}

function WifiPanel({ online, system, openSettings }) {
  const [others, setOthers] = useState(false);
  const network = (name, badge, icon, extra) => (
    <button type="button" className="panel-row" aria-pressed={system.network === name} onClick={() => system.set('network', name)}>
      <span className={`badge ${system.network === name ? badge : 'badge-off'}`}>{icon}</span>{name}<small>{extra}</small>
    </button>
  );
  return (
    <>
      <div className="panel-head">
        <p className="panel-title">Wi-Fi</p>
        <Switch label="Wi-Fi" on={system.wifi} onChange={() => system.flip('wifi')} />
      </div>
      {!online && <p className="panel-note">Your device is offline right now.</p>}
      {system.wifi && (
        <>
          <hr />
          <p className="panel-label">Personal Hotspot</p>
          {network(hotspot, 'badge-green', <Icon><rect x="7.5" y="3" width="9" height="18" rx="2.5" /><path d="M11 17.500h2" /></Icon>, '5G')}
          <hr />
          <p className="panel-label">Known Network</p>
          {network(known, 'badge-blue', <WifiIcon online />, <Icon><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></Icon>)}
          <hr />
          <button type="button" className="panel-row" aria-expanded={others} onClick={() => setOthers(!others)}>
            Other Networks<small className="chevron"><Icon><path d="m9 6 6 6-6 6" /></Icon></small>
          </button>
          {others && otherNetworks.map((name) => <div key={name}>{network(name, 'badge-blue', <WifiIcon online />, '')}</div>)}
        </>
      )}
      <hr />
      <button type="button" className="panel-row" onClick={openSettings}>Wi-Fi Settings…</button>
    </>
  );
}

function Slider({ title, value, min, onChange, low, high }) {
  return (
    <label className="tile slider">
      <strong>{title}</strong>
      <span>{low}<input type="range" min={min} max="100" value={value} onChange={(e) => onChange(Number(e.target.value))} />{high}</span>
    </label>
  );
}

const Sun = ({ rays }) => (
  <Icon><circle cx="12" cy="12" r="3.500" /><path d={rays ? 'M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.700 1.700M17.300 17.300 19 19M5 19l1.700-1.700M17.300 6.700 19 5' : 'M12 5v.1M12 19v.1M5 12h.1M19 12h.1'} /></Icon>
);
const Speaker = ({ waves }) => (
  <Icon><path d="M4 9.500v5h3.500l4.500 4v-13l-4.500 4Z" />{waves && <path d="M15.500 9.500a4 4 0 0 1 0 5M18.300 7a8 8 0 0 1 0 10" />}</Icon>
);
const Solid = ({ d }) => <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path fill="currentColor" d={d} /></svg>;

function ControlCentre({ system, appearance }) {
  const [fullscreen, toggleFullscreen] = useFullscreen();
  const { music } = system;
  const radio = (key, name, status, icon) => (
    <button type="button" className="panel-row" aria-pressed={system[key]} onClick={() => system.flip(key)}>
      <span className={`badge ${system[key] ? 'badge-blue' : 'badge-off'}`}>{icon}</span>
      <span><strong>{name}</strong>{system[key] ? status : 'Off'}</span>
    </button>
  );
  return (
    <div className="control">
      <div className="tile control-radios">
        {radio('wifi', 'Wi-Fi', system.network, <WifiIcon online />)}
        {radio('bluetooth', 'Bluetooth', 'On', <Icon><path d="m7 7.500 10 9-5 4.500V3l5 4.500-10 9" /></Icon>)}
        {radio('airdrop', 'AirDrop', 'Contacts Only', <Icon><path d="M7.500 19a9 9 0 1 1 9 0M9.500 15.500a5 5 0 1 1 5 0" /><circle cx="12" cy="11.500" r="1" fill="currentColor" /></Icon>)}
      </div>
      <div className="tile music">
        <span className="music-cover"><Solid d="M9 18.200V6l10-2v11.700a2.800 2.800 0 1 1-2-2.700V8.300l-6 1.200v8.700a2.800 2.800 0 1 1-2-2.700Z" /></span>
        <strong aria-live="polite">{music.title}</strong>
        <div>
          <button type="button" aria-label="Previous track" onClick={music.previous}><Solid d="M5 5h2.500v14H5zM19 5v14L8.500 12Z" /></button>
          <button type="button" aria-label={music.playing ? 'Pause' : 'Play'} onClick={music.toggle}><Solid d={music.playing ? 'M6 5h4v14H6zM14 5h4v14h-4z' : 'M7 4.500v15L19.500 12Z'} /></button>
          <button type="button" aria-label="Next track" onClick={music.next}><Solid d="M16.500 5H19v14h-2.500zM5 5v14l10.500-7Z" /></button>
        </div>
      </div>
      <div className="tile">{radio('focus', 'Focus', 'On', <ThemeGlyph />)}</div>
      <Slider title="Display" min="30" value={system.brightness} onChange={(value) => system.set('brightness', value)} low={<Sun />} high={<Sun rays />} />
      <Slider title="Sound" min="0" value={system.volume} onChange={(value) => system.set('volume', value)} low={<Speaker />} high={<Speaker waves />} />
      <button type="button" className="tile control-extra" aria-pressed={appearance.dark} onClick={() => appearance.setTheme(appearance.dark ? 'light' : 'dark')}>
        <ThemeGlyph dark={appearance.dark} />Dark Mode
      </button>
      {toggleFullscreen && (
        <button type="button" className="tile control-extra" aria-pressed={fullscreen} onClick={toggleFullscreen}>
          <Icon><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></Icon>Full Screen
        </button>
      )}
    </div>
  );
}

export default function StatusMenus({ menu, hoverMenu, toggleMenu, onSearch, open, system, appearance }) {
  const battery = useBattery();
  const online = useOnline();
  const now = useNow();

  const { clock24, date: showDate } = system.prefs;
  const day = now.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }).replace(',', '');
  const date = `${showDate ? `${day} ` : ''}${clockTime(now, { clock24 })}`;

  const item = (id, label, icon, panel) => (
    <div className="menu menu-right" onPointerEnter={() => hoverMenu(id)}>
      <button type="button" className="status-button" aria-label={label} aria-expanded={menu === id} onClick={() => toggleMenu(id)}>{icon}</button>
      {menu === id && <div className={`panel panel-${id}`}>{panel}</div>}
    </div>
  );

  return (
    <>
      {item('battery', 'Battery', <BatteryIcon battery={battery} />, <BatteryPanel battery={battery} system={system} openSettings={() => open('settings', 'battery')} />)}
      {item('wifi', 'Wi-Fi', <WifiIcon online={online && system.wifi} />, <WifiPanel online={online} system={system} openSettings={() => open('settings', 'wifi')} />)}
      <button type="button" className="status-button" aria-label="Search" title="Search (Ctrl K or ⌘ K)" onClick={onSearch}>
        <Icon><circle cx="10.500" cy="10.500" r="6.500" /><path d="m15.500 15.500 5 5" /></Icon>
      </button>
      {item('control', 'Control centre', (
        <Icon>
          <rect x="3" y="3.500" width="18" height="7" rx="3.500" /><circle cx="17" cy="7" r="2" fill="currentColor" stroke="none" />
          <rect x="3" y="13.500" width="18" height="7" rx="3.500" fill="currentColor" />
        </Icon>
      ), <ControlCentre system={system} appearance={appearance} />)}
      {item('clock', `Calendar, ${date}`, <span className="menubar-time">{date}</span>, <Calendar now={now} clock24={clock24} open={open} />)}
    </>
  );
}

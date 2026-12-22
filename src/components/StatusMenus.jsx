import ThemeGlyph from './ThemeGlyph';
import { Choice } from '../apps/Settings';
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

function Calendar({ now }) {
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
      <p className="calendar-dhaka">It's <strong>{clockTime(now, 'Asia/Dhaka')}</strong> for me in Dhaka.</p>
    </div>
  );
}

function ControlCentre({ appearance }) {
  const [fullscreen, toggleFullscreen] = useFullscreen();
  return (
    <div className="control">
      <div className="control-tiles">
        <button type="button" aria-pressed={appearance.dark} onClick={() => appearance.setTheme(appearance.dark ? 'light' : 'dark')}>
          <ThemeGlyph dark={appearance.dark} />Dark mode<span>{appearance.dark ? 'On' : 'Off'}</span>
        </button>
        {toggleFullscreen && (
          <button type="button" aria-pressed={fullscreen} onClick={toggleFullscreen}>
            <Icon><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></Icon>Full screen<span>{fullscreen ? 'On' : 'Off'}</span>
          </button>
        )}
      </div>
      <Choice name="accent" title="Accent colour" value={appearance.accent} onChange={appearance.setAccent} />
      <Choice name="wallpaper" title="Wallpaper" value={appearance.wallpaper} onChange={appearance.setWallpaper} />
    </div>
  );
}

export default function StatusMenus({ menu, hoverMenu, toggleMenu, onSearch, appearance }) {
  const battery = useBattery();
  const online = useOnline();
  const now = useNow();

  const batteryText = battery
    ? `${battery.level}%${battery.charging ? ', charging' : ''}`
    : "Your browser doesn't share the battery level.";
  const date = `${now.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' }).replace(',', '')} ${clockTime(now)}`;

  const item = (id, label, icon, panel) => (
    <div className="menu menu-right" onPointerEnter={() => hoverMenu(id)}>
      <button type="button" className="status-button" aria-label={label} aria-expanded={menu === id} onClick={() => toggleMenu(id)}>{icon}</button>
      {menu === id && <div className={`panel panel-${id}`}>{panel}</div>}
    </div>
  );

  return (
    <>
      {item('battery', 'Battery', <BatteryIcon battery={battery} />, <><p className="panel-title">Battery</p><p>{batteryText}</p></>)}
      {item('wifi', 'Wi-Fi', <WifiIcon online={online} />, <><p className="panel-title">Internet</p><p>{online ? 'You are connected.' : 'You are offline.'}</p></>)}
      <button type="button" className="status-button" aria-label="Search" title="Search (Ctrl K or ⌘ K)" onClick={onSearch}>
        <Icon><circle cx="10.500" cy="10.500" r="6.500" /><path d="m15.500 15.500 5 5" /></Icon>
      </button>
      {item('control', 'Control centre', (
        <Icon>
          <rect x="3" y="3.500" width="18" height="7" rx="3.500" /><circle cx="17" cy="7" r="2" fill="currentColor" stroke="none" />
          <rect x="3" y="13.500" width="18" height="7" rx="3.500" fill="currentColor" />
        </Icon>
      ), <ControlCentre appearance={appearance} />)}
      {item('clock', `Calendar, ${date}`, <span className="menubar-time">{date}</span>, <Calendar now={now} />)}
    </>
  );
}

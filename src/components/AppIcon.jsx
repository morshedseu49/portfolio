const glyphs = {
  finder: ['#0cc4ff', '#0a66f5', <>
    <path fill="url(#art-face)" d="M43 5h9a7 7 0 0 1 7 7v40a7 7 0 0 1-7 7H40c-4 0-6.500-3-7-8-.5-4.700-.6-9-.3-14h-6c-1.500 0-2-1-1.700-2.500C27 25 30 15.500 34 9c1.700-3 4-4 9-4Z" />
    <path d="M17.500 20v6M45 20v6M12.500 42.500c10 10.500 28 10.500 37 0" fill="none" stroke="#12233f" strokeWidth="2.600" strokeLinecap="round" />
  </>],
  launchpad: ['#fdfdfe', '#dcdce4', <>
    <rect x="11" y="12.500" width="42" height="10" rx="5" fill="#9b9aa2" />
    <path d="m18.800 18.800 2 2" stroke="#fff" strokeWidth="1.600" strokeLinecap="round" /><circle cx="17.300" cy="17.200" r="2.300" fill="none" stroke="#fff" strokeWidth="1.500" />
    {['#ff9a2e', '#f545a6', '#53d9ac', '#b48cff', '#3aa2ff', '#c6c6cd'].map((fill, i) => <rect key={fill} x={13.500 + (i % 3) * 13.700} y={30.500 + Math.floor(i / 3) * 13.200} width="9.600" height="9.600" rx="2.800" fill={fill} />)}
  </>],
  messages: ['#66f77c', '#0dbd2b', <path fill="url(#art-bubble)" d="M32 10.500c-13.200 0-24 8.600-24 19.400 0 6.700 4 12.600 10.200 16 .3 3-.9 5.500-3 7.600 4.500-.2 8.200-1.900 10.700-4.700 2 .4 4 .5 6.100.5 13.200 0 24-8.600 24-19.400S45.200 10.500 32 10.500Z" />],
  music: ['#404040', '#090909', <>
    <circle cx="32" cy="32" r="22" fill="#1fd45f" />
    <g fill="none" stroke="#0c0c0c" strokeLinecap="round"><path d="M18.800 24.700c8.700-2.600 19.300-1.700 27 2.700" strokeWidth="5" /><path d="M20.300 32.700c7.300-2.100 16-1.300 22.500 2.500" strokeWidth="4.200" /><path d="M21.700 40.200c6-1.600 12.700-1 18 2.100" strokeWidth="3.400" /></g>
  </>],
  casestudies: ['#ffb545', '#f0760c', <><rect x="11" y="14" width="42" height="28" rx="4" /><path d="M32 42v5M22 53l10-6 10 6" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" /><path d="m28 21 11 7-11 7Z" fill="#f0760c" /></>],
  playbook: ['#3d4354', '#15171f', <><path d="M14 38h9v13h-9z" fill="#4cc3ff" /><path d="M27.500 28h9v23h-9z" /><path d="M41 15h9v36h-9z" fill="#ff5a76" /></>],
  news: ['#ff5e6c', '#d0142f', <><rect x="12" y="14" width="40" height="37" rx="4" /><path d="M18 21h28" stroke="#d0142f" strokeWidth="5" /><path d="M36 31h10M36 37h10M18 44h28" stroke="#d0142f" strokeWidth="3" /><path d="M18 29h13v10H18z" fill="#d0142f" /></>],
  arcade: ['#a06bff', '#c22aa8', <><path d="M20 21h24c8 0 11 8 11 16 0 9-9 9-13 2l-2-3H24l-2 3c-4 7-13 7-13-2 0-8 3-16 11-16Z" /><path d="M21 25v8M17 29h8" stroke="#8a35c9" strokeWidth="3" strokeLinecap="round" /><circle cx="42" cy="26.500" r="2.300" fill="#c22aa8" /><circle cx="46" cy="31" r="2.300" fill="#c22aa8" /></>],
  activity: ['#2b3340', '#0d1117', <>{[2, 1, 3, 0, 1, 3, 2, 1, 0, 2, 1, 3, 3, 1, 2, 0].map((level, i) => <rect key={i} x={12 + (i % 4) * 10.500} y={12 + Math.floor(i / 4) * 10.500} width="8.500" height="8.500" rx="2" fill={['#303a47', '#0e6b3a', '#26a55a', '#5ef08a'][level]} />)}</>],
  store: ['#45c6ff', '#1a62ea', <path d="M18 24h28l4 27H14Zm6 0v-3a8 8 0 0 1 16 0v3" stroke="#fff" strokeWidth="3.500" fillOpacity=".001" strokeLinejoin="round" />],
  quickview: ['#ff9f43', '#e8590c', <><circle cx="32" cy="24" r="9" /><path d="M14 50c0-11 8-17 18-17s18 6 18 17Z" /></>],
  notes: ['#fdfcf9', '#e6e3d9', <>
    <path d="M0 0h64v17H0z" fill="url(#art-note)" />
    <path d="M3 19.700h58" stroke="#b9b5a8" strokeWidth="1.300" strokeDasharray=".1 2.600" strokeLinecap="round" />
    <path d="M0 32.500h64M0 48h64" stroke="#d3cfc3" strokeWidth="1" />
  </>],
  projects: ['#ffffff', '#f7f7f8', <g style={{ isolation: 'isolate' }}>
    {['#ff9b21', '#f7d708', '#b3d334', '#62bf6e', '#57b2e6', '#7f7dc8', '#bb8cc6', '#fb4b4b'].map((fill, i) => <rect key={fill} x="24.300" y="4" width="15.400" height="26.500" rx="7.700" fill={fill} opacity=".92" transform={`rotate(${i * 45} 32 32)`} style={{ mixBlendMode: 'multiply' }} />)}
  </g>],
  terminal: ['#050106', '#1e021c', <><text x="8" y="29.500" fontSize="21" fontWeight="600" fill="#35d435" style={{ fontFamily: 'var(--mono)' }}>$</text><path d="M24 12h4.600v21H24z" fill="#1f9a2a" /></>],
  resume: ['#b4d3ff', '#3a70ff', <>
    <path d="M16.500 30 11 47c0 11 42 11 42 0l-5.500-17Z" fill="#dcebff" opacity=".45" /><ellipse cx="32" cy="47" rx="21" ry="8.200" fill="#fff" opacity=".28" /><ellipse cx="32" cy="44" rx="9" ry="5" fill="#fff" opacity=".7" />
    <path d="M15 15v13.500c0 8.500 34 8.500 34 0V15Z" fill="url(#art-loupe)" /><path d="M15 22.500c1.500 6.500 32.500 6.500 34 0" fill="none" stroke="#5d6067" strokeWidth=".9" />
    <ellipse cx="32" cy="15" rx="17" ry="6.500" fill="#3a3c42" /><ellipse cx="32" cy="15.300" rx="12.500" ry="4.500" fill="#101217" /><ellipse cx="32" cy="16.300" rx="9.500" ry="2.900" fill="#48a7e8" />
  </>],
  contact: ['#74c6ff', '#0a5fe6', <><rect x="11" y="18.500" width="42" height="28.500" rx="3.500" /><path d="M12.500 20.500 32 37l19.500-16.500" fill="none" stroke="#1a70ea" strokeWidth="2.300" strokeLinejoin="round" /></>],
  settings: ['#b0b0b5', '#5d5d62', <g fill="none" stroke="#ececef">
    <circle cx="32" cy="32" r="24" strokeWidth="4" strokeDasharray="2.300 2.412" /><circle cx="32" cy="32" r="20" strokeWidth="4.600" /><circle cx="32" cy="32" r="14.500" stroke="#77777c" strokeWidth="1" />
    <path d="M32 32h18M32 32l-9 15.600M32 32l-9-15.600" strokeWidth="3.200" /><circle cx="32" cy="32" r="3.300" fill="#77777c" strokeWidth="2.200" />
  </g>],
  github: ['#3b414b', '#14171c', <path transform="translate(12 12) scale(2.500)" d="M8 0C3.580 0 0 3.580 0 8c0 3.540 2.290 6.530 5.470 7.590.4.070.55-.17.55-.38 0-.19-.01-.82-.01-1.490-2.010.37-2.530-.49-2.690-.94-.09-.23-.48-.94-.82-1.130-.28-.15-.68-.52-.01-.53.63-.01 1.080.58 1.230.82.72 1.210 1.870.87 2.330.66.07-.52.28-.87.51-1.070-1.780-.2-3.640-.89-3.640-3.950 0-.87.31-1.590.82-2.150-.08-.2-.36-1.020.08-2.120 0 0 .67-.21 2.200.82.64-.18 1.320-.27 2-.27s1.360.09 2 .27c1.530-1.040 2.200-.82 2.200-.82.44 1.100.16 1.920.08 2.120.51.56.82 1.270.82 2.150 0 3.070-1.870 3.750-3.650 3.950.29.25.54.73.54 1.480 0 1.070-.01 1.930-.01 2.200 0 .21.15.46.55.38A8.010 8.010 0 0 0 16 8c0-4.420-3.580-8-8-8Z" />],
  linkedin: ['#0a66c2', '#0a66c2', <><circle cx="19" cy="19" r="4.500" /><path d="M15 27h8v22h-8zM28 27h7.500v3.200c1.300-2.200 3.800-3.700 7-3.700 6 0 8.500 3.800 8.500 10V49h-8V38.500c0-3-1-4.900-3.500-4.900-2.600 0-3.700 2-3.700 4.900V49H28Z" /></>],
};

const Today = () => {
  const now = new Date();
  return (
    <>
      <path d="M0 0h64v21H0z" fill="#ee4a41" />
      <text x="32" y="15.500" textAnchor="middle" fontSize="12.500" fontWeight="700">{now.toLocaleDateString('en-GB', { month: 'short' }).toUpperCase()}</text>
      <text x="32" y="51" textAnchor="middle" fontSize="33" fontWeight="400" fill="#1c1e24">{now.getDate()}</text>
    </>
  );
};

// Colours shared by every copy of an icon. Rendered once, by App.
export function IconArt() {
  const fade = (id, ...stops) => (
    <linearGradient id={`art-${id}`} x1="0" y1="0" x2="0" y2="1">{stops.map((color, i) => <stop key={color} offset={i / (stops.length - 1)} stopColor={color} />)}</linearGradient>
  );
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        {fade('face', '#ffffff', '#e4f2ff', '#a9d3ff')}
        {fade('note', '#ffdd55', '#f6b300')}
        {fade('bubble', '#ffffff', '#cdeec9')}
        {fade('loupe', '#4b4e55', '#17181c')}
        {fade('can', '#eef0f3', '#d3d7dd', '#f3f4f6')}
      </defs>
    </svg>
  );
}

const Can = ({ empty }) => (
  <svg className="app-icon app-icon-bare" viewBox="0 0 64 64" aria-hidden="true">
    <path d="M7 9h50l-2 6H9Z" fill="#8b919c" />
    {!empty && (
      <g>
        <path d="m10 11 6-8 10 2 5 8Z" fill="#f7f8fa" /><path d="m14 11 5-6 6 7Z" fill="#c9cdd5" />
        <path d="m25 12 7-10 9 3 2 8Z" fill="#54b9ee" /><path d="m30 12 4-6 8 6Z" fill="#f05a7a" />
        <path d="m40 12 4-8 9 4 2 5Z" fill="#f7f8fa" /><path d="m22 13 4-6 7 6Z" fill="#ffd34d" /><path d="m45 12 5-5 4 6Z" fill="#59606e" />
      </g>
    )}
    <path d="M7.500 11.500h49L51 56.500c-.6 4-2.300 5-5.500 5h-27c-3.200 0-4.900-1-5.500-5Z" fill="url(#art-can)" opacity=".95" />
    <path d="m17 17 3 38M25.500 17l1.500 38M38.500 17 37 55M47 17l-3 38" stroke="#a9afba" strokeWidth="1.200" opacity=".55" />
    <path d="M7 11.500h50" stroke="#fff" strokeWidth="2.400" strokeLinecap="round" />
  </svg>
);

export default function AppIcon({ id, empty }) {
  if (id === 'bin') return <Can empty={empty} />;
  const [from, to, glyph] = id === 'calendar' ? ['#fff', '#f1f1f4', <Today />] : glyphs[id];
  return (
    <svg className="app-icon" viewBox="0 0 64 64" aria-hidden="true" style={{ background: `linear-gradient(${from}, ${to})` }}>
      <g fill="#fff">{glyph}</g>
    </svg>
  );
}

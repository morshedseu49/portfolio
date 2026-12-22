const glyphs = {
  finder: ['#eaf4ff', '#a9cdf5', <><rect x="12" y="11" width="40" height="42" rx="6" fill="#1f6fd6" /><path d="M12 32h40" stroke="#eaf4ff" strokeWidth="2.500" /><path d="M26 22h12M26 43h12" stroke="#fff" strokeWidth="4" strokeLinecap="round" /></>],
  launchpad: ['#5b6275', '#2b303d', <>{['#ff6b6b', '#ffc62e', '#4be07f', '#4cc3ff', '#c39bff', '#ff9f43', '#fff', '#5ef0d0', '#ff8fc7'].map((fill, i) => <rect key={fill} x={13 + (i % 3) * 14} y={13 + Math.floor(i / 3) * 14} width="10" height="10" rx="3" fill={fill} />)}</>],
  messages: ['#5ff07f', '#0fae45', <path d="M32 13c-12 0-21 7.500-21 17 0 5.500 3 10.300 7.800 13.400L17 52l10-5.300c1.600.2 3.300.3 5 .3 12 0 21-7.500 21-17s-9-17-21-17Z" />],
  music: ['#ff9362', '#8b45f5', <path d="M24 46.500V17l25-5v29.500a6.500 6.500 0 1 1-4.500-6.200V22l-16 3.200v21.300a6.500 6.500 0 1 1-4.500-6.200Z" />],
  casestudies: ['#ffb545', '#f0760c', <><rect x="11" y="14" width="42" height="28" rx="4" /><path d="M32 42v5M22 53l10-6 10 6" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" /><path d="m28 21 11 7-11 7Z" fill="#f0760c" /></>],
  playbook: ['#3d4354', '#15171f', <><path d="M14 38h9v13h-9z" fill="#4cc3ff" /><path d="M27.500 28h9v23h-9z" /><path d="M41 15h9v36h-9z" fill="#ff5a76" /></>],
  news: ['#ff5e6c', '#d0142f', <><rect x="12" y="14" width="40" height="37" rx="4" /><path d="M18 21h28" stroke="#d0142f" strokeWidth="5" /><path d="M36 31h10M36 37h10M18 44h28" stroke="#d0142f" strokeWidth="3" /><path d="M18 29h13v10H18z" fill="#d0142f" /></>],
  arcade: ['#a06bff', '#c22aa8', <><path d="M20 21h24c8 0 11 8 11 16 0 9-9 9-13 2l-2-3H24l-2 3c-4 7-13 7-13-2 0-8 3-16 11-16Z" /><path d="M21 25v8M17 29h8" stroke="#8a35c9" strokeWidth="3" strokeLinecap="round" /><circle cx="42" cy="26.500" r="2.300" fill="#c22aa8" /><circle cx="46" cy="31" r="2.300" fill="#c22aa8" /></>],
  activity: ['#2b3340', '#0d1117', <>{[2, 1, 3, 0, 1, 3, 2, 1, 0, 2, 1, 3, 3, 1, 2, 0].map((level, i) => <rect key={i} x={12 + (i % 4) * 10.500} y={12 + Math.floor(i / 4) * 10.500} width="8.500" height="8.500" rx="2" fill={['#303a47', '#0e6b3a', '#26a55a', '#5ef08a'][level]} />)}</>],
  store: ['#45c6ff', '#1a62ea', <path d="M18 24h28l4 27H14Zm6 0v-3a8 8 0 0 1 16 0v3" stroke="#fff" strokeWidth="3.500" fillOpacity=".001" strokeLinejoin="round" />],
  bin: ['#eef1f6', '#b9c1cf', <><path d="M17 22h30l-3 30H20Z" fill="#7d879b" /><path d="M14 17h36v5H14zM27 12h10v5H27z" fill="#5f687a" /><path d="M27 28v18M32 28v18M37 28v18" stroke="#eef1f6" strokeWidth="2.500" strokeLinecap="round" /></>],
  quickview: ['#ff9f43', '#e8590c', <><circle cx="32" cy="24" r="9" /><path d="M14 50c0-11 8-17 18-17s18 6 18 17Z" /></>],
  notes: ['#ffffff', '#ece9e1', <><path d="M0 0h64v17H0z" fill="#ffc62e" /><path d="M12 29h40M12 39h40M12 49h26" stroke="#b9b4a7" strokeWidth="3.500" strokeLinecap="round" /></>],
  projects: ['#4cc3ff', '#0a6fe8', <><path d="M11 20a4 4 0 0 1 4-4h11l5 6h18a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H15a4 4 0 0 1-4-4Z" /><path d="M11 29h42" stroke="#0a6fe8" strokeWidth="2.500" /></>],
  terminal: ['#3a3d46', '#121317', <path d="m14 21 11 10-11 10M31 43h18" fill="none" stroke="#5ef08a" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />],
  resume: ['#ff6b6b', '#c81e3a', <><path d="M18 11h19l10 10v32H18Z" /><path d="M25 29h15M25 36h15M25 43h9" stroke="#c81e3a" strokeWidth="3" strokeLinecap="round" /></>],
  contact: ['#4be07f', '#0a9d56', <><rect x="11" y="18" width="42" height="30" rx="5" /><path d="m14 22 18 14 18-14" fill="none" stroke="#0a9d56" strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" /></>],
  settings: ['#b4bac6', '#6b7280', <><path d="M12 21h40M12 32h40M12 43h40" stroke="#fff" strokeWidth="4" strokeLinecap="round" /><circle cx="40" cy="21" r="6" /><circle cx="22" cy="32" r="6" /><circle cx="44" cy="43" r="6" /></>],
  github: ['#3b414b', '#14171c', <path transform="translate(12 12) scale(2.500)" d="M8 0C3.580 0 0 3.580 0 8c0 3.540 2.290 6.530 5.470 7.590.4.070.55-.17.55-.38 0-.19-.01-.82-.01-1.490-2.010.37-2.530-.49-2.690-.94-.09-.23-.48-.94-.82-1.130-.28-.15-.68-.52-.01-.53.63-.01 1.080.58 1.230.82.72 1.210 1.870.87 2.330.66.07-.52.28-.87.51-1.070-1.780-.2-3.640-.89-3.640-3.950 0-.87.31-1.590.82-2.150-.08-.2-.36-1.020.08-2.120 0 0 .67-.21 2.200.82.64-.18 1.320-.27 2-.27s1.360.09 2 .27c1.530-1.040 2.200-.82 2.200-.82.44 1.100.16 1.920.08 2.120.51.56.82 1.270.82 2.150 0 3.070-1.870 3.750-3.650 3.950.29.25.54.73.54 1.480 0 1.070-.01 1.930-.01 2.200 0 .21.15.46.55.38A8.010 8.010 0 0 0 16 8c0-4.420-3.580-8-8-8Z" />],
  linkedin: ['#2a86d8', '#0a5cad', <><circle cx="19" cy="19" r="4.500" /><path d="M15 27h8v22h-8zM28 27h7.500v3.200c1.300-2.200 3.800-3.700 7-3.700 6 0 8.500 3.800 8.500 10V49h-8V38.500c0-3-1-4.900-3.500-4.900-2.600 0-3.700 2-3.700 4.900V49H28Z" /></>],
};

const Today = () => {
  const now = new Date();
  return (
    <>
      <path d="M0 0h64v20H0z" fill="#e0263c" />
      <text x="32" y="15" textAnchor="middle" fontSize="12" fontWeight="700">{now.toLocaleDateString('en-GB', { month: 'short' }).toUpperCase()}</text>
      <text x="32" y="51" textAnchor="middle" fontSize="32" fontWeight="600" fill="#1c1e24">{now.getDate()}</text>
    </>
  );
};

export default function AppIcon({ id }) {
  const [from, to, glyph] = id === 'calendar' ? ['#fff', '#f1f1f4', <Today />] : glyphs[id];
  return (
    <svg className="app-icon" viewBox="0 0 64 64" aria-hidden="true" style={{ background: `linear-gradient(${from}, ${to})` }}>
      <g fill="#fff">{glyph}</g>
    </svg>
  );
}

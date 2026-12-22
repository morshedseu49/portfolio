const glyphs = {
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

export default function AppIcon({ id }) {
  const [from, to, glyph] = glyphs[id];
  return (
    <svg className="app-icon" viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id={`icon-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor={from} /><stop offset="1" stopColor={to} />
        </linearGradient>
      </defs>
      <rect width="64" height="64" fill={`url(#icon-${id})`} />
      <g fill="#fff">{glyph}</g>
    </svg>
  );
}

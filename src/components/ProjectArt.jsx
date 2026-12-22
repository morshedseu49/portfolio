// Decorative scenes, one per live project. They illustrate the idea, not the real screens.

function Avmis() {
  return (
    <svg viewBox="0 0 480 260">
      <g transform="rotate(-9 240 150)">
        <rect x="112" y="52" width="250" height="158" rx="14" fill="#4a5cc0" />
      </g>
      <g transform="rotate(4 240 140)">
        <rect x="110" y="50" width="260" height="164" rx="14" fill="#fff" />
        <rect x="110" y="50" width="260" height="34" rx="14" fill="#e0314a" />
        <rect x="110" y="70" width="260" height="14" fill="#e0314a" />
        <rect x="128" y="102" width="76" height="92" rx="8" fill="#cfd8f7" />
        <circle cx="166" cy="136" r="17" fill="#1b2450" />
        <path d="M136 194c0-22 13-34 30-34s30 12 30 34Z" fill="#1b2450" />
        <g fill="#aeb9e2">
          <rect x="222" y="106" width="122" height="11" rx="5" />
          <rect x="222" y="128" width="92" height="11" rx="5" />
          <rect x="222" y="150" width="108" height="11" rx="5" />
        </g>
        <rect className="art-scan" x="122" y="100" width="88" height="4" rx="2" fill="#ffbe3d" />
      </g>
      <g className="art-pop">
        <circle cx="366" cy="194" r="34" fill="#ffbe3d" />
        <path d="m350 195 11 12 22-25" fill="none" stroke="#1b2450" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

function Stdms() {
  const people = [[70, 60], [54, 136], [78, 210]];
  return (
    <svg viewBox="0 0 480 260">
      {people.map(([x, y], i) => (
        <g key={y}>
          <path className="art-flow" style={{ animationDelay: `${i * -0.4}s` }} d={`M296 130C220 130 200 ${y} ${x + 34} ${y}`} fill="none" stroke="#1b2450" strokeWidth="4" strokeDasharray="3 13" strokeLinecap="round" />
          <circle cx={x} cy={y} r="28" fill="#1b2450" />
          <circle cx={x} cy={y - 7} r="9" fill="#ffbe3d" />
          <path d={`M${x - 16} ${y + 17}c0-12 7-17 16-17s16 5 16 17Z`} fill="#ffbe3d" />
        </g>
      ))}
      <rect x="286" y="18" width="132" height="226" rx="20" fill="#1b2450" />
      <rect x="296" y="32" width="112" height="198" rx="10" fill="#fff" />
      <circle cx="352" cy="84" r="30" fill="#e0314a" />
      <text x="352" y="94" textAnchor="middle" fill="#fff" fontSize="28" fontWeight="700">Tk</text>
      {[132, 162, 192].map((y) => (
        <g key={y}>
          <rect x="308" y={y} width="56" height="11" rx="5" fill="#c3cbe6" />
          <circle cx="390" cy={y + 5} r="8" fill="#1f8a66" />
        </g>
      ))}
    </svg>
  );
}

function Hsia() {
  const rows = ['DUBAI', 'LONDON', 'SINGAPORE', 'DOHA'];
  return (
    <svg viewBox="0 0 480 260">
      <rect x="54" y="22" width="372" height="216" rx="14" fill="#121838" />
      <text x="76" y="59" fill="#ffbe3d" fontSize="24" fontWeight="700">Departures</text>
      <path d="M396 40 376 47l-12-8-6 2 9 10-11 4-6-4-4 1 7 9 45-15c6-2 5-8-2-6Z" fill="#ffbe3d" />
      {rows.map((name, r) => (
        <g key={name}>
          {Array.from({ length: 9 }, (_, i) => (
            <g key={i}>
              <rect x={76 + i * 29} y={76 + r * 38} width="26" height="31" rx="3" fill="#29336b" />
              <text className="art-flap" style={{ animationDelay: `${r * 0.35 + i * 0.07}s` }} x={89 + i * 29} y={99 + r * 38} textAnchor="middle" fill="#fff" fontSize="21" fontWeight="600">{name[i]}</text>
              <path d={`M${76 + i * 29} ${91.5 + r * 38}h26`} stroke="#121838" strokeWidth="1.5" />
            </g>
          ))}
          <circle cx="384" cy={91 + r * 38} r="9" fill={r === 2 ? '#ffbe3d' : '#3ecf9a'} />
        </g>
      ))}
    </svg>
  );
}

function Dscsc() {
  return (
    <svg viewBox="0 0 480 260">
      <circle cx="240" cy="130" r="118" fill="#2b936e" />
      <circle cx="240" cy="130" r="84" fill="#63c39f" />
      <circle cx="240" cy="130" r="50" fill="#fff" />
      <path d="M225 124v-11a15 15 0 0 1 30 0v11" fill="none" stroke="#1b2450" strokeWidth="7" />
      <rect x="215" y="122" width="50" height="37" rx="7" fill="#1b2450" />
      <circle cx="240" cy="140" r="6" fill="#ffbe3d" />
      <g className="art-orbit">
        <circle cx="240" cy="12" r="15" fill="#ffbe3d" />
        <circle cx="342" cy="189" r="15" fill="#ffbe3d" />
        <circle cx="138" cy="189" r="15" fill="#ffbe3d" />
      </g>
      <g className="art-orbit art-orbit-back">
        <circle cx="156" cy="130" r="11" fill="#fff" />
        <circle cx="324" cy="130" r="11" fill="#fff" />
      </g>
    </svg>
  );
}

const scenes = { avmis: Avmis, stdms: Stdms, hsia: Hsia, dscsc: Dscsc };

export default function ProjectArt({ id }) {
  const Scene = scenes[id];
  return Scene ? <div className="art" aria-hidden="true"><Scene /></div> : null;
}

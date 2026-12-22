const paths = {
  wifi: <><path d="M3 9.500a13.500 13.500 0 0 1 18 0M6.300 13.200a8.600 8.600 0 0 1 11.400 0M9.500 16.800a4 4 0 0 1 5 0" /><circle cx="12" cy="20" r=".7" fill="currentColor" /></>,
  bluetooth: <path d="m7 7.500 10 9-5 4.500V3l5 4.500-10 9" />,
  general: <><circle cx="12" cy="12" r="3.200" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.600 5.600l2.200 2.200M16.200 16.200l2.200 2.200M5.600 18.400l2.200-2.200M16.200 7.800l2.200-2.200" /></>,
  appearance: <path d="m13.500 4.500 6 6-8.500 8.500a2.500 2.500 0 0 1-3.500 0L5 16.500A2.500 2.500 0 0 1 5 13ZM9 9l6 6" />,
  wallpaper: <><rect x="3.500" y="5" width="17" height="14" rx="2.500" /><circle cx="8.500" cy="9.800" r="1.300" /><path d="m4 17 5-4 3.500 3 3.500-4 4.500 4.500" /></>,
  dock: <><rect x="3.500" y="5" width="17" height="14" rx="2.500" /><path d="M7 15.500h10" /></>,
  menubar: <><rect x="3.500" y="5" width="17" height="14" rx="2.500" /><path d="M3.500 9.300h17" /></>,
  focus: <path fill="currentColor" d="M20 14.200A8.300 8.300 0 0 1 9.800 4 8.300 8.300 0 1 0 20 14.200Z" />,
  battery: <><rect x="2.500" y="7.500" width="16.500" height="9" rx="2.500" /><path d="M21.500 10.800v2.400M5.500 10.500v3M8.500 10.500v3" /></>,
  lock: <><rect x="5.500" y="11" width="13" height="9" rx="2" /><path d="M8.500 11V7.800a3.500 3.500 0 0 1 7 0V11" /></>,
  phone: <><rect x="7.500" y="3" width="9" height="18" rx="2.300" /><path d="M11 17.800h2" /></>,
  keyboard: <><rect x="2.500" y="6.500" width="19" height="11" rx="2.300" /><path d="M6 10h.1M9.500 10h.1M13 10h.1M16.500 10h.1M8 14h8" /></>,
  trackpad: <><rect x="3.500" y="5" width="17" height="14" rx="2.500" /><path d="M3.500 14.500h17M12 14.500V19" /></>,
  headphones: <path d="M4.500 15v-3a7.500 7.500 0 0 1 15 0v3M4.500 14h3v6h-1.500a1.500 1.500 0 0 1-1.500-1.500ZM19.500 14h-3v6H18a1.500 1.500 0 0 0 1.500-1.500Z" />,
  earbuds: <path d="M9.500 5.500a3 3 0 1 0-2 5.200V18h2ZM14.500 5.500a3 3 0 1 1 2 5.200V18h-2Z" />,
  more: <path d="M5.500 12h.1M12 12h.1M18.500 12h.1" strokeWidth="3.400" />,
};

export default function Glyph({ name }) {
  return <svg className="glyph" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

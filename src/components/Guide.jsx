import { useEffect, useRef, useState } from 'react';
import { external, recommendations } from '../data/links';
import { useSaved } from '../hooks/useSaved';

export default function Guide({ tour, setLayer, shortcuts }) {
  const [greeted, setGreeted] = useSaved('greeted', false);
  const [menu, setMenu] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    if (!menu) return undefined;
    const away = (e) => { if (e.key === 'Escape' || (e.type === 'pointerdown' && !ref.current.contains(e.target))) setMenu(false); };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', away);
    return () => {
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('keydown', away);
    };
  }, [menu]);
  const run = (action) => () => { setMenu(false); setGreeted(true); action(); };

  return (
    <aside className="guide" ref={ref} aria-label="Guide">
      {!greeted && !menu && (
        <div className="guide-card">
          <button type="button" className="sticky-close" aria-label="Dismiss" onClick={() => setGreeted(true)}>×</button>
          <p><strong>New here? 👋</strong></p>
          <p>Take a 30-second tour of this site.</p>
          <div className="button-row">
            <button type="button" className="button" onClick={run(() => tour.start('tour'))}>Start tour</button>
            <button type="button" className="button button-soft" onClick={run(() => tour.start('recruiter'))}>I'm a recruiter</button>
          </div>
        </div>
      )}
      {menu && (
        <ul className="menu-list">
          <li><button type="button" onClick={run(() => tour.start('tour'))}>Take the quick tour<kbd>30 sec</kbd></button></li>
          <li><button type="button" onClick={run(() => tour.start('recruiter'))}>Recruiter fast track<kbd>1 min</kbd></button></li>
          <li><a href={recommendations} {...external} onClick={run(() => {})}>Recommendations on LinkedIn ↗</a></li>
          <li role="separator" />
          <li><button type="button" onClick={run(() => setLayer('shortcuts'))}>Keyboard Shortcuts{shortcuts && <kbd>?</kbd>}</button></li>
        </ul>
      )}
      <button type="button" className="guide-button" aria-expanded={menu} onClick={() => setMenu(!menu)}>
        <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.900" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.500" /><path d="M9.500 9.500a2.600 2.600 0 1 1 3.700 2.400c-.8.4-1.200 1-1.200 1.900M12 17h.01" /></svg>
        Guide
      </button>
    </aside>
  );
}

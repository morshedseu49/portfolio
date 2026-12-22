import { useEffect, useRef, useState } from 'react';
import { external, linkedin } from '../data/links';
import { useSaved } from '../hooks/useSaved';

export default function Guide({ tour, setLayer }) {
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
          <li><button type="button" onClick={run(() => tour.start('tour'))}>Take the quick tour</button></li>
          <li><button type="button" onClick={run(() => tour.start('recruiter'))}>Recruiter fast track</button></li>
          <li><button type="button" onClick={run(() => setLayer('shortcuts'))}>Keyboard shortcuts</button></li>
          <li><a href={linkedin.href} {...external}>LinkedIn</a></li>
        </ul>
      )}
      <button type="button" className="guide-button" aria-expanded={menu} onClick={() => setMenu(!menu)}>Guide</button>
    </aside>
  );
}

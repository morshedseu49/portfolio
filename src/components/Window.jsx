import { useEffect, useRef } from 'react';
import { apps } from '../data/apps';

export default function Window({ win, active, dispatch, children }) {
  const ref = useRef(null);
  const drag = useRef(null);
  const { id } = win;
  const act = (type, extra) => dispatch({ type, id, ...extra });

  useEffect(() => {
    if (active && !ref.current.contains(document.activeElement)) ref.current.focus({ preventScroll: true });
  }, [active]);

  const startDrag = (e) => {
    if (e.button !== 0 || win.zoom || e.target.closest('button')) return;
    drag.current = { dx: e.clientX - win.x, dy: e.clientY - win.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const moveDrag = (e) => {
    if (drag.current) act('move', { x: e.clientX - drag.current.dx, y: e.clientY - drag.current.dy });
  };
  const endDrag = () => { drag.current = null; };

  const style = win.zoom
    ? { zIndex: win.z, left: 8, top: 36, width: 'calc(100vw - 16px)', height: 'calc(100dvh - 134px)' }
    : { zIndex: win.z, left: win.x, top: win.y, width: win.w, height: win.h };

  return (
    <section
      ref={ref}
      className={`window window-${id}${active ? ' active' : ''}`}
      style={style}
      hidden={win.min}
      tabIndex={-1}
      aria-label={apps[id].name}
      onPointerDownCapture={() => { if (!active) act('focus'); }}
      onKeyDown={(e) => { if (e.key === 'Escape') act('close'); }}
    >
      <header
        className="titlebar"
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDoubleClick={(e) => { if (!e.target.closest('button')) act('zoom'); }}
      >
        <div className="lights">
          <button type="button" className="light light-close" aria-label="Close" onClick={() => act('close')}>×</button>
          <button type="button" className="light light-min" aria-label="Minimise" onClick={() => act('minimise')}>−</button>
          <button type="button" className="light light-zoom" aria-label={win.zoom ? 'Restore size' : 'Zoom'} onClick={() => act('zoom')}>+</button>
        </div>
        <p className="window-title">{apps[id].title}</p>
      </header>
      <div className="window-body">{children}</div>
    </section>
  );
}

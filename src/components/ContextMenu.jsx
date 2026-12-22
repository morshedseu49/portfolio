import { useEffect, useRef } from 'react';

// items: [label, action, disabled] or null for a line.
export default function ContextMenu({ x, y, items, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const before = document.activeElement;
    ref.current.querySelector('button:enabled').focus({ preventScroll: true });
    const away = (e) => { if (!ref.current?.contains(e.target)) onClose(); };
    document.addEventListener('pointerdown', away);
    return () => {
      document.removeEventListener('pointerdown', away);
      if (document.activeElement === document.body) before?.focus?.({ preventScroll: true });
    };
  }, [onClose]);

  const onKeyDown = (e) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (e.key === 'Escape' || e.key === 'Tab') { e.preventDefault(); onClose(); }
    if (!step) return;
    e.preventDefault();
    const buttons = [...ref.current.querySelectorAll('button:enabled')];
    buttons[(buttons.indexOf(document.activeElement) + step + buttons.length) % buttons.length].focus();
  };

  const height = items.reduce((sum, item) => sum + (item ? 28 : 11), 12);
  return (
    <ul
      ref={ref}
      className="menu-list context-menu"
      role="menu"
      style={{ left: Math.min(x, window.innerWidth - 220), top: Math.min(y, window.innerHeight - height - 8) }}
      onKeyDown={onKeyDown}
      onContextMenu={(e) => e.preventDefault()}
    >
      {items.map((item, i) => (item
        ? <li key={item[0]} role="none"><button type="button" role="menuitem" disabled={item[2]} onClick={() => { onClose(); item[1](); }}>{item[0]}</button></li>
        : <li key={i} role="separator" />))}
    </ul>
  );
}

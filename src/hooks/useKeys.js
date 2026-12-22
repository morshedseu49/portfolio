import { useEffect, useRef } from 'react';

// Runs handlers[key] on key press. Ignored while typing, in a dialog, or with Ctrl, Cmd or Alt held.
// early handlers run first, so the front window can use a key before the global shortcuts see it.
export function useKeys(enabled, handlers, early = true) {
  const latest = useRef(handlers);
  useEffect(() => { latest.current = handlers; });
  useEffect(() => {
    if (!enabled) return undefined;
    const press = (e) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target.closest?.('input, textarea, select') || document.querySelector('dialog[open]')) return;
      const run = latest.current[e.key.length === 1 ? e.key.toLowerCase() : e.key];
      if (run && run(e) !== false) e.preventDefault();
    };
    window.addEventListener('keydown', press, early);
    return () => window.removeEventListener('keydown', press, early);
  }, [enabled, early]);
}

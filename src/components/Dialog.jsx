import { useEffect, useRef } from 'react';

// A modal layer. Escape closes it, and so does a click on the empty area around its content.
export default function Dialog({ label, className, onClose, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const element = ref.current;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className={className}
      aria-label={label}
      onClose={() => { if (ref.current && !ref.current.open) onClose(); }}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
    >
      {children}
    </dialog>
  );
}

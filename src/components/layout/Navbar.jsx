import { useState } from 'react';
import { navLinks } from '../../data/navigation';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header" onKeyDown={(e) => e.key === 'Escape' && close()}>
      <div className="wrap header-row">
        <a className="site-name" href="#home" onClick={close}>Golam Morshed</a>
        <button
          className="menu-button"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" className={open ? 'site-nav open' : 'site-nav'} aria-label="Main">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} onClick={close}>{link.label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}

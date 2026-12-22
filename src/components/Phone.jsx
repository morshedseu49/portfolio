import { Suspense, useEffect, useRef, useState } from 'react';
import AppIcon from './AppIcon';
import ThemeGlyph from './ThemeGlyph';
import Search from './Search';
import Tour from './Tour';
import Weather from './Weather';
import { allApps, apps } from '../data/apps';
import { appViews } from '../apps';
import { live, projects } from '../data/projects';
import { threads } from '../data/questions';
import { experiences } from '../data/experiences';
import { external, github, linkedin } from '../data/links';
import portrait from '../assets/images/morshed-cutout.webp';

const dock = ['notes', 'messages', 'projects', 'music'];
const grid = ['quickview', 'casestudies', 'contact', 'resume', 'calendar', 'arcade', 'playbook', 'settings'];
const second = allApps.filter((id) => ![...dock, ...grid, 'launchpad', 'bin'].includes(id));

export default function Phone({ appearance, system, desk, tour, layer, setLayer }) {
  const [current, setCurrent] = useState(null);
  const [page, setPage] = useState(0);
  const pages = useRef(null);

  // Opening an app adds a history entry, so the phone's back button returns to the home screen.
  const open = (id, value) => {
    if (id === 'launchpad') { if (current) window.history.back(); return; }
    const next = { id, target: value ? { value, key: Date.now() } : null };
    if (current) window.history.replaceState({ app: true }, '');
    else window.history.pushState({ app: true }, '');
    setCurrent(next);
    desk.visit(id);
  };

  useEffect(() => {
    const back = () => setCurrent(null);
    window.addEventListener('popstate', back);
    return () => window.removeEventListener('popstate', back);
  }, []);

  const search = layer === 'search' && <Search open={open} onClose={() => setLayer(null)} />;
  const shared = { open, appearance, system, desk, tour, isPhone: true, active: true };

  if (current) {
    const View = appViews[current.id];
    return (
      <main className="phone-app">
        <header className="phone-bar">
          <button type="button" onClick={() => window.history.back()}>‹ Home</button>
          <h1>{apps[current.id].name}</h1>
        </header>
        <div className="window-body" key={current.id}>
          <Suspense fallback={<p className="empty">Loading…</p>}><View {...shared} target={current.target} /></Suspense>
        </div>
        {search}
        {tour.guide && <Tour tour={tour} open={open} />}
      </main>
    );
  }

  const unread = threads.length - desk.read.length;
  const badge = (id) => id === 'messages' && unread > 0 && <span className="count">{unread}<span className="sr-only"> new</span></span>;
  const appButton = (id) => (
    <button type="button" className="phone-icon" key={id} onClick={() => open(id)}>
      <AppIcon id={id} /><span>{apps[id].name}</span>
    </button>
  );

  return (
    <main className="phone">
      <div className="phone-top">
        <button type="button" className="phone-profile" onClick={() => open('quickview')}>
          <span className="avatar"><img src={portrait} alt="" /></span>
          <span><strong>Md. Golam Morshed</strong><span>Full-Stack Software Engineer</span></span>
        </button>
        <button
          type="button"
          className="phone-theme"
          aria-label={`Switch to ${appearance.dark ? 'light' : 'dark'} mode`}
          onClick={() => appearance.setTheme(appearance.dark ? 'light' : 'dark')}
        >
          <ThemeGlyph dark={appearance.dark} />
        </button>
      </div>
      <div className="phone-pages" ref={pages} onScroll={(e) => setPage(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
        <div>
          <div className="widgets">
            <button type="button" className="widget" onClick={() => open('notes', 'role-0')}>
              <strong>Work</strong>
              {experiences.map((job) => (
                <span className="widget-row" key={job.role}><b>{job.role.replace(' Software Engineer', '')}</b>{job.date}</span>
              ))}
            </button>
            <button type="button" className="widget widget-yellow" onClick={() => open('projects')}>
              <strong>Start here 👋</strong>
              <span className="widget-number">{projects.length}</span>
              <span>projects, {live.length} public</span>
              <span className="widget-button">See all</span>
            </button>
          </div>
          <div className="phone-grid">{grid.map(appButton)}</div>
        </div>
        <div>
          <Weather clock24={system.prefs.clock24} />
          <div className="phone-grid">
            {second.map(appButton)}
            {[['github', github], ['linkedin', linkedin]].map(([id, link]) => (
              <a className="phone-icon" key={id} href={link.href} {...external}><AppIcon id={id} /><span>{link.title}</span></a>
            ))}
          </div>
        </div>
      </div>
      <div className="phone-dots">
        {[0, 1].map((i) => <button type="button" key={i} aria-label={`Page ${i + 1}`} aria-current={page === i || undefined} onClick={() => pages.current.scrollTo({ left: i * pages.current.clientWidth, behavior: 'smooth' })} />)}
      </div>
      <button type="button" className="phone-search" onClick={() => setLayer('search')}>Search</button>
      <nav className="phone-dock" aria-label="Favourite apps">
        {dock.map((id) => (
          <button type="button" key={id} aria-label={apps[id].name} onClick={() => open(id)}><AppIcon id={id} />{badge(id)}</button>
        ))}
      </nav>
      {search}
    </main>
  );
}

import { useEffect, useState } from 'react';
import AppIcon from './AppIcon';
import ThemeGlyph from './ThemeGlyph';
import Search from './Search';
import { apps } from '../data/apps';
import { appViews } from '../apps';
import { live, projects } from '../data/projects';
import { experiences } from '../data/experiences';
import { external, github, linkedin } from '../data/links';
import portrait from '../assets/images/morshed-cutout.webp';

const grid = ['notes', 'projects', 'terminal', 'resume', 'settings'];
const dock = ['quickview', 'projects', 'resume', 'contact'];

export default function Phone({ appearance, searching, setSearching }) {
  const [current, setCurrent] = useState(null);

  // Opening an app adds a history entry, so the phone's back button returns to the home screen.
  const open = (id, value) => {
    const next = { id, target: value ? { value, key: Date.now() } : null };
    if (current) window.history.replaceState({ app: true }, '');
    else window.history.pushState({ app: true }, '');
    setCurrent(next);
  };

  useEffect(() => {
    const back = () => setCurrent(null);
    window.addEventListener('popstate', back);
    return () => window.removeEventListener('popstate', back);
  }, []);

  const search = searching && <Search open={open} onClose={() => setSearching(false)} />;

  if (current) {
    const View = appViews[current.id];
    return (
      <main className="phone-app">
        <header className="phone-bar">
          <button type="button" onClick={() => window.history.back()}>‹ Home</button>
          <h1>{apps[current.id].name}</h1>
        </header>
        <div className="window-body" key={current.id}>
          <View target={current.target} open={open} appearance={appearance} />
        </div>
        {search}
      </main>
    );
  }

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
      <div className="phone-grid">
        {grid.map(appButton)}
        {[['github', github], ['linkedin', linkedin]].map(([id, link]) => (
          <a className="phone-icon" key={id} href={link.href} {...external}><AppIcon id={id} /><span>{link.title}</span></a>
        ))}
      </div>
      <button type="button" className="phone-search" onClick={() => setSearching(true)}>Search</button>
      <nav className="phone-dock" aria-label="Favourite apps">
        {dock.map((id) => (
          <button type="button" key={id} aria-label={apps[id].name} onClick={() => open(id)}><AppIcon id={id} /></button>
        ))}
      </nav>
      {search}
    </main>
  );
}

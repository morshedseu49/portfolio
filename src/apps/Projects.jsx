import { useEffect, useState } from 'react';
import ProjectArt from '../components/ProjectArt';
import { projects } from '../data/projects';
import { useKeys } from '../hooks/useKeys';
import { useSaved } from '../hooks/useSaved';
import { external } from '../data/links';

const filters = {
  'All projects': () => true,
  Public: (project) => project.link,
  Confidential: (project) => project.linkText === 'Confidential',
  Personal: (project) => project.linkText === 'Personal Project',
};

const none = [];

const Cover = ({ project }) => (
  <div className={`cover cover-${project.id || 'plain'}`}>
    {project.id ? <ProjectArt id={project.id} /> : <span>{project.sub}</span>}
  </div>
);

export default function Projects({ target, active, open }) {
  const [favourites, setFavourites] = useSaved('favourites', none);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('All projects');
  const [selected, setSelected] = useState(target?.value || null);
  useEffect(() => { if (target) setSelected(target.value); }, [target]);

  const project = projects.find((item) => item.title === selected);
  const tests = { ...filters, Favourites: (item) => favourites.includes(item.title) };
  const words = query.trim().toLowerCase();
  const shown = projects.filter(tests[filter]).filter((item) => `${item.title} ${item.sub} ${item.points.join(' ')}`.toLowerCase().includes(words));
  const at = shown.indexOf(project);
  const step = (by) => { if (project && shown[at + by]) setSelected(shown[at + by].title); };
  useKeys(active, { ArrowRight: () => step(1), ArrowLeft: () => step(-1) });
  const starred = project && favourites.includes(project.title);

  return (
    <div className="finder">
      <div className="finder-side" role="group" aria-label="Filter projects">
        {Object.entries(tests).map(([name, test]) => (
          <button type="button" key={name} aria-pressed={!project && name === filter} onClick={() => { setFilter(name); setSelected(null); }}>
            {name}<span>{projects.filter(test).length}</span>
          </button>
        ))}
      </div>
      {project ? (
        <article className="finder-main prose" key={project.title}>
          <div className="project-bar">
            <button type="button" className="back" onClick={() => setSelected(null)}>‹ {filter}</button>
            <button type="button" className="pill" aria-pressed={starred} onClick={() => setFavourites(starred ? favourites.filter((title) => title !== project.title) : [...favourites, project.title])}>{starred ? '★ Favourite' : '☆ Favourite'}</button>
            <button type="button" className="pill" aria-label="Previous project" disabled={at < 1} onClick={() => step(-1)}>‹</button>
            <button type="button" className="pill" aria-label="Next project" disabled={at === shown.length - 1} onClick={() => step(1)}>›</button>
          </div>
          <Cover project={project} />
          <h2 className="page-title">{project.title}</h2>
          <p className="muted">{project.sub}</p>
          <ul>{project.points.map((point) => <li key={point}>{point}</li>)}</ul>
          {project.link
            ? <p className="button-row"><a className="button" href={project.link} {...external}>Visit {project.linkText}</a><button type="button" className="button button-soft" onClick={() => open('casestudies', project.id)}>Open case study</button></p>
            : <p className="muted">{project.linkText === 'Confidential' ? 'This project is confidential, so there is no public link.' : project.linkText}</p>}
        </article>
      ) : (
        <div className="finder-main" key="grid">
          <input className="search" type="search" aria-label="Search projects" placeholder="Search projects" value={query} onChange={(e) => setQuery(e.target.value)} />
          <ul className="finder-grid">
          {shown.map((item) => (
            <li key={item.title}>
              <button type="button" onClick={() => setSelected(item.title)}>
                <Cover project={item} /><strong>{item.title}</strong><span>{item.sub}</span>
              </button>
            </li>
          ))}
          </ul>
          {shown.length === 0 && <p className="empty">{words ? `No projects match “${query}”.` : 'No favourites yet. Open a project and select Favourite.'}</p>}
        </div>
      )}
    </div>
  );
}

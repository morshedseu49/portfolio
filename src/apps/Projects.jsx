import { useEffect, useState } from 'react';
import ProjectArt from '../components/ProjectArt';
import { projects } from '../data/projects';
import { external } from '../data/links';

const filters = {
  'All projects': () => true,
  Public: (project) => project.link,
  Confidential: (project) => project.linkText === 'Confidential',
  Personal: (project) => project.linkText === 'Personal Project',
};

const Cover = ({ project }) => (
  <div className={`cover cover-${project.id || 'plain'}`}>
    {project.id ? <ProjectArt id={project.id} /> : <span>{project.sub}</span>}
  </div>
);

export default function Projects({ target }) {
  const [filter, setFilter] = useState('All projects');
  const [selected, setSelected] = useState(target?.value || null);
  useEffect(() => { if (target) setSelected(target.value); }, [target]);

  const project = projects.find((item) => item.title === selected);
  const shown = projects.filter(filters[filter]);

  return (
    <div className="finder">
      <div className="finder-side" role="group" aria-label="Filter projects">
        {Object.entries(filters).map(([name, test]) => (
          <button type="button" key={name} aria-pressed={!project && name === filter} onClick={() => { setFilter(name); setSelected(null); }}>
            {name}<span>{projects.filter(test).length}</span>
          </button>
        ))}
      </div>
      {project ? (
        <article className="finder-main prose" key={project.title}>
          <button type="button" className="back" onClick={() => setSelected(null)}>‹ {filter}</button>
          <Cover project={project} />
          <h2 className="page-title">{project.title}</h2>
          <p className="muted">{project.sub}</p>
          <ul>{project.points.map((point) => <li key={point}>{point}</li>)}</ul>
          {project.link
            ? <a className="button" href={project.link} {...external}>Visit {project.linkText}</a>
            : <p className="muted">{project.linkText === 'Confidential' ? 'This project is confidential, so there is no public link.' : project.linkText}</p>}
        </article>
      ) : (
        <ul className="finder-main finder-grid" key="grid">
          {shown.map((item) => (
            <li key={item.title}>
              <button type="button" onClick={() => setSelected(item.title)}>
                <Cover project={item} /><strong>{item.title}</strong><span>{item.sub}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

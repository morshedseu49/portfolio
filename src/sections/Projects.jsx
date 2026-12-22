import ProjectArt from '../components/ProjectArt';
import { projects } from '../data/projects';

const live = projects.filter((p) => p.link);
const other = projects.filter((p) => !p.link);

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <h2>Projects</h2>
        <p className="lede">Enterprise and government-scale solutions built for real users.</p>

        <div className="projects">
          {live.map((p) => (
            <article className={`project project-${p.id}`} key={p.id}>
              <ProjectArt id={p.id} />
              <div className="project-text">
                <h3>{p.title}</h3>
                <p className="project-sub">{p.sub}</p>
                <ul className="points">
                  {p.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
                <a className="project-link" href={p.link} target="_blank" rel="noopener noreferrer">
                  Visit {p.linkText}
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="small-projects">
          {other.map((p) => (
            <article key={p.title}>
              <h3>{p.title}</h3>
              <p className="meta">{p.sub}, {p.linkText.toLowerCase()}</p>
              {p.points.map((point) => <p key={point}>{point}</p>)}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

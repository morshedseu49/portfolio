import { useState } from 'react';
import portrait from '../assets/images/morshed-cutout.webp';
import { heroDescription } from '../data/content';
import { experiences } from '../data/experiences';
import { live, projects } from '../data/projects';
import { email, external, github, linkedin, resumeUrl } from '../data/links';

const facts = [
  ['3+ years', 'professional experience'],
  [projects.length, 'projects'],
  [live.length, 'public websites'],
  [experiences.length, 'roles at Swapnoloke'],
];

export default function QuickView({ open }) {
  const [copied, setCopied] = useState('Copy email');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email.value);
      setCopied('Copied');
    } catch {
      setCopied(email.value);
    }
  };

  return (
    <div className="page quick">
      <div className="quick-head">
        <span className="avatar"><img src={portrait} alt="Portrait of Md. Golam Morshed" /></span>
        <div>
          <h2 className="page-title">Md. Golam Morshed</h2>
          <p>Full-Stack Software Engineer</p>
          <p className="muted">Dhaka, Bangladesh. Available for new opportunities.</p>
        </div>
      </div>
      <div className="button-row">
        <a className="button" href={resumeUrl} download>Download resume</a>
        <button type="button" className="button button-soft" onClick={() => open('contact')}>Email me</button>
        <button type="button" className="button button-soft" onClick={copy} aria-live="polite">{copied}</button>
        <a className="button button-soft" href={linkedin.href} {...external}>LinkedIn</a>
        <a className="button button-soft" href={github.href} {...external}>GitHub</a>
      </div>
      <p>{heroDescription}</p>
      <dl className="facts">
        {facts.map(([value, label]) => <div key={label}><dd>{value}</dd><dt>{label}</dt></div>)}
      </dl>
      <h3>Public projects</h3>
      <ul className="rows">
        {live.map((project) => (
          <li key={project.title}>
            <button type="button" onClick={() => open('projects', project.title)}><strong>{project.title}</strong><span>{project.sub}</span></button>
          </li>
        ))}
      </ul>
      <h3>Experience</h3>
      <ul className="rows">
        {experiences.map((job, i) => (
          <li key={job.role}>
            <button type="button" onClick={() => open('notes', `role-${i}`)}><strong>{job.role}</strong><span>{job.date}</span></button>
          </li>
        ))}
      </ul>
    </div>
  );
}

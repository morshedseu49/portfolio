import { useState } from 'react';
import portrait from '../assets/images/morshed-cutout.webp';
import { heroDescription } from '../data/content';
import { experiences } from '../data/experiences';
import { live, projects } from '../data/projects';
import { email, external, github, linkedin, phone, resumeUrl } from '../data/links';

const facts = [
  ['3+ years', 'professional experience'],
  [projects.length, 'projects'],
  [live.length, 'public websites'],
  [experiences.length, 'roles at Swapnoloke'],
];

const reasons = [
  ['Systems people rely on', 'Platforms for government, an airport, the military and a bank.'],
  ['Owns the whole feature', 'From planning to production, including pull request reviews.'],
  ['Lifts the team', 'Mentors junior developers on Laravel, design patterns and clean code.'],
];
const track = ['In short', 'Public work', 'Career', 'Resume and contact'];

export default function QuickView({ open, tour }) {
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
      <div className="track">
        <p><strong>Shortlisting? Take the fast track</strong><button type="button" className="pill" onClick={() => tour.start('recruiter')}>Guide me</button><span className="muted">{tour.seen.length} of 4 seen</span></p>
        <ol>{track.map((name, i) => <li key={name}><button type="button" onClick={() => tour.start('recruiter', i)}><span>{tour.seen.includes(i) ? '✓' : i + 1}</span>{name}</button></li>)}</ol>
      </div>
      <section id="track-1">
        <p>{heroDescription}</p>
        <dl className="facts">
          {facts.map(([value, label]) => <div key={label}><dd>{value}</dd><dt>{label}</dt></div>)}
        </dl>
        <h3>Why shortlist me</h3>
        <ul className="reasons">{reasons.map(([title, text]) => <li key={title}><strong>{title}</strong>{text}</li>)}</ul>
      </section>
      <section id="track-2">
        <h3>Public projects</h3>
        <ul className="rows">
          {live.map((project) => (
            <li key={project.title}>
              <button type="button" onClick={() => open('casestudies', project.id)}><strong>{project.title}</strong><span>{project.sub}</span></button>
            </li>
          ))}
        </ul>
      </section>
      <section id="track-3">
        <h3>Experience</h3>
        <ul className="rows">
          {experiences.map((job, i) => (
            <li key={job.role}>
              <button type="button" onClick={() => open('notes', `role-${i}`)}><strong>{job.role}</strong><span>{job.date}</span></button>
            </li>
          ))}
        </ul>
      </section>
      <section id="track-4">
        <h3>Resume and contact</h3>
        <div className="button-row">
          <a className="button" href={resumeUrl} download>Download resume</a>
          <button type="button" className="button button-soft" onClick={() => open('calendar')}>Book a call</button>
          <a className="button button-soft" href={phone.href}>{phone.value}</a>
        </div>
      </section>
    </div>
  );
}

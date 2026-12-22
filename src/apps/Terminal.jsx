import { useEffect, useRef, useState } from 'react';
import { education, heroDescription } from '../data/content';
import { experiences } from '../data/experiences';
import { projects } from '../data/projects';
import { contactInfo } from '../data/contact';
import { skillCategories } from '../data/skills';
import { allApps, apps } from '../data/apps';
import { external, github, linkedin } from '../data/links';

const help = [
  'about              who I am',
  'skills             what I work with',
  'projects           what I have built',
  'experience         where I have worked',
  'contact            how to reach me',
  'education          where I studied',
  'resume             open my resume',
  'github, linkedin   open my profiles',
  'open <app>         start an app, for example: open arcade',
  'ls                 list the apps',
  'whoami, date, echo the classics',
  'theme <mode>       auto, light or dark',
  'clear              clear the screen',
].join('\n');

const answers = {
  help,
  whoami: 'A curious visitor. I am Md. Golam Morshed, Full-Stack Software Engineer.',
  ls: allApps.join('  '),
  education: `${education.degree}\n  ${education.university}, ${education.period}`,
  about: heroDescription.replace(/\s+/g, ' '),
  skills: skillCategories.map((row) => `${row.title}: ${row.skills.join(', ')}`).join('\n'),
  projects: projects.map((p) => `${p.title}\n  ${p.link || p.linkText}`).join('\n'),
  experience: experiences.map((job) => `${job.date}\n  ${job.role}, ${job.company}`).join('\n'),
  contact: contactInfo.map((item) => `${item.title}: ${item.value}`).join('\n'),
};

export default function Terminal({ open, appearance }) {
  const [lines, setLines] = useState([{ text: 'Welcome. Type help to see what you can do.' }]);
  const [value, setValue] = useState('');
  const history = useRef([]);
  const position = useRef(0);
  const input = useRef(null);
  const end = useRef(null);

  useEffect(() => { input.current.focus({ preventScroll: true }); }, []);
  useEffect(() => { end.current.scrollIntoView({ block: 'nearest' }); }, [lines]);

  const run = (raw) => {
    const [command, argument] = raw.toLowerCase().split(/\s+/);
    if (Object.hasOwn(answers, command)) return answers[command];
    if (command === 'date') return new Date().toString();
    if (command === 'echo') return raw.slice(5);
    if (command === 'resume') { open('resume'); return 'Opening Resume'; }
    if (command === 'github' || command === 'linkedin') {
      window.open({ github, linkedin }[command].href, external.target, 'noopener,noreferrer');
      return `Opening ${command}`;
    }
    if (command === 'open') {
      const wanted = raw.slice(5).trim().toLowerCase();
      const id = allApps.find((key) => key === wanted || apps[key].name.toLowerCase() === wanted);
      if (!id) return `open: choose one of ${allApps.join(', ')}`;
      open(id);
      return `Opening ${apps[id].name}`;
    }
    if (command === 'theme') {
      if (!['auto', 'light', 'dark'].includes(argument)) return 'theme: choose auto, light or dark';
      appearance.setTheme(argument);
      return `Theme set to ${argument}`;
    }
    return `${command}: command not found. Type help for the list.`;
  };

  const submit = (e) => {
    e.preventDefault();
    const raw = value.trim();
    setValue('');
    if (!raw) return;
    history.current.push(raw);
    position.current = history.current.length;
    if (raw.toLowerCase() === 'clear') { setLines([]); return; }
    const text = run(raw);
    setLines((old) => [...old, { command: raw }, { text }]);
  };

  const recall = (e) => {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    e.preventDefault();
    const next = position.current + (e.key === 'ArrowUp' ? -1 : 1);
    position.current = Math.min(Math.max(next, 0), history.current.length);
    setValue(history.current[position.current] || '');
  };

  return (
    <div className="terminal" onClick={() => { if (!window.getSelection().toString()) input.current.focus(); }}>
      <div role="log">
        {lines.map((line, i) => (line.command
          ? <p key={i}><span className="prompt">morshed@portfolio ~ %</span> {line.command}</p>
          : <pre key={i}>{line.text}</pre>))}
      </div>
      <form onSubmit={submit}>
        <label className="prompt" htmlFor="terminal-input">morshed@portfolio ~ %</label>
        <input id="terminal-input" ref={input} value={value} onChange={(e) => setValue(e.target.value)} onKeyDown={recall} autoComplete="off" autoCapitalize="off" spellCheck="false" />
      </form>
      <div ref={end} />
    </div>
  );
}

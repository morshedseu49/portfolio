import { aboutDescription, certifications, education, heroDescription, publication } from './content';
import { experiences } from './experiences';
import { skillCategories, specializations } from './skills';
import { external, github } from './links';

const Points = ({ items }) => <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>;
const AppLink = ({ onClick, children }) => <button type="button" className="link" onClick={onClick}>{children}</button>;
const skills = [...skillCategories, { title: 'Specializations', skills: specializations }];

export const notes = [
  {
    id: 'hello',
    group: 'Pinned',
    emoji: '👋',
    title: "Hi, I'm Golam Morshed",
    preview: 'Full-Stack Software Engineer in Dhaka',
    body: ({ open }) => (
      <>
        <p>{heroDescription}</p>
        <p>{aboutDescription}</p>
        <p><strong>I'm based in Dhaka, Bangladesh, and available for new opportunities.</strong></p>
        <h3>Explore this computer</h3>
        <ul>
          <li><AppLink onClick={() => open('quickview')}>Quick View</AppLink>: a short summary for recruiters</li>
          <li><AppLink onClick={() => open('projects')}>Projects</AppLink>: the systems I have built</li>
          <li><AppLink onClick={() => open('resume')}>Resume</AppLink>: read it or download the PDF</li>
          <li><AppLink onClick={() => open('terminal')}>Terminal</AppLink>: type <code>help</code> to look around</li>
          <li><AppLink onClick={() => open('casestudies')}>Case Studies</AppLink>: public projects as short slideshows</li>
          <li><AppLink onClick={() => open('messages')}>Messages</AppLink>: ask me something</li>
          <li><AppLink onClick={() => open('contact')}>Mail</AppLink>: write to me</li>
          <li><AppLink onClick={() => open('arcade')}>Arcade</AppLink>: four quick games</li>
        </ul>
      </>
    ),
  },
  {
    id: 'skills',
    group: 'Pinned',
    emoji: '🧰',
    title: 'Skills',
    preview: 'PHP, Laravel, JavaScript, MySQL',
    keywords: skills.flatMap((row) => row.skills).join(' '),
    body: () => skills.map((row) => (
      <section key={row.title}>
        <h3>{row.title}</h3>
        <ul className="chips">{row.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
      </section>
    )),
  },
  ...experiences.map((job, i) => ({
    id: `role-${i}`,
    group: 'Experience',
    emoji: ['💼', '🛠️', '🌱'][i] || '💼',
    title: job.role,
    preview: job.date,
    keywords: `${job.company} ${job.points.join(' ')}`,
    body: () => (
      <>
        <p className="muted">{job.company}<br />{job.date}</p>
        <Points items={job.points} />
      </>
    ),
  })),
  {
    id: 'education',
    group: 'Learning',
    emoji: '🎓',
    title: 'Education',
    preview: education.university,
    body: () => (
      <>
        <p><strong>{education.degree}</strong></p>
        <p className="muted">{education.university}<br />{education.period}</p>
      </>
    ),
  },
  {
    id: 'certifications',
    group: 'Learning',
    emoji: '📜',
    title: 'Certifications',
    preview: certifications.map((item) => item.title).join(', '),
    body: () => certifications.map((item) => <p key={item.title}><strong>{item.title}</strong><br /><span className="muted">{item.org}</span></p>),
  },
  {
    id: 'publication',
    group: 'Learning',
    emoji: '📄',
    title: 'Publication',
    preview: publication.title,
    body: () => (
      <>
        <p><a href={publication.link} {...external}>{publication.title}</a></p>
        <p className="muted">{publication.journal}<br />{publication.date}</p>
      </>
    ),
  },
  {
    id: 'site',
    group: 'More',
    emoji: '💻',
    title: 'About this website',
    preview: 'A small desktop built with React',
    body: ({ open }) => (
      <>
        <p>This portfolio works like a small computer. Drag the windows, resize them, or change the look in <AppLink onClick={() => open('settings')}>Settings</AppLink>.</p>
        <p>It is built with React and Vite. More of my code is on <a href={github.href} {...external}>GitHub</a>.</p>
      </>
    ),
  },
];

import { certifications, education, publication } from './content';
import { experiences } from './experiences';
import { live } from './projects';

export const decks = live.map((project) => ({
  id: project.id,
  title: project.title,
  sub: project.sub,
  slides: [
    { kicker: `Case study: ${project.sub}`, title: project.title, art: project.id },
    ...project.points.map((point, i) => ({ kicker: project.points.length > 1 ? `What I did, ${i + 1} of ${project.points.length}` : 'What I did', text: point })),
    { kicker: 'See it live', title: project.linkText, link: project.link },
  ],
}));

export const chapters = [
  { name: 'Cover', kicker: 'How I build software', title: 'My Playbook', text: 'Seven habits from my work on government, airport, military and banking systems.' },
  { name: 'Own the feature', title: 'Own the whole feature', text: 'I take a feature from planning to production, so one person always knows why it exists and whether it works.' },
  { name: 'Design the API', title: 'Give mobile and web one source', text: 'For AVMIS I designed REST APIs that keep the mobile app and the central system in step.' },
  { name: 'Control access', title: 'Decide who can see what', text: 'Laravel Guards separate administrators from field members, and role-based access protects personnel data on the DSCSC portal.' },
  { name: 'Keep data fast', title: 'Keep the database fast', text: 'Efficient Eloquent queries come first. Automatic image compression keeps large uploads from slowing storage and pages.' },
  { name: 'Queue slow work', title: 'Move slow work out of the way', text: 'Large Excel imports and SMS delivery run in Laravel queues, so nobody waits for them on screen.' },
  { name: 'Leave a trail', title: 'Leave a trail', text: 'STDMS pays people, so its fund distribution comes with dynamic reports and full audit trails.' },
  { name: 'Review and teach', title: 'Review and teach', text: 'I review pull requests and help junior developers with Laravel best practices, design patterns and clean code.' },
  { name: 'Takeaway', kicker: 'Takeaway', title: 'Clear ownership, safe access, fast data', text: 'That is what I bring to a team.', go: ['Write me an email', 'contact'] },
];

const [now, junior, apprentice] = experiences;
export const news = [
  { topic: 'Career', emoji: '💼', date: 'Jan 2026', title: `Started as ${now.role}`, text: now.points[0], go: ['notes', 'role-0'] },
  { topic: 'Career', emoji: '🛠️', date: 'Mar 2024', title: `Became ${junior.role}`, text: junior.points[0], go: ['notes', 'role-1'] },
  { topic: 'Career', emoji: '🌱', date: 'Jun 2023', title: `Joined Swapnoloke as ${apprentice.role}`, text: apprentice.points[0], go: ['notes', 'role-2'] },
  { topic: 'Research', emoji: '📄', date: publication.date, title: 'Published a machine learning paper', text: `${publication.title}. ${publication.journal}.`, go: ['notes', 'publication'] },
  { topic: 'Learning', emoji: '🎓', date: 'Dec 2022', title: `Finished a degree at ${education.university}`, text: education.degree, go: ['notes', 'education'] },
  ...certifications.map((item) => ({ topic: 'Learning', emoji: '📜', date: '2022', title: item.title, text: item.org, go: ['notes', 'certifications'] })),
];

export const tours = {
  tour: [
    { app: 'notes', find: '.window-notes', title: 'Start with Notes', text: 'This is my “about me”. Pick a note on the left to read about my skills and each role.' },
    { app: 'projects', find: '.window-projects', title: 'See what I built', text: 'Open a project to read what I did. Public ones link to the live website.' },
    { app: 'messages', find: '.window-messages', title: 'Ask me something', text: 'Tap a question for a quick answer, or type your own.' },
    { find: '.dock', title: 'Everything else is here', text: 'Open any app from the dock. Launchpad shows them all, including four games.' },
  ],
  recruiter: [
    { app: 'quickview', find: '#track-1', title: '1. The short version', text: 'Experience, projects and three reasons to shortlist me.' },
    { app: 'quickview', find: '#track-2', title: '2. Public work', text: 'Four live websites. Each opens as a short case study.' },
    { app: 'quickview', find: '#track-3', title: '3. Career so far', text: 'Three roles at the same company since June 2023.' },
    { app: 'quickview', find: '#track-4', title: '4. Resume and contact', text: 'Download the resume, copy my email or suggest a time for a call.' },
  ],
};

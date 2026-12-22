import { heroDescription, education, publication } from './content';
import { experiences } from './experiences';
import { live, projects } from './projects';
import { skillCategories } from './skills';
import { email, phone } from './links';

const list = (title) => skillCategories.find((row) => row.title === title).skills.join(', ');
const now = experiences[0];

// words: what a typed question may contain. go: [button label, app, target].
const questions = {
  what: { ask: 'What do you do?', words: 'who about yourself job work introduce', answer: heroDescription.replace(/\s+/g, ' ') },
  available: { ask: 'Are you available?', words: 'hire hiring open opportunity opportunities looking available join', answer: 'Yes, I am available for new opportunities. Tell me about the role and I will reply by email.', go: ['Write an email', 'contact'] },
  where: { ask: 'Where are you based?', words: 'location live city country dhaka bangladesh remote timezone', answer: 'I am based in Dhaka, Bangladesh. The Calendar app shows my local time next to yours.', go: ['Open Calendar', 'calendar'] },
  contact: { ask: 'How can I contact you?', words: 'email phone call reach number message talk', answer: `Email me at ${email.value} or call ${phone.value}.`, go: ['Write an email', 'contact'] },
  role: { ask: 'What is your current role?', words: 'current company position swapnoloke title', answer: `${now.role} at ${now.company}, since January 2026. I own features from planning to production, review pull requests and support junior developers.`, go: ['Read about it', 'notes', 'role-0'] },
  years: { ask: 'How much experience do you have?', words: 'experience years long career senior', answer: 'More than 3 years. I joined Swapnoloke in June 2023 as an apprentice and have moved up twice since.', go: ['See the resume', 'resume'] },
  mentor: { ask: 'Do you work well in a team?', words: 'team mentor lead junior review collaborate git', answer: 'I manage Git workflows, review pull requests, and mentor junior developers on Laravel best practices, design patterns and clean code.' },
  projects: { ask: 'How many projects have you built?', words: 'many projects built portfolio show best', answer: `${projects.length} are listed here, and ${live.length} of them are public websites you can visit.`, go: ['See all projects', 'projects'] },
  government: { ask: 'What have you built for government?', words: 'government ansar vdp avmis stdms public sector military dscsc', answer: 'AVMIS and STDMS for Ansar & VDP cover member records, NID verification, deployment and payroll. I also built the DSCSC portal for military personnel.', go: ['Open AVMIS', 'casestudies', 'avmis'] },
  airport: { ask: 'Tell me about the airport portal', words: 'airport hsia flight traffic crm', answer: 'The HSIA portal shows live flight schedules and passenger services on a high-traffic site. I also built a CRM that routes inquiries for airport administration.', go: ['Open HSIA', 'casestudies', 'hsia'] },
  stack: { ask: 'What is your main stack?', words: 'stack language languages framework laravel php javascript technology tech node', answer: `Languages: ${list('Languages')}. Frameworks: ${list('Frameworks & Libraries')}.`, go: ['See all skills', 'notes', 'skills'] },
  data: { ask: 'How do you keep databases fast?', words: 'database mysql performance slow speed eloquent query sql optimise optimize', answer: 'I write efficient Eloquent queries, use Laravel Collections, and move heavy work such as large Excel imports and SMS delivery into queues.' },
  security: { ask: 'How do you handle security?', words: 'security secure auth login access rbac permission', answer: 'I built a multi-auth system with Laravel Guards that separates administrators from field members, and role-based access control for the DSCSC portal.' },
  tools: { ask: 'Which tools do you use?', words: 'tools docker postman trello slack editor', answer: `${list('Tools & Platforms')}.` },
  degree: { ask: 'What did you study?', words: 'study education degree university school graduate', answer: `${education.degree} at ${education.university}, ${education.period}.`, go: ['Open Education', 'notes', 'education'] },
  paper: { ask: 'Have you published research?', words: 'publish published research paper machine learning journal', answer: `Yes: “${publication.title}”, ${publication.journal}, ${publication.date}.`, go: ['Open Publication', 'notes', 'publication'] },
};

export const threads = [
  { id: 'me', name: 'Golam Morshed', color: '#0a63d8', hello: 'Hi, I\'m Golam 👋 Tap a question or type your own. These replies are automatic. For anything personal, send me an email.', ids: ['what', 'role', 'years', 'projects', 'where', 'contact'] },
  { id: 'hiring', name: 'Recruiters & Hiring', color: '#7a35c9', hello: 'Here are quick answers to common hiring questions.', ids: ['available', 'years', 'mentor', 'where', 'contact'] },
  { id: 'systems', name: 'Systems I Built', color: '#0b7a45', hello: 'Ask me about the government, airport and military systems I worked on.', ids: ['projects', 'government', 'airport', 'security'] },
  { id: 'stack', name: 'Stack & Tools', color: '#b34a00', hello: 'Laravel, databases, tools: what would you like to know?', ids: ['stack', 'data', 'security', 'tools'] },
  { id: 'learning', name: 'Study & Research', color: '#c4203a', hello: 'Ask me about my degree or my published paper.', ids: ['degree', 'paper'] },
].map((thread) => ({ ...thread, questions: thread.ids.map((id) => questions[id]) }));

const common = new Set(['what', 'which', 'have', 'your', 'you', 'the', 'how', 'and', 'are', 'did', 'does', 'for', 'with', 'about', 'tell', 'can', 'has', 'was', 'use', 'any', 'this', 'that', 'much', 'many']);

export function answerTo(text) {
  const words = (text.toLowerCase().match(/[a-z]{3,}/g) || []).filter((word) => !common.has(word));
  const score = (question) => {
    const known = `${question.ask} ${question.words}`.toLowerCase().match(/[a-z]+/g);
    return words.filter((word) => known.includes(word)).length;
  };
  const best = Object.values(questions).map((question) => [score(question), question]).sort((a, b) => b[0] - a[0])[0];
  if (best[0]) return best[1];
  return { answer: 'I don\'t have a ready answer for that one. Send me an email and I will reply myself.', go: ['Write an email', 'contact', { subject: 'A question from your portfolio', body: text }] };
}

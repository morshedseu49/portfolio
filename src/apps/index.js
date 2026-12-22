import { lazy } from 'react';
import QuickView from './QuickView';
import Notes from './Notes';
import Projects from './Projects';
import Terminal from './Terminal';
import Resume from './Resume';
import Contact from './Contact';
import Settings from './Settings';
import Finder from './Finder';
import Messages from './Messages';
import Music from './Music';
import Calendar from './Calendar';
import News from './News';
import Store from './Store';
import Bin from './Bin';
import Info from './Info';
import CaseStudies from './CaseStudies';
import Playbook from './Playbook';
import { About, Privacy } from './About';

export const appViews = {
  quickview: QuickView,
  notes: Notes,
  projects: Projects,
  terminal: Terminal,
  resume: Resume,
  contact: Contact,
  settings: Settings,
  finder: Finder,
  messages: Messages,
  music: Music,
  calendar: Calendar,
  news: News,
  store: Store,
  bin: Bin,
  info: Info,
  casestudies: CaseStudies,
  playbook: Playbook,
  about: About,
  privacy: Privacy,
  arcade: lazy(() => import('./Arcade')),
  activity: lazy(() => import('./Activity')),
};

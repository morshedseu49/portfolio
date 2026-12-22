// width and height are the size a window opens at on desktop.
// type groups the app in the App Store. Apps marked hidden are opened from menus only.
export const apps = {
  finder: { name: 'Finder', title: 'Finder', width: 800, height: 500, type: 'Tools', blurb: 'Browse my projects, roles and documents as files.' },
  launchpad: { name: 'Launchpad', type: 'Tools', blurb: 'See every app at once.' },
  notes: { name: 'Notes', title: 'Notes', width: 820, height: 540, type: 'Stories', blurb: 'About me, my skills and each role I have held.' },
  messages: { name: 'Messages', title: 'Messages', width: 780, height: 540, type: 'Tools', blurb: 'Ask me something and get a quick answer.' },
  contact: { name: 'Mail', title: 'New message', width: 620, height: 500, type: 'Tools', blurb: 'Write me an email.' },
  projects: { name: 'Projects', title: 'Projects', width: 860, height: 580, type: 'Stories', blurb: 'Government, airport, military and banking systems.' },
  music: { name: 'Music', title: 'Music', width: 640, height: 480, type: 'Tools', blurb: 'Three short tunes made with code.' },
  calendar: { name: 'Calendar', title: 'Calendar', width: 860, height: 600, type: 'Tools', blurb: 'Your time, my time, and a way to book a call.' },
  resume: { name: 'Resume', title: 'Golam_Morshed_Resume.pdf', width: 760, height: 640, type: 'Stories', blurb: 'Read or download the PDF.' },
  terminal: { name: 'Terminal', title: 'morshed@portfolio: ~', width: 680, height: 430, type: 'Tools', blurb: 'For the curious. Type help to start.' },
  settings: { name: 'Settings', title: 'Settings', width: 880, height: 600, type: 'Tools', blurb: 'Change the theme, wallpaper, dock and more.' },
  quickview: { name: 'Quick View', title: 'For recruiters', width: 760, height: 640, type: 'Stories', blurb: 'A 30-second summary for recruiters.' },
  casestudies: { name: 'Case Studies', title: 'Case Studies', width: 900, height: 580, type: 'Stories', blurb: 'My public projects as short slideshows.' },
  playbook: { name: 'Playbook', title: 'Playbook', width: 860, height: 560, type: 'Stories', blurb: 'How I build software, in seven chapters.' },
  news: { name: 'News', title: 'News', width: 760, height: 560, type: 'Stories', blurb: 'Milestones from my career, newest first.' },
  arcade: { name: 'Arcade', title: 'Arcade', width: 780, height: 610, type: 'Games', blurb: 'Four quick games. Best scores stay in your browser.' },
  activity: { name: 'Activity', title: 'GitHub activity', width: 680, height: 560, type: 'Tools', blurb: 'My public GitHub work, live.' },
  store: { name: 'App Store', title: 'App Store', width: 860, height: 600, type: 'Tools', blurb: 'Everything on this computer, with a short description.' },
  bin: { name: 'Bin', title: 'Bin', width: 560, height: 380, type: 'Tools', blurb: 'Where old files go.' },
  about: { name: 'About', title: 'About this site', width: 400, height: 420, hidden: true },
  privacy: { name: 'Privacy', title: 'Privacy', width: 560, height: 480, hidden: true },
  info: { name: 'Info', title: 'Get Info', width: 340, height: 360, hidden: true },
};

export const allApps = Object.keys(apps).filter((id) => !apps[id].hidden);
export const dockApps = ['finder', 'launchpad', 'notes', 'messages', 'contact', 'projects', 'music', 'calendar', 'resume', 'terminal', 'settings'];

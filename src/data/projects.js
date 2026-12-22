export const projects = [
  {
    id: 'avmis',
    title: 'Ansar & VDP Management and Information System (AVMIS)',
    sub: 'Government Platform',
    points: [
      'Developed a centralized MIS with RESTful APIs for seamless mobile data synchronization.',
      'Engineered an automated onboarding system with NID verification and multi-tier admin approval workflows.',
      'Implemented dynamic reporting and profile management to automate verification and assignment tracking in large-scale databases.',
    ],
    link: 'https://avmis.ansarvdp.gov.bd',
    linkText: 'avmis.ansarvdp.gov.bd',
  },
  {
    id: 'stdms',
    title: 'Short-Term Deployment Management System (STDMS)',
    sub: 'Paramilitary Force Platform',
    points: [
      'Engineered an automated deployment and payroll generation system for paramilitary forces, integrating real-time MFS account validation.',
      'Implemented secure MFS-based disbursement engines and dynamic reporting modules for fund distribution with comprehensive audit trails.',
    ],
    link: 'https://stdms.ansarvdp.gov.bd',
    linkText: 'stdms.ansarvdp.gov.bd',
  },
  {
    id: 'hsia',
    title: 'HSIA Web Portal',
    sub: 'High-Traffic Airport Portal',
    points: [
      'Built a high-traffic airport portal integrating live flight schedules and passenger service modules to enhance user experience.',
    ],
    link: 'https://hsia.gov.bd',
    linkText: 'hsia.gov.bd',
  },
  {
    title: 'CRM System for HSIA',
    sub: 'Communication CRM',
    points: [
      'Developed a communication-focused CRM allowing multi-user messaging and automated inquiry routing for airport administration.',
    ],
    link: null,
    linkText: 'Confidential',
  },
  {
    id: 'dscsc',
    title: 'DSCSC Portal',
    sub: 'Military Education Platform',
    points: [
      'Designed a secure, multi-user membership system with role-based access control (RBAC) and profile management for military personnel.',
    ],
    link: 'https://dscsc.mil.bd',
    linkText: 'dscsc.mil.bd',
  },
  {
    title: 'Online Exam Management System',
    sub: 'City Bank',
    points: [
      'Developed a software solution using a custom REST API to automate the management and secure delivery of exam results for City Bank.',
    ],
    link: null,
    linkText: 'Confidential',
  },
  {
    title: 'MAC Finder Application',
    sub: 'Node.js Utility',
    points: [
      'Built a Node.js and Express-based utility to identify client MAC addresses, focusing on low-latency network communication.',
    ],
    link: null,
    linkText: 'Personal Project',
  },
];

// Every project is one of these.
export const kinds = {
  Public: (project) => project.link,
  Confidential: (project) => project.linkText === 'Confidential',
  Personal: (project) => project.linkText === 'Personal Project',
};

export const live = projects.filter(kinds.Public);

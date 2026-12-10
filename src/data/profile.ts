export const profile = {
  name: 'Kishore Sachin J G',
  upperName: 'KISHORE SACHIN J G',
  heroNameLine1: 'KISHORE',
  heroNameLine2: 'SACHIN J G',
  shortName: 'Kishore Sachin',
  monogram: 'KS',
  roles: [
    'AI Engineer',
    'Full-Stack Developer',
    'Software Developer',
  ],
  identity: 'AI Engineer | Full-Stack Developer | Software Developer',
  tagline: "Engineering Intelligence. Building What's Next.",
  heroIntro:
    'Computer Science and Artificial Intelligence undergraduate focused on building intelligent applications, scalable backend systems and next-generation AI-powered products.',
  summary:
    'Computer Science and Artificial Intelligence undergraduate with practical experience across Python backend engineering, applied machine learning, and full-stack application development. Focused on building reliable backend APIs, LLM-powered orchestration systems, and data-driven software by combining core computer science principles with modern AI tooling.',
  statement:
    'Software stands out when strong backend architecture, clean data modeling, and measurable AI systems reinforce one another.',
  education: {
    degree: 'B.Tech Computer Science and Engineering (Artificial Intelligence)',
    institution: 'Amrita Vishwa Vidyapeetham',
    school: 'Amrita School of AI',
    location: 'Coimbatore, India',
    period: '2023 – 2027',
    coursework: [
      'Data Structures & Algorithms',
      'Operating Systems',
      'Database Management Systems',
      'Computer Networks',
      'Machine Learning & Deep Learning',
      'Natural Language Processing',
    ],
  },
  contact: {
    email: 'sachin11jg@gmail.com',
    phone: '+91 8098897234',
    location: 'Coimbatore, India',
    githubUrl: 'https://github.com/Sachin12054',
    githubUsername: 'Sachin12054',
    linkedinUrl: 'https://www.linkedin.com/in/kishore-sachin-j-g/',
    linkedinHandle: 'kishore-sachin-j-g',
  },
  resume: {
    // Place the final PDF at public/resume/Kishore_Sachin_JG_Resume.pdf and set available to true.
    available: false,
    url: '/resume/Kishore_Sachin_JG_Resume.pdf',
    fileName: 'Kishore_Sachin_JG_Resume.pdf',
  },
} as const;

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'github-archive', label: 'GitHub' },
  { id: 'contact', label: 'Contact' },
] as const;

export type ProjectCategory =
  | 'all'
  | 'mobile'
  | 'fullstack'
  | 'extension'
  | 'backend';

export type ProjectFrameType = 'phone' | 'browser' | 'architecture';

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
  shortLabel: string;
  theme?: 'dark' | 'light';
}

export interface ProjectLink {
  label: string;
  href: string;
  type: 'live' | 'github' | 'playstore';
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  categoryLabel: string;
  category: Exclude<ProjectCategory, 'all'>;
  frameType: ProjectFrameType;
  statusNote?: string;
  summary: string;
  description: string;
  techStack: string[];
  highlights: string[];
  links: ProjectLink[];
  screenshots: ProjectScreenshot[];
}

export interface SkillCategory {
  id: string;
  label: string;
  focus: string;
  skills: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface AchievementItem {
  id: string;
  metric: string;
  title: string;
  organization: string;
  description: string;
  link?: {
    label: string;
    href: string;
  };
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  detail?: string;
}

export const PROFILE = {
  name: 'Ritik Raj',
  initials: 'RR',
  title: 'Software Developer',
  tagline: 'Building digital experiences. Solving real problems.',
  heroHeading: 'Building Digital Experiences That Matter.',
  heroIntro: "Hi, I'm Ritik Raj — Software Developer.",
  heroDescription:
    'I build modern applications, scalable backend systems and interactive digital experiences. I enjoy transforming ideas into products that solve real problems.',
  location: 'Delhi, India',
  email: 'dev.ritikraj.07@gmail.com',
  portrait: `${import.meta.env.BASE_URL}assets/aistudio/my_pic_1_dd0293ea.jpeg`,
  portraitAlt: 'Portrait of Ritik Raj, Software Developer',
  socials: {
    github: 'https://github.com/ritikraj07',
    linkedin: 'https://www.linkedin.com/in/ritik-raj07',
    youtube: 'https://youtube.com/@beer-with-bugs',
    leetcode: 'https://leetcode.com/u/ritikraj07/',
  },
  aboutParagraphs: [
    "I'm a final-year MCA student at the University of Delhi (2025–2027 Expected) with a Bachelor of Computer Applications from Purnea University (2021–2024). My focus is building practical full-stack web apps, React Native mobile products, real-time systems, and browser extensions that ship cleanly into real users' hands.",
    'From publishing an offline-first productivity app on Google Play to operating a live random-chat platform over Socket.IO and delivering freelance client products, I enjoy working across the entire stack—turning ambiguous requirements into structured APIs, responsive interfaces, and maintainable architecture.',
    'Outside product work, I practice data structures and algorithms regularly (457+ LeetCode problems solved across arrays, trees, graphs, recursion, and dynamic programming) and explore academic coursework in AI, machine learning, data mining, and recommender systems.',
  ],
  heroProofPoints: [
    {label: 'Education', value: 'MCA · University of Delhi'},
    {label: 'Shipped Mobile App', value: 'Published on Google Play'},
    {label: 'Problem Solving', value: '457+ LeetCode Solved'},
    {label: 'Focus', value: 'Full-Stack, Mobile & Real-Time'},
  ],
} as const;

export const NAV_LINKS = [
  {id: 'about', label: 'About'},
  {id: 'skills', label: 'Skills'},
  {id: 'projects', label: 'Projects'},
  {id: 'experience', label: 'Experience'},
  {id: 'achievements', label: 'Achievements'},
  {id: 'contact', label: 'Contact'},
] as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend & Mobile',
    focus: 'Responsive web interfaces and cross-platform mobile apps',
    skills: [
      'React.js',
      'React Native',
      'Expo',
      'Redux',
      'JavaScript',
      'TypeScript',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Material UI',
    ],
  },
  {
    id: 'backend',
    label: 'Backend & Real-Time',
    focus: 'RESTful services, socket lifecycles, and access control',
    skills: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'Socket.IO',
      'WebSockets',
      'Authentication',
      'RBAC',
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    focus: 'Document modeling and relational fundamentals',
    skills: ['MongoDB', 'PostgreSQL (Basic)'],
  },
  {
    id: 'languages',
    label: 'Languages',
    focus: 'Application engineering and algorithmic problem solving',
    skills: ['JavaScript', 'TypeScript', 'Java', 'C++', 'SQL'],
  },
  {
    id: 'tools',
    label: 'Tools & Extension APIs',
    focus: 'Testing, API docs, cloud tooling, and browser architecture',
    skills: [
      'Git',
      'GitHub',
      'Postman',
      'Swagger',
      'Jest',
      'React Testing Library',
      'Google Cloud',
      'Chrome Extension Manifest V3',
    ],
  },
  {
    id: 'core',
    label: 'Core CS Foundations',
    focus: 'Systems thinking and strong computer science fundamentals',
    skills: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
    ],
  },
];

export const PROJECT_FILTERS: {id: ProjectCategory; label: string}[] = [
  {id: 'all', label: 'All Projects'},
  {id: 'mobile', label: 'Mobile'},
  {id: 'fullstack', label: 'Full-Stack'},
  {id: 'extension', label: 'Extension'},
  {id: 'backend', label: 'Backend'},
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'dayly',
    index: '01',
    title: 'Dayly',
    categoryLabel: 'Mobile Application · Productivity',
    category: 'mobile',
    frameType: 'phone',
    statusNote: 'Published on Google Play',
    summary:
      'An offline-first task management app built to help users plan daily routines, maintain streaks, and track personal consistency.',
    description:
      'Developed and published on Google Play with React Native, JavaScript, and Expo. Combines recurring scheduling, instant filtering, voice-based AI task input, notification reminders, and a 15-week activity heatmap across light and dark modes.',
    techStack: ['React Native', 'JavaScript', 'Expo'],
    highlights: [
      'Create, edit, delete, and organize tasks across Today, Tomorrow, Upcoming, and Past views',
      'Recurring tasks with search and status filtering (All, Pending, Done)',
      'Voice-based AI task input for rapid hands-free capture',
      'Activity tracking, daily goal ring, streak milestones, and 15-week heatmap',
    ],
    links: [
      {
        label: 'Google Play',
        href: 'https://play.google.com/store/apps/details?id=com.ritik07.dayly',
        type: 'playstore',
      },
    ],
    screenshots: [
      {
        src: `${import.meta.env.BASE_URL}assets/aistudio/dayly3_57bd880b.jpeg`,
        alt: 'Dayly dark mode main task dashboard showing date selector and filters',
        caption: 'Daily task planner with date navigation, status tabs, search, and voice input',
        shortLabel: 'Planner',
        theme: 'dark',
      },
      {
        src: `${import.meta.env.BASE_URL}assets/aistudio/dayly4_5307f9a5.jpeg`,
        alt: 'Dayly light mode Activity and Progress screen with streak stats and 15-week heatmap',
        caption: 'Activity & Progress view featuring streak counters, goal ring, and 15-week heatmap',
        shortLabel: 'Analytics',
        theme: 'light',
      },
      {
        src: `${import.meta.env.BASE_URL}assets/aistudio/dayly2_64e463a6.jpeg`,
        alt: 'Dayly onboarding notification permission modal in dark theme',
        caption: 'Welcome onboarding flow introducing reminder notifications',
        shortLabel: 'Onboarding',
        theme: 'dark',
      },
      {
        src: `${import.meta.env.BASE_URL}assets/aistudio/dayly1_72563315.jpeg`,
        alt: 'Dayly published listing on Google Play Store by Ritik Raj',
        caption: 'Live Google Play Store listing — 15 MB, Productivity category, Rated 3+',
        shortLabel: 'Play Store',
        theme: 'dark',
      },
    ],
  },
  {
    id: 'omegly',
    index: '02',
    title: 'Omegly',
    categoryLabel: 'Full-Stack · Real-Time Communication',
    category: 'fullstack',
    frameType: 'browser',
    statusNote: 'Live at omegly.in',
    summary:
      'A real-time anonymous random chat platform that pairs users for instant text conversations without requiring account registration.',
    description:
      'Built end-to-end with React, Vite, Material UI, Node.js, Express.js, and Socket.IO. Handles user-to-socket mapping, preference-based matching (gender, country, and age range), private messaging, and graceful disconnect/skip lifecycle management.',
    techStack: ['React', 'Vite', 'Material UI', 'Node.js', 'Express.js', 'Socket.IO'],
    highlights: [
      'No sign-up required — instant pairing straight into real-time WebSocket chat',
      'Preference filters for gender, country, and age range (18–99+) with safety guidelines',
      'User-to-socket mapping and clean connection lifecycle for Next/Stop actions',
      'Dedicated Node.js and Express.js backend serving live socket sessions',
    ],
    links: [
      {
        label: 'Live Website',
        href: 'https://www.omegly.in/',
        type: 'live',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/ritikraj07/omegly',
        type: 'github',
      },
    ],
    screenshots: [
      {
        src: `${import.meta.env.BASE_URL}assets/aistudio/omegly1_ebf8ed4c.png`,
        alt: 'Omegly landing page featuring headline and live chat preview card',
        caption: 'Landing page explaining instant anonymous chat with live conversation preview',
        shortLabel: 'Landing',
        theme: 'dark',
      },
      {
        src: `${import.meta.env.BASE_URL}assets/aistudio/omgly4_c6475ef9.png`,
        alt: 'Omegly active real-time chat screen between Stranger and user',
        caption: 'Real-time Socket.IO messaging session with timestamps and quick Next/Stop controls',
        shortLabel: 'Live Chat',
        theme: 'dark',
      },
      {
        src: `${import.meta.env.BASE_URL}assets/aistudio/omgly3_a80d5c89.png`,
        alt: 'Omegly preferences modal showing gender, country, age slider, and safety checkboxes',
        caption: 'Matching preferences modal with gender, country, age range slider, and guidelines',
        shortLabel: 'Filters',
        theme: 'dark',
      },
      {
        src: `${import.meta.env.BASE_URL}assets/aistudio/omegly4_c8885d57.png`,
        alt: 'Omegly searching state with animated radar and elapsed search timer',
        caption: 'Live matchmaking search state connected to the Socket.IO server',
        shortLabel: 'Matching',
        theme: 'dark',
      },
      {
        src: `${import.meta.env.BASE_URL}assets/aistudio/omegly2_6fe68e69.png`,
        alt: 'Omegly lobby screen displaying active matching filters and Find a stranger action',
        caption: 'Pre-chat lobby summarizing active preferences before starting a session',
        shortLabel: 'Lobby',
        theme: 'dark',
      },
    ],
  },
  {
    id: 'video-downloader',
    index: '03',
    title: 'Media Downloader Extension',
    categoryLabel: 'Browser Extension · Manifest V3',
    category: 'extension',
    frameType: 'browser',
    summary:
      'A Chrome Manifest V3 extension designed to detect supported, non-DRM media streams on compatible websites with clean download controls.',
    description:
      'Engineered to explore modern browser extension architecture using JavaScript, Tailwind CSS, content scripts, background service workers, and Chrome Extension APIs. Only surfaces downloadable media where technically and legally permitted — it does not bypass DRM, paywalls, or platform restrictions.',
    techStack: ['JavaScript', 'Chrome Extension Manifest V3', 'Tailwind CSS', 'Chrome APIs'],
    highlights: [
      'Manifest V3 architecture coordinating content scripts and background service workers',
      'Detects supported non-DRM media resources and exposes format metadata in the popup',
      'Download, Copy Link, and Preview actions with dedicated Detected Media and Downloads tabs',
      'Explicitly scoped to technically and legally permitted resources — no DRM circumvention',
    ],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/ritikraj07/video-downloader-extension',
        type: 'github',
      },
    ],
    screenshots: [
      {
        src: `${import.meta.env.BASE_URL}assets/aistudio/video_downloader_1_4e25e6d0.png`,
        alt: 'Media Downloader Chrome extension popup active on a YouTube video page',
        caption: 'Extension popup operating inside Chrome, detecting a WEBM network resource',
        shortLabel: 'In Browser',
        theme: 'dark',
      },
      {
        src: `${import.meta.env.BASE_URL}assets/aistudio/video_downloader_2_7f5a6d6d.png`,
        alt: 'Close-up of Media Downloader popup UI with tabs and Download, Copy Link, Preview actions',
        caption: 'Close-up of the popup interface with Legal & DRM Protected Only scope notice',
        shortLabel: 'Popup UI',
        theme: 'dark',
      },
    ],
  },
  {
    id: 'pharmaprime',
    index: '04',
    title: 'PharmaPrime',
    categoryLabel: 'Full-Stack · Field Staff Management',
    category: 'fullstack',
    frameType: 'phone',
    summary:
      'An independently developed full-stack application for field staff attendance, leave requests, doctor and chemist visits, and order tracking.',
    description:
      'Built with React Native, TypeScript, Node.js, Express.js, and MongoDB. Implements authentication and role-based access control (RBAC) separating employee workflows from manager and administrator dashboards, alongside location-based attendance and analytics.',
    techStack: ['React Native', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB'],
    highlights: [
      'Location-based attendance marking and leave request workflows',
      'Doctor and chemist visit tracking alongside product and order management',
      'Authentication and RBAC separating Employee, Manager, and Admin permissions',
      'REST APIs and MongoDB data models backing the administrative dashboard',
    ],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/ritikraj07/PharmaPrime',
        type: 'github',
      },
    ],
    screenshots: [
      {
        src: `${import.meta.env.BASE_URL}assets/aistudio/pharmaprimeHomeScreen_77fa8bdc.jpeg`,
        alt: 'PharmaPrime Admin Panel drawer and dashboard showing employees, managers, and attendance',
        caption: 'Admin panel drawer providing Leave Applications, Manage Doctors, Products, and Analytics',
        shortLabel: 'Admin Panel',
        theme: 'light',
      },
      {
        src: `${import.meta.env.BASE_URL}assets/aistudio/pharmaPrime_3d4248c5.png`,
        alt: 'PharmaPrime mobile app splash screen with brand logo',
        caption: 'PharmaPrime mobile application branding and launch screen',
        shortLabel: 'Splash',
        theme: 'light',
      },
    ],
  },
  {
    id: 'linkpod-server',
    index: '05',
    title: 'LinkPod-Server',
    categoryLabel: 'Backend Development',
    category: 'backend',
    frameType: 'architecture',
    statusNote: 'Repository details pending README verification',
    summary:
      'Companion server-side repository paired with the public LinkPod-Client project on GitHub.',
    description:
      'Included as part of the LinkPod client-server codebase. Public repository documentation for LinkPod-Server is not indexed externally, so no endpoints or unverified implementation details are listed here—visit GitHub directly to inspect the source repository or reach out for a walkthrough.',
    techStack: ['Backend Repository', 'Client-Server Architecture'],
    highlights: [
      'Companion server counterpart to the public LinkPod-Client repository',
      'Structured separately from client presentation logic for maintainable deployment',
      'Exact endpoint documentation and runtime details intentionally omitted until verified',
    ],
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/ritikraj07/LinkPod-Server',
        type: 'github',
      },
      {
        label: 'LinkPod-Client',
        href: 'https://github.com/ritikraj07/LinkPod-Client',
        type: 'github',
      },
    ],
    screenshots: [],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'freelance',
    role: 'Freelance Full-Stack Developer',
    company: 'Independent Client Work',
    period: 'Jan 2024 – Present',
    summary:
      'Partnering with clients to design, build, and deploy custom web, mobile, and backend solutions end-to-end.',
    highlights: [
      'Developed web and mobile applications covering frontend interfaces, REST API integration, database management, and deployment.',
      'Built backend services for a LinkedIn Chrome extension, handling authentication tokens and APIs for posts and comments.',
      'Created an education video-subscription platform with third-party payment gateway integration for a YouTuber client.',
      'Delivered a React Native and Node.js employee management app supporting attendance, visit tracking, and order workflows.',
    ],
    technologies: ['React', 'React Native', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
  },
  {
    id: 'uvb-digital',
    role: 'Full-Stack Developer Intern',
    company: 'UVB Digital',
    period: 'Aug 2023 – Oct 2023',
    summary:
      'Contributed to a mobile music application prototype across frontend screens and backend service integration.',
    highlights: [
      'Worked on a music application prototype using React Native and Node.js.',
      'Contributed to mobile application development and backend API integration.',
    ],
    technologies: ['React Native', 'Node.js'],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'leetcode',
    metric: '457+',
    title: 'LeetCode Problems Solved',
    organization: 'Data Structures & Algorithms',
    description:
      'Consistent problem solving covering arrays, strings, trees, graphs, recursion, and dynamic programming.',
    link: {
      label: 'View LeetCode Profile',
      href: 'https://leetcode.com/u/ritikraj07/',
    },
  },
  {
    id: 'masai-cert',
    metric: 'Certified',
    title: 'Full Stack Web Development',
    organization: 'Masai School',
    description:
      'Completed intensive full-stack curriculum spanning modern frontend engineering, backend APIs, and database design.',
  },
  {
    id: 'masai-wins',
    metric: '3× Winner',
    title: 'Collaborative Project Wins',
    organization: 'Masai School',
    description:
      'Won three collaborative team engineering builds, shipping working full-stack products under project deadlines.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'University of Delhi',
    period: '2025 – 2027 (Expected)',
    detail:
      'Relevant coursework: Artificial Intelligence, Machine Learning, Data Mining, Recommender Systems.',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Purnea University',
    period: '2021 – 2024',
  },
];

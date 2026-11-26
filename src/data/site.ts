/**
 * Site-wide content for Muhammad Luthfi Arief.
 * Populated from GitHub repositories (my-context, skripsi-mcsa, datascout,
 * luthfi-habit, autonomous-sumo-robot) and CV.
 */

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  organizationUrl?: string;
  location: string;
  period: string;
  highlights: string[];
  stack?: string[];
}

export interface ExtraProject {
  title: string;
  category: string;
  year: string;
  summary: string;
  stack: string[];
  accent: string;
}

export const site = {
  name: 'Muhammad Luthfi Arief',
  shortName: 'Luthfi Arief',
  creditPrefix: 'Code by',
  creditName: 'Luthfi',
  creditHoverName: 'Luthfi Arief',
  metaTitle: 'Muhammad Luthfi Arief • Automation & Software Engineer',
  metaDescription:
    'Portfolio of Muhammad Luthfi Arief — Industrial Automation & Robotics engineering student in Bandung building full-stack software, TinyML, and connected hardware systems.',
  locale: 'en',

  location: {
    line1: 'Located in',
    line2: 'Bandung, ID',
    timezone: 'Asia/Jakarta',
    tzLabel: 'GMT+7',
  },

  hero: {
    roleLine1: 'Automation & Robotics',
    roleLine2: 'Software Engineer',
    marquee: 'Muhammad Luthfi Arief',
    greetings: ['Halo', 'Hello', 'Wilujeng', 'こんにちは', 'Bonjour', 'Luthfi Arief'],
  },

  cvHref: '/portfolio-v2/cv.pdf',
  cvFileName: 'Muhammad-Luthfi-Arief-CV.pdf',
  email: 'luthfiarief4@gmail.com',

  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/luthfiarief-code',
      handle: 'luthfiarief-code',
    },
    {
      label: 'Email',
      href: 'mailto:luthfiarief4@gmail.com',
      handle: 'luthfiarief4@gmail.com',
    },
    {
      label: 'Luthfi Habit',
      href: 'https://luthfiarief-code.github.io/luthfi-habit/',
      handle: 'Live PWA',
    },
  ] satisfies SocialLink[],

  nav: [
    { label: 'Work', href: '/portfolio-v2/#work' },
    { label: 'Experience', href: '/portfolio-v2/#experience' },
    { label: 'About', href: '/portfolio-v2/#about' },
    { label: 'Contact', href: '/portfolio-v2/#contact' },
  ] satisfies NavItem[],
};

export const intro = {
  statement:
    'Bridging physical systems and reliable software. Together we turn industrial signals, embedded hardware, and backend architecture into products that work.',
  supporting:
    'The combination of my roots in Industrial Automation & Robotics at UPI Bandung and hands-on full-stack software engineering positions me right where hardware meets the web.',
  ctaLabel: 'About me',
};

export const experience: ExperienceItem[] = [
  {
    role: 'Developer Intern',
    organization: 'KNS Group',
    location: 'Bandung, Indonesia',
    period: 'Jul — Oct 2026',
    highlights: [
      'Built DataScout, an internal multi-store product catalog & visual search tool powered by FastAPI, React, PostgreSQL, and Docker Compose.',
      'Architected a durable PostgreSQL job queue with lease renewal and row-level locking so long-running scrapes survive refreshes and worker restarts.',
      'Implemented automated CI testing against real PostgreSQL migrations and full-stack restart-recovery smoke tests.',
    ],
    stack: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Docker'],
  },
  {
    role: 'Undergraduate Researcher (Thesis)',
    organization: 'Universitas Pendidikan Indonesia',
    organizationUrl: 'https://www.upi.edu',
    location: 'Electrical Machines Lab · Bandung',
    period: 'Sep 2026 — Present',
    highlights: [
      'Designing an early anomaly detection system for three-phase induction motors using Motor Current Signature Analysis (MCSA) and TinyML on ESP32.',
      'Developed slip-normalized spectral features in Python and ported FFT + K-means inference to ESP32 using esp-dsp within tight RAM and latency budgets.',
    ],
    stack: ['Python', 'ESP32', 'C++', 'TinyML', 'FFT', 'MQTT'],
  },
  {
    role: 'Industrial Automation Intern',
    organization: 'PT Jackron Cipta Sakti',
    location: 'Indonesia',
    period: '2026',
    highlights: [
      'Gained hands-on industrial field exposure across control systems, sensor instrumentation, and electrical automation workflows.',
      'Documented system architecture, industrial operations, and technical internship reporting for academic assessment.',
    ],
    stack: ['PLC', 'Industrial Sensors', 'Automation'],
  },
];

export const about = {
  headline: 'From wiring panels to writing services.',
  paragraphs: [
    'I started out on the hardware side. Studying Industrial Automation & Robotics Education (PTOIR) at Universitas Pendidikan Indonesia meant my earliest builds were PLC ladder logic, industrial sensors, motor drivers, and an ESP32 sumo robot.',
    'Along the way, I fell in love with the software layer wrapped around physical systems—the firmware reading sensors, the backend storing state durably, and the clean interfaces people actually use. During my internship at KNS Group, I shipped DataScout end-to-end across React, FastAPI, PostgreSQL, and Docker.',
    'Right now I am finishing my undergraduate thesis on early motor fault detection with MCSA + TinyML on ESP32 while pushing deeper into backend engineering and modern web craft.',
  ],
  education: [
    {
      school: 'Universitas Pendidikan Indonesia (UPI)',
      degree: 'B.Ed. Industrial Automation & Robotics Engineering Education (PTOIR)',
      period: '2023 — Present (Sem. 7)',
      location: 'Bandung',
    },
    {
      school: 'SMAN 5 Cimahi',
      degree: 'High School Diploma',
      period: '2020 — 2023',
      location: 'Cimahi',
    },
  ],
  certifications: [
    'MySkill — IoT Learning Path: Introduction to IoT (Jun 2026)',
    'MySkill — Microcontroller & ESP32 Programming (Jun 2026)',
    'MySkill — IoT Actuator Systems (Jun 2026)',
  ],
  skills: [
    'Python',
    'TypeScript',
    'JavaScript',
    'FastAPI',
    'React',
    'Astro',
    'PostgreSQL',
    'Docker',
    'C++ / Arduino',
    'ESP32',
    'TinyML & FFT',
    'MQTT',
    'PLC Basics',
    'MATLAB',
    'Git & CI',
  ],
};

export const extraProjects: ExtraProject[] = [
  {
    title: 'NODEPARK',
    category: 'IoT · Smart Parking',
    year: '2025',
    summary: 'ESP32 + ultrasonic sensor prototype streaming live parking slot availability to a web dashboard.',
    stack: ['ESP32', 'Ultrasonic', 'IoT'],
    accent: '#27292E',
  },
  {
    title: 'SensoryConnect',
    category: 'PKM · AI Application',
    year: '2025–2026',
    summary: 'PKM-KC smart assistive application concept combining sensing workflows and AI guidance.',
    stack: ['PKM-KC', 'AI', 'Product Design'],
    accent: '#2B303A',
  },
  {
    title: 'Fuzzy Flow Analyzer',
    category: 'Control · MATLAB',
    year: '2025',
    summary: 'Fuzzy logic inference & membership function analysis for industrial water flow sensor data.',
    stack: ['MATLAB', 'Fuzzy Logic', 'Sensors'],
    accent: '#232629',
  },
  {
    title: 'Electronics VR Lab',
    category: 'EdTech · Concept',
    year: '2025',
    summary: 'Task-based interactive virtual reality learning flow designed for hands-on electronics practice.',
    stack: ['VR Concept', 'UX Flow', 'Electronics'],
    accent: '#2E2C2A',
  },
];

export const footer = {
  headingLine1: "Let's work",
  headingLine2: 'together',
  version: '2026 © Edition',
};

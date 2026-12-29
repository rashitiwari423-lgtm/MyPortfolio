export interface ProjectItem {
  id: string;
  title: string;
  category: 'web' | 'special';
  tagline: string;
  description: string;
  problem: string;
  built: string;
  wallNote: string;
  techStack: string[];
  features: string[];
  image: string;
  imageAlt: string;
  accentBg: string;
  tapeClass: string;
  tiltClass: string;
  githubUrl: string;
  liveUrl?: string;
  repoVerified?: boolean;
}

export interface SkillItem {
  name: string;
  category: string;
  note: string;
}

export interface SkillCategoryData {
  id: 'programming' | 'frontend' | 'backend' | 'databases' | 'tools';
  label: string;
  shortLabel: string;
  objectStyle: 'cards' | 'sticky' | 'books' | 'discs' | 'desk';
  color: string;
  terminalText: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  summary: string;
  tags: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  venue: string;
  kind: 'winner' | 'runner-up' | 'participant';
}

export interface LearningItem {
  id: string;
  title: string;
  spineLabel: string;
  spineColor: string;
  heightClass: string;
  focusNote: string;
  bookmarkLabel: string;
  topics: string[];
}

export const GITHUB_PROFILE = 'https://github.com/rashitiwari423-lgtm';
export const WHEELORA_REPO = 'https://github.com/rashitiwari423-lgtm/Wheelora';
export const LINKEDIN_PROFILE = 'https://www.linkedin.com/in/rashi-tiwari-bb4b86380/';
export const CONTACT_EMAIL = 'rashitiwari423@gmail.com';
// Drop your real resume PDF at /public/resume.pdf and this link works automatically.
export const RESUME_PATH = '/resume.pdf';

export const PROFILE = {
  name: 'Rashi Tiwari',
  firstName: 'Rashi',
  fullName: 'Rashi Tiwari',
  location: 'Lucknow, India',
  roleLine: 'CSE Student • Developer • Builder • Hackathon Winner',
  degree: 'B.Tech — Computer Science & Engineering',
  college: 'PW Institute of Innovation, Lucknow',
  educationPeriod: '2025–Present',
  heroIntro:
    'I love building creative things with code and turning ideas into interactive experiences.',
  heroNote: "Come, I'll show you around",
  aboutText:
    "Hi, I'm Rashi — a B.Tech Computer Science student who enjoys building websites, exploring technology, solving programming problems, and learning by creating.",
  achievementHeadline: 'Two-time hackathon winner',
  achievementNote:
    'Built working prototypes under tight deadlines, collaborated with teammates, and earned recognition across college and community hackathons.',
  email: CONTACT_EMAIL,
  github: GITHUB_PROFILE,
  linkedin: LINKEDIN_PROFILE,
  resume: RESUME_PATH,
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const ABOUT_NOTES = [
  { text: 'Curious', bg: '#fcf4d9', rotate: '-rotate-2' },
  { text: 'Builder', bg: '#fbe9ee', rotate: 'rotate-1' },
  { text: 'Problem Solver', bg: '#e8f3fb', rotate: '-rotate-1' },
  { text: 'Creative', bg: '#f0ecfb', rotate: 'rotate-2' },
  { text: 'Learner', bg: '#e8f4ea', rotate: '-rotate-1' },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'techdock',
    role: 'Web Development Intern',
    company: 'Techdock Labs',
    summary: 'Worked on responsive web development and built a News Aggregator project.',
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'leapx',
    role: 'Intern',
    company: 'LeapX',
    summary: 'Contributed as an intern while strengthening practical teamwork and problem-solving skills.',
    tags: ['Internship', 'Teamwork'],
  },
];

export const SKILL_CATEGORIES: SkillCategoryData[] = [
  {
    id: 'programming',
    label: 'Programming Languages',
    shortLabel: 'programming',
    objectStyle: 'cards',
    color: '#f0ecfb',
    terminalText: 'programming ✓',
    skills: [
      { name: 'Java', category: 'Programming', note: 'OOP & DSA practice' },
      { name: 'C', category: 'Programming', note: 'Core logic & fundamentals' },
      { name: 'Python', category: 'Programming', note: 'Scripting & ML basics' },
      { name: 'JavaScript', category: 'Programming', note: 'Interactive web apps' },
      { name: 'SQL', category: 'Programming', note: 'Relational queries' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    shortLabel: 'frontend',
    objectStyle: 'sticky',
    color: '#fbe9ee',
    terminalText: 'frontend ✓',
    skills: [
      { name: 'HTML', category: 'Frontend', note: 'Semantic structure' },
      { name: 'CSS', category: 'Frontend', note: 'Responsive layouts' },
      { name: 'Bootstrap', category: 'Frontend', note: 'Rapid UI grids' },
      { name: 'Tailwind CSS', category: 'Frontend', note: 'Utility-first styling' },
      { name: 'React.js', category: 'Frontend', note: 'Component-driven UI' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    shortLabel: 'backend',
    objectStyle: 'books',
    color: '#e8f3fb',
    terminalText: 'backend ✓',
    skills: [
      { name: 'Node.js', category: 'Backend', note: 'Server-side JavaScript' },
      { name: 'Next.js', category: 'Backend', note: 'Full-stack React framework' },
      { name: 'Spring Boot', category: 'Backend', note: 'Java web APIs' },
      { name: 'Hibernate', category: 'Backend', note: 'ORM for Java & SQL' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    shortLabel: 'databases',
    objectStyle: 'discs',
    color: '#e8f4ea',
    terminalText: 'databases ✓',
    skills: [
      { name: 'MySQL', category: 'Databases', note: 'Structured relational data' },
      { name: 'MongoDB', category: 'Databases', note: 'Document storage' },
      { name: 'Supabase', category: 'Databases', note: 'Cloud Postgres & auth' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    shortLabel: 'tools',
    objectStyle: 'desk',
    color: '#fcf4d9',
    terminalText: 'tools ✓',
    skills: [
      { name: 'Git', category: 'Tools', note: 'Version control' },
      { name: 'GitHub', category: 'Tools', note: 'Code hosting & collab' },
      { name: 'Excel', category: 'Tools', note: 'Spreadsheets & data' },
      { name: 'Google Sheets', category: 'Tools', note: 'Shared tracking' },
      { name: 'Tableau', category: 'Tools', note: 'Visual data insights' },
      { name: 'Canva', category: 'Tools', note: 'Presentations & visuals' },
      { name: 'Google Docs', category: 'Tools', note: 'Documentation & notes' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'zingo',
    title: 'Zingo',
    category: 'web',
    tagline: 'Food waste reduction platform connecting surplus meals with those who need them.',
    description:
      'A web platform focused on reducing food waste by making it easier to share and coordinate surplus food across communities.',
    problem: 'Edible surplus food often goes unused because there is no simple way to share it locally in time.',
    built: 'A React and Supabase web interface for sharing, browsing, and coordinating surplus food smoothly.',
    wallNote: 'community build',
    techStack: ['React.js', 'JavaScript', 'Supabase'],
    features: [
      'Clean browsing and sharing workflow for surplus food',
      'Supabase-backed data flow for real-time updates',
      'Responsive interface built with React and JavaScript',
    ],
    image: '/src/assets/images/project_zingo_1798581670497.jpg',
    imageAlt: 'Watercolor sketchbook illustration of a cozy community food-sharing basket with fresh bread, apples, vegetables, and a smiling glass jar',
    accentBg: '#e8f4ea',
    tapeClass: 'washi-tape-yellow',
    tiltClass: '-rotate-[0.9deg]',
    githubUrl: GITHUB_PROFILE,
    repoVerified: false,
  },
  {
    id: 'hum-kisan',
    title: 'Hum Kisan',
    category: 'web',
    tagline: 'Smart farming platform designed to assist farmers with helpful digital tools.',
    description:
      'A web application built around smart agriculture, combining an accessible React frontend with AI features and external APIs to support farming workflows.',
    problem: 'Farmers need clear, approachable digital tools rather than cluttered dashboards.',
    built: 'A React frontend connected with AI features and external APIs for everyday farming support.',
    wallNote: 'hackathon project',
    techStack: ['React.js', 'AI', 'APIs'],
    features: [
      'Accessible interface focused on clarity for everyday use',
      'Integrates external APIs and AI-assisted guidance',
      'Built to explore practical technology for agriculture',
    ],
    image: '/src/assets/images/project_humkisan_1798581671610.jpg',
    imageAlt: 'Watercolor sketchbook illustration of sunlit terraced green farm fields with sprouting seedlings, a watering can, and a smiling sun',
    accentBg: '#fcf4d9',
    tapeClass: 'washi-tape-blue',
    tiltClass: 'rotate-[0.8deg]',
    githubUrl: GITHUB_PROFILE,
    repoVerified: false,
  },
  {
    id: 'wheelora',
    title: 'Wheelora',
    category: 'web',
    tagline: 'A bike-selling web experience designed to let users explore motorcycles visually.',
    description:
      'A bike-selling website focused on presenting motorcycles through a clean, visual product-focused browsing interface.',
    problem: 'Browsing motorcycle listings often feels dense and visually inconsistent.',
    built: 'A product-focused bike-selling website crafted with HTML, CSS, and JavaScript.',
    wallNote: 'built with curiosity',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Visual product-first layout for browsing bikes smoothly',
      'Dedicated storefront flow with clean responsive styling',
      'Public repository available on GitHub',
    ],
    image: '/src/assets/images/project_wheelora_1798580793559.jpg',
    imageAlt: 'Watercolor sketchbook illustration of a mint city bicycle with flowers parked outside a sunlit cafe',
    accentBg: '#e8f4ea',
    tapeClass: 'washi-tape',
    tiltClass: '-rotate-[0.6deg]',
    githubUrl: WHEELORA_REPO,
    repoVerified: true,
  },
  {
    id: 'cybershield',
    title: 'CyberShield',
    category: 'special',
    tagline: 'Banking security platform built with a focus on safer digital experiences.',
    description:
      'A banking and security-focused web application built with Next.js and JavaScript exploring safer online interactions and security workflows.',
    problem: 'Users face growing risks online and need clear, security-first banking interfaces.',
    built: 'A Next.js and JavaScript banking security platform designed around safer workflows.',
    wallNote: 'late night build',
    techStack: ['Next.js', 'JavaScript'],
    features: [
      'Security-minded banking interface and workflow design',
      'Structured Next.js application architecture',
      'Clear status feedback to support safer digital habits',
    ],
    image: '/src/assets/images/project_cybershield_1798580794061.jpg',
    imageAlt: 'Watercolor sketchbook illustration of a pastel lavender shield protecting a cozy stone vault with brass padlock',
    accentBg: '#f0ecfb',
    tapeClass: 'washi-tape-lavender',
    tiltClass: 'rotate-[0.9deg]',
    githubUrl: GITHUB_PROFILE,
    repoVerified: false,
  },
  {
    id: 'wonderpuff',
    title: 'WonderPuff',
    category: 'special',
    tagline: 'Interactive educational adventure platform for Class 1–2 children.',
    description:
      'A playful learning space built for young learners in Class 1 and Class 2, turning early lessons into friendly interactive adventures.',
    problem: 'Young learners stay engaged longer when early practice feels playful instead of static.',
    built: 'An interactive storybook-styled web app built for Class 1–2 kids using React.',
    wallNote: 'creative build',
    techStack: ['HTML', 'CSS', 'JavaScript', 'React.js'],
    features: [
      'Child-friendly visual navigation designed for early readers',
      'Playful adventure screens that encourage practice',
      'Pastel storybook aesthetic with simple interactions',
    ],
    image: '/src/assets/images/project_wonderpuff_1798580793626.jpg',
    imageAlt: 'Watercolor sketchbook illustration of WonderPuff floating island adventure with friendly books and puff mascot',
    accentBg: '#fbe9ee',
    tapeClass: 'washi-tape',
    tiltClass: 'rotate-[0.5deg]',
    githubUrl: GITHUB_PROFILE,
    repoVerified: false,
  },
  {
    id: 'pulse-news',
    title: 'News Aggregator',
    category: 'web',
    tagline: 'Responsive news reader built during my Techdock Labs internship.',
    description:
      'A clean news aggregation web app created during my Web Development internship at Techdock Labs to gather stories into one readable layout.',
    problem: 'Reading headlines across scattered sources makes catching up distracting.',
    built: 'A responsive news aggregator using HTML, CSS, and JavaScript at Techdock Labs.',
    wallNote: 'internship build',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Responsive layout tailored for desktop and mobile reading',
      'Organized feed structure for scanning headlines quickly',
      'Built as part of the Techdock Labs internship',
    ],
    image: '/src/assets/images/project_pulsenews_1798580794352.jpg',
    imageAlt: 'Watercolor sketchbook illustration of folded morning newspapers, coffee mug, glasses, and paper airplanes',
    accentBg: '#e8f3fb',
    tapeClass: 'washi-tape-blue',
    tiltClass: '-rotate-[0.7deg]',
    githubUrl: GITHUB_PROFILE,
    repoVerified: false,
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'npgc-win',
    title: 'Hackathon Winner',
    venue: 'National PG College, Lucknow',
    kind: 'winner',
  },
  {
    id: 'innovative-x',
    title: 'Hackathon Winner / 1st Position',
    venue: 'Innovative X, National PG College, Lucknow',
    kind: 'winner',
  },
  {
    id: 'codermatrix',
    title: '1st Runner-Up',
    venue: 'CoderMatrix Genesis 2025',
    kind: 'runner-up',
  },
  {
    id: 'participants',
    title: 'Hackathon Participant',
    venue: 'SIH 2025, Delhi Hackathon & NERDS Hackathon',
    kind: 'participant',
  },
];

export const LEARNING_BOOKS: LearningItem[] = [
  {
    id: 'dsa',
    title: 'Data Structures & Algorithms',
    spineLabel: 'DSA',
    spineColor: '#f3cad5',
    heightClass: 'h-48',
    focusNote: 'Practicing core data structures and structured problem solving regularly.',
    bookmarkLabel: 'Practicing',
    topics: ['Arrays', 'Strings', 'Trees', 'Graphs', 'Heaps', 'Problem solving'],
  },
  {
    id: 'java',
    title: 'Java',
    spineLabel: 'Java',
    spineColor: '#d9d1f0',
    heightClass: 'h-44',
    focusNote: 'Studying object-oriented design, Spring Boot, Hibernate, and clean backend fundamentals.',
    bookmarkLabel: 'Currently studying',
    topics: ['OOP', 'Collections', 'Spring Boot', 'Hibernate', 'SQL integration'],
  },
  {
    id: 'web',
    title: 'Web Development',
    spineLabel: 'Web Dev',
    spineColor: '#c9e0f2',
    heightClass: 'h-52',
    focusNote: 'Currently building full-stack web experiences with React, Next.js, Node.js, and Supabase.',
    bookmarkLabel: 'Currently building',
    topics: ['React.js', 'Next.js', 'Node.js', 'Tailwind CSS', 'Supabase'],
  },
  {
    id: 'ml',
    title: 'Machine Learning',
    spineLabel: 'ML Basics',
    spineColor: '#cfe5d2',
    heightClass: 'h-40',
    focusNote: 'Exploring Python foundations, datasets, and creative applications of intelligent systems.',
    bookmarkLabel: 'Exploring',
    topics: ['Python basics', 'Datasets', 'Core concepts', 'Model intuition'],
  },
];

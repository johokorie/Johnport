export type AppRoute =
  | 'home'
  | 'project'
  | 'greencompassion'
  | 'algotore'
  | 'about'
  | 'blog'
  | 'contact';

export interface WorkTimelineItem {
  jobtitle: string;
  where: string;
  date: string;
}

export interface PortfolioProjectItem {
  id: string;
  title: string;
  description: string;
  categoryLabel: string;
  subLabel: string;
  filterKey: 'Humanitarian' | 'AI Systems';
  route?: AppRoute;
  liveUrl?: string;
  frameBg?: string;
  studyNumber?: string;
  studyQuote?: string;
  studyLabel?: string;
  studyTone?: 'dark' | 'light';
  imageUrl?: string;
  imageAlt?: string;
}

export interface StripHighlightItem {
  number: string;
  label: string;
  imageUrl?: string;
  text?: string;
  route: AppRoute;
  anchor?: string;
  toneClass: string;
}

export interface FaqEntry {
  q: string;
  a: string;
}

export const meta = {
  title: 'John',
  description: "I'm John aka Panda, a passionate frontend developer and technology enthusiast.",
};

export const introdata = {
  title: "Hi, I'm John",
  roleLine: 'Software developer (Frontend)',
  traitsLine: 'Visionary · Problem-solver · Technologist',
  heroName: 'John Okorie',
  description: 'Currently focused on building the future of web with modern technologies.',
};

export const dataabout = {
  title: 'BIO',
  eyebrow: '03 / About me',
  headlineLine1: 'Curious by nature.',
  headlineLine2: 'Developer by craft.',
  aboutme:
    'My name is John, I am a Frontend developer that is proficient in building responsive web applications  that marry seamless functionality with striking design. In all of my endeavour, I am so committed in delivering engaging user experiences that satisfy the users that I build for.',
};

export const services = [
  'Frontend development',
  'Responsive websites',
  'Web applications',
  'Design thinking',
  'SEO & digital marketing',
];

export const skills = [
  { name: 'JavaScript' },
  { name: 'React' },
  { name: 'Git' },
  { name: 'Bash' },
  { name: 'Next.js' },
  { name: 'HTML' },
  { name: 'CSS' },
  { name: 'Material UI' },
  { name: 'Shell' },
  { name: 'Design Thinking' },
  { name: 'Agile Scrum' },
  { name: 'SEO/SEM' },
  { name: 'Digital Marketing' },
  { name: 'Netlify' },
  { name: 'GCP' },
];

export const worktimeline: WorkTimelineItem[] = [
  {
    jobtitle: 'Opensource Contributor',
    where: 'Resume Matcher',
    date: 'Present',
  },
  {
    jobtitle: 'Frontend Engineer',
    where: 'Genesys Tech Hub',
    date: '2023',
  },
  {
    jobtitle: 'Dev-guild Contributor',
    where: 'Bankless DAO',
    date: '2022',
  },
  {
    jobtitle: 'IT Support',
    where: 'Evergreen School',
    date: '2021',
  },
];

export const ASSETS = {
  portrait: '/src/assets/images/JOHN.png',
  greencompassion: '/src/assets/images/project_greencompassion_1797068068547.jpg',
  algotore: '/src/assets/images/project_algotore_1797068069094.jpg',
};

export const dataportfolio: PortfolioProjectItem[] = [
  {
    id: 'greencompassion',
    title: 'GreenCompassion',
    description:
      'Humanitarian context and response priorities for communities affected by violence and displacement in Northern Nigeria.',
    categoryLabel: 'Frontend development',
    subLabel: 'Humanitarian',
    filterKey: 'Humanitarian',
    route: 'greencompassion',
    liveUrl: 'https://greencompassion.xyz',
    frameBg: '#9eb5a6',
    imageUrl: ASSETS.greencompassion,
    imageAlt: 'GreenCompassion Northern Nigeria humanitarian web platform',
  },
  {
    id: 'algotore',
    title: 'Algotore',
    description:
      'Enterprise AI systems and automation agency website showcasing production AI agents, custom workflows, and strategy sprints.',
    categoryLabel: 'Frontend development',
    subLabel: 'AI Systems',
    filterKey: 'AI Systems',
    route: 'algotore',
    liveUrl: 'https://algotore.com',
    frameBg: '#22272e',
    imageUrl: ASSETS.algotore,
    imageAlt: 'Algotore enterprise AI systems and automation agency website',
  },
];

export const stripItems: StripHighlightItem[] = [
  {
    number: '01',
    label: 'GreenCompassion',
    imageUrl: ASSETS.greencompassion,
    route: 'greencompassion',
    toneClass: 'bg-[#9eb5a6] text-[#14261c]',
  },
  {
    number: '02',
    label: 'Algotore',
    imageUrl: ASSETS.algotore,
    route: 'algotore',
    toneClass: 'bg-[#151514] text-[#f1f0ec]',
  },
  {
    number: '03',
    label: 'Frontend development',
    text: 'Build. Learn. Repeat.',
    route: 'about',
    toneClass: 'bg-[#263b31] text-[#dce3d8]',
  },
  {
    number: '04',
    label: 'John Okorie',
    imageUrl: ASSETS.portrait,
    route: 'about',
    toneClass: 'bg-[#151514] text-[#f1f0ec]',
  },
  {
    number: '05',
    label: 'Selected work',
    text: 'Less, but better.',
    route: 'project',
    toneClass: 'bg-[#dad6cc] text-[#302f29]',
  },
  {
    number: '06',
    label: 'Let’s talk',
    text: 'Your next idea, built.',
    route: 'contact',
    toneClass: 'bg-[#ccc3aa] text-[#343229]',
  },
];

export const faqs: FaqEntry[] = [
  {
    q: 'What do you do?',
    a: 'I build responsive web applications, combining functionality with thoughtful design and engaging user experiences.',
  },
  {
    q: 'Which technologies do you use?',
    a: 'My toolkit includes JavaScript, React, Next.js, HTML, CSS, and Material UI, with Git, Bash, Netlify, and GCP supporting my workflow.',
  },
  {
    q: 'How can we start a project?',
    a: 'Send me a message with your idea, the goals of the project, and any useful context. We can take the conversation from there.',
  },
  {
    q: 'Do you contribute to open source?',
    a: 'Yes. My experience includes contributing to Resume Matcher and the Bankless DAO dev guild.',
  },
];

export const contactConfig = {
  YOUR_EMAIL: 'ameachijohn01@gmail.com',
  description: 'Looking forward to hearing from you!',
};

export const socialprofils = {
  github: 'https://github.com/johokorie',
  linkedin: 'https://www.linkedin.com/in/okoriejohn/',
  twitter: 'https://twitter.com/johokorie',
};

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
  location: string;
  date: string;
  highlights: string[];
}

export interface CertificationItem {
  issuer: string;
  title: string;
  issued: string;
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
    'My name is John, I am a Frontend developer that is proficient in building responsive web applications that marry seamless functionality with striking design. In all of my endeavour, I am so committed in delivering engaging user experiences that satisfy the users that I build for.',
};

export const services = [
  'Frontend development',
  'Responsive websites',
  'Web applications',
  'Design thinking',
  'SEO & digital marketing',
];

export const technicalSkills = [
  'JavaScript',
  'HTML',
  'CSS',
  'React.js',
  'Next.js',
  'Styled-components',
  'Material UI',
  'Git',
  'Shell',
  'Linux',
  'Docker',
  'GitHub',
  'Webflow',
  'WordPress',
  'SEO/SEM',
  'AI Automation',
  'Adobe Photoshop',
  'Figma',
  'Google Search Console',
  'Google Analytics',
];

export const nonTechnicalSkills = [
  'Communication',
  'Collaboration and Teamwork',
  'Leadership',
  'Time Management and Organization',
  'Problem-Solving',
  'Empathy',
  'Design Thinking',
  'Agile',
  'Digital Marketing',
];

export const interests = [
  'Open-Source Software',
  'Community Volunteering',
  'Football',
  'Table Tennis',
  'Traveling',
];

export const skills = technicalSkills.map((name) => ({ name }));

export const certifications: CertificationItem[] = [
  {
    issuer: 'Andela',
    title: 'React Frontend Development',
    issued: 'Issued October 2024',
  },
  {
    issuer: 'Meta',
    title: 'Frontend Development',
    issued: 'Issued July 2022',
  },
  {
    issuer: 'Google Digital Garage',
    title: 'Digital Marketing',
    issued: 'Issued May 2021',
  },
];

export const worktimeline: WorkTimelineItem[] = [
  {
    jobtitle: 'AI Automation Specialist (Contract)',
    where: 'Pentos AG',
    location: 'Germany',
    date: 'October 2026 – November 2026',
    highlights: [
      'Built a self-updating knowledge base used by the IT support AI agent, reducing tickets and saving the IT team time.',
      'Built a phishing email analyzer that catches business email compromise (BEC) mails and helps the IT team analyze further.',
    ],
  },
  {
    jobtitle: 'Digital Marketer / SEO Specialist',
    where: 'KP Visa & Travels',
    location: 'Enugu',
    date: 'March 2025 – October 2025',
    highlights: [
      'Improved on-page SEO, content strategy, and keyword optimization, leading to a 70% increase in organic traffic and a 15% boost in CTR within 4 months.',
      'Set up and automated lead capture, SEO-optimized content generation, and publishing systems using n8n and Make, reducing manual input by 75%.',
      'Used Google Analytics and Search Console for performance tracking to produce actionable insights informing marketing strategy and budget allocation.',
      'Developed and executed email marketing strategies and data-driven campaigns across SEO, SEM, content, and social media to drive bookings and client retention.',
    ],
  },
  {
    jobtitle: 'Front-End Mentor',
    where: 'Genesys Tech Hub',
    location: 'Enugu',
    date: 'September 2023 – Present',
    highlights: [
      'Mentored a team of four junior developers, providing guidance on HTML, CSS, JavaScript, and React.',
      'Conducted weekly code reviews, offering constructive feedback and identifying areas for improvement.',
      'Organized team workshops on advanced front-end topics including accessibility, performance optimization, and state management.',
      'Successfully mentored all four mentees through their first front-end development project, resulting in a fullstack Music Web App.',
    ],
  },
  {
    jobtitle: 'Frontend Engineer (Freelance)',
    where: 'Moodscape Studio',
    location: 'Lagos',
    date: 'July 2024 – September 2024',
    highlights: [
      'Implemented state management and data flow logic for the Moodscape web app using Zustand and React Query.',
      'Implemented authentication and authorization for all user types Moodscape serves.',
    ],
  },
  {
    jobtitle: 'Frontend Engineer (Intern)',
    where: 'Genesys Tech Hub',
    location: 'Enugu',
    date: 'November 2022 – August 2023',
    highlights: [
      'Developed and implemented user interfaces for web applications using React.js and translated designs and wireframes into responsive, high-performance code.',
      'Collaborated with designers, product managers, and backend developers to integrate frontend components with server-side logic.',
      'Performed code reviews, debugged technical issues, and wrote clean, well-documented code following established engineering standards.',
    ],
  },
  {
    jobtitle: 'Dev-guild Contributor',
    where: 'BanklessDAO',
    location: 'USA',
    date: 'November 2021 – August 2022',
    highlights: [
      'Facilitated the DEV-FIRST-QUEST program geared towards onboarding new developers into the engineering team of the DAO.',
      'Supported more than 20 developers and OSS contributors to make their first open-source contribution.',
    ],
  },
  {
    jobtitle: 'IT Support',
    where: 'Evergreen Schools',
    location: 'Enugu',
    date: 'August 2020 – January 2021',
    highlights: [
      'Delivered day-to-day technical and systems operations support to academic and administrative personnel, diagnosing and resolving hardware, operating system, and application issues promptly.',
      'Verified functionality and reliability across desktop workstations, peripherals, and software components through routine diagnostics and hardware testing.',
      'Installed and configured computer hardware, software systems, local area networks, shared printers, and scanners across school offices and computer labs.',
      'Planned and executed scheduled preventive maintenance, system updates, and hardware/software upgrades to minimize classroom and administrative downtime.',
      'Assisted staff with day-to-day software workflows, data backups, and basic troubleshooting while keeping hardware inventory and service logs up to date.',
    ],
  },
];

export const ASSETS = {
  portrait: '/src/assets/images/JOHN.png',
  greencompassion: '/src/assets/images/greencompassion_snapshot.png',
  algotore: '/src/assets/images/algotore_snapshot.png',
  cvPdf: '/assets/aistudio/AMAECHI_JOHN_CV.docx_742243d5.pdf',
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

export const faqs: FaqEntry[] = [
  {
    q: 'What do you do?',
    a: 'I build responsive web applications, AI automation workflows, and SEO-driven digital experiences combining functionality with thoughtful design.',
  },
  {
    q: 'Which technologies do you use?',
    a: 'My toolkit includes JavaScript, React.js, Next.js, HTML, CSS, Styled-components, Material UI, Zustand, React Query, Git, Linux, Docker, Webflow, WordPress, n8n, and Make.',
  },
  {
    q: 'How can we start a project?',
    a: 'Send me a message with your idea, the goals of the project, and any useful context. We can take the conversation from there.',
  },
  {
    q: 'Do you contribute to open source and mentor developers?',
    a: 'Yes. I mentor frontend developers at Genesys Tech Hub and previously facilitated developer onboarding at BanklessDAO.',
  },
];

export const contactConfig = {
  YOUR_EMAIL: 'ameachijohn01@gmail.com',
  PHONE: '+2348153973831',
  LOCATION: 'Enugu, Nigeria',
  description: 'Looking forward to hearing from you!',
};

export const socialprofils = {
  github: 'https://github.com/johokorie',
  linkedin: 'https://www.linkedin.com/in/okoriejohn/',
  twitter: 'https://twitter.com/johokorie',
};

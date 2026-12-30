export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  architectureNote: string;
  technologies: string[];
  githubUrl: string;
  hasDedicatedRepo: boolean;
  accentLabel: string;
  motif: 'lost-found' | 'cattle-ai' | 'coord-ml' | 'terminal-calc';
}

export interface SkillCategory {
  id: string;
  label: string;
  tag: string;
  description: string;
  items: { name: string; context: string }[];
}

export interface JourneyItem {
  id: string;
  period: string;
  category: 'INTERNSHIP' | 'HACKATHON' | 'PROGRAM';
  title: string;
  organization: string;
  status: string;
  summary: string;
  highlights: string[];
}

export const PROFILE = {
  name: 'Almas Mandlik',
  shortName: 'ALMAS',
  handle: 'almas04',
  githubUsername: 'Almas044',
  email: 'mohammedalmas2007@gmail.com',
  githubUrl: 'https://github.com/Almas044',
  githubReposUrl: 'https://github.com/Almas044?tab=repositories',
  linkedinUrl: 'https://in.linkedin.com/in/almas-mandlik-30bb67376',
  institution: "SVKM's Narsee Monjee Institute of Management Studies (NMIMS), Hyderabad",
  shortInstitution: 'NMIMS Hyderabad',
  degree: 'B.Tech in Computer Engineering',
  period: '2025–2029',
  location: 'Hyderabad, India',
  tagline: 'Turning ideas into code. Turning code into possibilities.',
  altTagline: 'Curious mind. Creative builds. Engineering the future.',
  heroSubheadline: 'BUILDING DIGITAL EXPERIENCES & EXPLORING INTELLIGENT TECHNOLOGY.',
  heroRoles: 'Computer Engineering Student | Full-Stack Developer | AI Explorer',
  intro:
    "I’m Almas Mandlik, a Computer Engineering student who enjoys transforming ambitious ideas into practical digital products. I explore the intersection of full-stack development and artificial intelligence, building applications that solve real-world problems. I enjoy experimenting with new technologies, collaborating on innovative projects, and constantly improving my engineering skills.",
  positioningTags: [
    'Full-Stack Developer',
    'AI & Machine Learning Explorer',
    'Computer Engineering Student',
    'Hackathon Enthusiast',
    'Technology & Innovation Enthusiast',
  ],
};

export const NAV_ITEMS = [
  { id: 'hero', code: '00', label: 'HOME' },
  { id: 'about', code: '01', label: 'ABOUT' },
  { id: 'toolkit', code: '02', label: 'TOOLKIT' },
  { id: 'projects', code: '03', label: 'WORK' },
  { id: 'journey', code: '04', label: 'JOURNEY' },
  { id: 'education', code: '05', label: 'CAMPUS' },
  { id: 'beyond', code: '06', label: 'BEYOND' },
  { id: 'github', code: '07', label: 'GITHUB' },
  { id: 'connect', code: '08', label: 'CONNECT' },
];

export const ABOUT_PILLARS = [
  {
    number: '01',
    title: 'BUILD',
    description: 'Developing practical web applications and software projects.',
    detail: 'From Express APIs to Flask interfaces, focusing on clean execution that ships.',
  },
  {
    number: '02',
    title: 'EXPLORE',
    description: 'Learning AI, machine learning, and emerging technologies.',
    detail: 'Experimenting with TensorFlow vision pipelines, predictive models, and responsible AI.',
  },
  {
    number: '03',
    title: 'COMPETE',
    description: 'Participating in hackathons, collaborative builds, and technology challenges.',
    detail: 'Shipping under tight build clocks at AMD Slingshot and Adobe University Hackathon.',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    label: 'Programming Languages',
    tag: 'CORE SYNTAX',
    description: 'Foundational languages used across systems exercises, web builds, and ML scripts.',
    items: [
      { name: 'C', context: 'Core fundamentals & CLI programs' },
      { name: 'C++', context: 'Problem solving & DSA practice' },
      { name: 'Python', context: 'ML workflows, Flask apps & scripting' },
      { name: 'Java', context: 'Object-oriented & Spring ecosystem' },
      { name: 'JavaScript', context: 'Interactive frontend & Node backends' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend Development',
    tag: 'INTERFACES',
    description: 'Building responsive layouts, DOM interactions, and clean web interfaces.',
    items: [
      { name: 'HTML', context: 'Semantic document structure' },
      { name: 'CSS', context: 'Responsive styling & layout craft' },
      { name: 'Bootstrap', context: 'Rapid UI prototyping' },
      { name: 'JavaScript', context: 'Client-side logic & API calls' },
      { name: 'jQuery', context: 'DOM utilities & legacy workflows' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend Development',
    tag: 'SERVER & APIS',
    description: 'Server frameworks explored across hackathon prototypes and full-stack coursework.',
    items: [
      { name: 'Node.js', context: 'JavaScript server runtime' },
      { name: 'Express.js', context: 'REST routes & rapid prototyping' },
      { name: 'Flask', context: 'Serving Python & ML endpoints' },
      { name: 'Spring Framework', context: 'Java enterprise architecture' },
      { name: 'Spring Boot', context: 'Java full-stack internship stack' },
      { name: 'Hibernate', context: 'ORM & relational persistence' },
    ],
  },
  {
    id: 'aiml',
    label: 'AI & Machine Learning',
    tag: 'INTELLIGENCE',
    description: 'Tools and concepts applied in image classification, coordinate prediction, and AI fluency.',
    items: [
      { name: 'TensorFlow', context: 'Deep learning image classification' },
      { name: 'NumPy', context: 'Numerical arrays & preprocessing' },
      { name: 'Pillow', context: 'Image loading & transforms' },
      { name: 'Machine Learning', context: 'Regression & predictive modeling' },
      { name: 'Applied AI', context: 'Practical Generative AI workflows' },
    ],
  },
  {
    id: 'tools',
    label: 'Database & Tools',
    tag: 'WORKFLOW',
    description: 'Version control, data storage, and collaborative development habits.',
    items: [
      { name: 'MySQL', context: 'Relational tables & SQL queries' },
      { name: 'Git', context: 'Branching & commit history' },
      { name: 'GitHub', context: 'Code hosting & collaboration' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'campus-lost-found',
    number: '01',
    title: 'CAMPUS LOST & FOUND',
    subtitle: 'Full-Stack Web Application Prototype',
    description:
      'A full-stack web application prototype designed to help students report and recover lost campus items.',
    architectureNote: 'Built during a sprint with an Express.js backend and structured client reporting views.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express.js'],
    githubUrl: 'https://github.com/Almas044?tab=repositories',
    hasDedicatedRepo: false,
    accentLabel: 'FULL-STACK PROTOTYPE',
    motif: 'lost-found',
  },
  {
    id: 'cattle-breed-ai',
    number: '02',
    title: 'AI CATTLE & BUFFALO BREED RECOGNITION',
    subtitle: 'Deep Learning Image Classifier',
    description:
      'A Python-based web application that classifies Indian cattle and buffalo breeds using uploaded images and deep learning.',
    architectureNote: 'Combines Flask upload routing with Pillow preprocessing, NumPy tensors, and TensorFlow inference.',
    technologies: ['Python', 'Flask', 'TensorFlow', 'NumPy', 'Pillow'],
    githubUrl: 'https://github.com/Almas044?tab=repositories',
    hasDedicatedRepo: false,
    accentLabel: 'COMPUTER VISION + FLASK',
    motif: 'cattle-ai',
  },
  {
    id: 'ml-coordinate-predictor',
    number: '03',
    title: 'ML COORDINATE PREDICTOR',
    subtitle: 'Geospatial Regression Experiment',
    description:
      'A machine learning project designed to predict geographic latitude and longitude coordinates.',
    architectureNote: 'Explores continuous multi-target prediction and spatial error evaluation in Python.',
    technologies: ['Python', 'Machine Learning'],
    githubUrl: 'https://github.com/Almas044?tab=repositories',
    hasDedicatedRepo: false,
    accentLabel: 'APPLIED ML MODEL',
    motif: 'coord-ml',
  },
  {
    id: 'terminal-calculator',
    number: '04',
    title: 'TERMINAL CALCULATOR',
    subtitle: 'Minimalist CLI Utility',
    description:
      'A minimalist command-line calculator focused on core programming concepts and C fundamentals.',
    architectureNote: 'Clean terminal interaction loop emphasizing input handling, control flow, and low-level clarity.',
    technologies: ['C', 'CLI'],
    githubUrl: 'https://github.com/Almas044?tab=repositories',
    hasDedicatedRepo: false,
    accentLabel: 'SYSTEMS FUNDAMENTALS',
    motif: 'terminal-calc',
  },
];

export const JOURNEY_ITEMS: JourneyItem[] = [
  {
    id: 'aicte-eduskills',
    period: '10 WEEKS',
    category: 'INTERNSHIP',
    title: 'AICTE–EduSkills Java Full Stack Virtual Internship',
    organization: 'AICTE – EduSkills',
    status: 'Completed Virtual Internship',
    summary:
      'Completed a 10-week virtual internship covering end-to-end Java full-stack engineering fundamentals.',
    highlights: [
      'Worked with HTML, CSS, Bootstrap, JavaScript, and jQuery on the frontend.',
      'Explored Java, Spring, Spring Boot, Hibernate, and MySQL for backend persistence.',
      'Gained practical exposure to full-stack application workflows.',
    ],
  },
  {
    id: 'amd-slingshot',
    period: 'FEBRUARY 2026',
    category: 'HACKATHON',
    title: 'AMD Slingshot Hackathon',
    organization: 'AMD Slingshot',
    status: 'Participant',
    summary:
      'Participated in the hackathon as part of my rapid-prototyping and collaborative engineering journey.',
    highlights: [
      'Collaborated under tight build clocks to turn a concept into a working prototype.',
      'Practiced scoping MVPs cleanly and iterating fast with teammates.',
    ],
  },
  {
    id: 'adobe-hackathon',
    period: '2026',
    category: 'HACKATHON',
    title: 'Adobe University Hackathon 2026',
    organization: 'Adobe',
    status: 'Cleared First Round',
    summary:
      'Participated in the competition and successfully cleared the first round through structured problem-solving.',
    highlights: [
      'Applied creative thinking and technical framing in a competitive university challenge.',
      'Focused on teamwork, clear solution design, and practical execution.',
    ],
  },
  {
    id: 'anthropic-fluency',
    period: 'PROGRAM',
    category: 'PROGRAM',
    title: 'Anthropic — AI Fluency: Framework & Foundations',
    organization: 'Anthropic',
    status: 'Completed Program',
    summary:
      'Completed the AI Fluency program exploring how to collaborate effectively and responsibly with modern AI systems.',
    highlights: [
      'Studied Generative AI foundations and structured AI-assisted problem-solving.',
      'Focused on critical evaluation, effective prompting, and responsible AI usage.',
    ],
  },
];

export const CAMPUS_COMMUNITIES = [
  {
    code: '01',
    name: 'Coding Club',
    focus: 'Algorithmic problem-solving, peer code reviews, and building habits across C, C++, Python, and Java.',
  },
  {
    code: '02',
    name: 'Robotics Club',
    focus: 'Exploring hardware-software intersections, embedded logic, and systems thinking beyond the browser.',
  },
  {
    code: '03',
    name: 'AI / ML Club',
    focus: 'Discussing neural architectures, hands-on model experimentation, and practical applied AI workflows.',
  },
  {
    code: '04',
    name: 'Project & Research Groups',
    focus: 'Collaborating with peers on prototypes, hackathon concepts, and exploratory technical builds.',
  },
];

export const F1_TELEMETRY_PRINCIPLES = [
  {
    label: 'RACE STRATEGY',
    code: 'PIT WALL // DECISIONING',
    note: 'Choosing the right architecture window—knowing when to ship an MVP vs. optimize the stack.',
  },
  {
    label: 'PRECISION ENGINEERING',
    code: 'AERO // CLEAN CODE',
    note: 'Every millisecond and every kilobyte matters when systems operate under real constraints.',
  },
  {
    label: 'PERFORMANCE ITERATION',
    code: 'TELEMETRY // FEEDBACK',
    note: 'Measure, inspect the trace, refine the line, and shave latency lap after lap.',
  },
];

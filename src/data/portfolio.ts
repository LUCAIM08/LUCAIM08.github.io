export interface SkillGroup {
  id: string;
  label: string;
  description: string;
  items: string[];
}

export interface ProjectHighlight {
  title: string;
  detail: string;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  category: 'Robotics' | 'Web' | 'Systems';
  role: string;
  focus: string;
  summary: string;
  overview: string[];
  highlights: ProjectHighlight[];
  tags: string[];
  image: string;
  imageAlt: string;
  repoUrl: string;
  liveUrl?: string;
}

export interface Capability {
  icon: 'cpu' | 'layout' | 'terminal';
  title: string;
  description: string;
  stack: string;
}

export interface FocusItem {
  eyebrow: string;
  title: string;
  description: string;
}

export interface Principle {
  number: string;
  title: string;
  description: string;
}

export interface DirectLink {
  label: string;
  display: string;
  copyValue: string;
  href?: string;
  external?: boolean;
}

export const siteConfig = {
  name: 'Luca Illica Magrini',
  shortName: 'Luca',
  wordmark: 'LUCAIM08',
  role: 'Software Developer & CS Student',
  title: 'Luca Illica Magrini — Software Developer & CS Student',
  description:
    'Portfolio of Luca Illica Magrini (LUCAIM08). Software engineering, FTC robotics (#25074), embedded systems, and custom web applications.',
  url: 'https://itslucaa.is-a.dev',
  email: 'illicamagriniluca@gmail.com',
  githubUrl: 'https://github.com/LUCAIM08',
  linkedinUrl: 'https://www.linkedin.com/in/luca-illica-magrini-279629305/',
  discordHandle: 'lucaim08_',
  availability: 'Available for collaborations',
  availabilityDetail: 'Open to freelance builds, student collaborations, and technical projects.',
  images: {
    heroWorkspace: '/images/hero-workspace.jpg',
    aboutHardware: '/images/about-hardware.jpg',
  },
  /**
   * Optional: add a Formspree (https://formspree.io) or Web3Forms endpoint URL
   * to submit messages directly without opening the visitor's email client.
   * When left empty, the form opens a pre-filled `mailto:` draft.
   */
  contactFormEndpoint: '',
} as const;

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Work', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
] as const;

export const homeCopy = {
  eyebrow: 'Software Developer & CS Student',
  headlineLine1: 'Building thoughtful software,',
  headlineLine2: 'from hardware to the web.',
  lead: "I'm Luca Illica Magrini—a computer science student crafting autonomous robotics, embedded systems, network utilities, and fast modern web apps.",
  primaryCta: 'Explore my work',
  secondaryCta: 'Get in touch',
  featuredLabel: 'Selected Work',
  featuredHeading: 'Projects built to run reliably.',
  featuredSubheading:
    'A curated look at the software I build across competition robotics, frontend engineering, and system tooling.',
  capabilitiesLabel: 'What I Do',
  capabilitiesHeading: 'Engineering across the full stack.',
  ctaHeading: 'Have a project in mind?',
  ctaBody:
    "Whether you need a custom web app, embedded firmware, or automation tooling, I'd love to hear what you're building.",
} as const;

export const capabilities: Capability[] = [
  {
    icon: 'cpu',
    title: 'Robotics & Embedded',
    description:
      'Autonomous routines, sensor integration, closed-loop PID control, and firmware for competition robots and microcontrollers.',
    stack: 'Java · C/C++ · FTC SDK · ESP32 · Arduino',
  },
  {
    icon: 'layout',
    title: 'Web Applications',
    description:
      'Responsive interfaces, custom dashboards, and fast static sites designed around clean architecture and smooth UX.',
    stack: 'Astro · React · TypeScript · Tailwind CSS',
  },
  {
    icon: 'terminal',
    title: 'Systems & Automation',
    description:
      'Practical scripts, network diagnostics, and containerized workflows that remove repetitive work and keep systems observable.',
    stack: 'Python · Bash · Linux · Docker · Networking',
  },
];

// Swap each `repoUrl` with the exact GitHub repository URL and add `liveUrl` when ready.
// Replace any image in `public/images/` with your own photo using the same filename.
export const projects: Project[] = [
  {
    slug: 'ftc-robotics-25074',
    index: '01',
    title: 'FTC Robotics #25074',
    tagline: 'Autonomous control and TeleOp software for FIRST Tech Challenge.',
    category: 'Robotics',
    role: 'Software & Control Programmer',
    focus: 'Autonomy, Vision & TeleOp',
    summary:
      'Competition robot software built in Java with the FTC SDK, combining computer vision, odometry localization, PID tuning, and reliable driver-controlled mechanics.',
    overview: [
      'Designing software for FIRST Tech Challenge means code has to perform under strict match timing, real-world mechanical variance, and shifting field conditions.',
      'For team #25074, I worked on structuring modular TeleOp controls and repeatable autonomous routines—pairing sensor feedback and odometry with tuned PID loops so movements stay accurate from one match to the next.',
    ],
    highlights: [
      {
        title: 'Autonomous & Localization',
        detail:
          'Structured multi-step autonomous sequences backed by odometry tracking and vision pipelines for consistent field scoring.',
      },
      {
        title: 'PID & Mechanism Control',
        detail:
          'Closed-loop PID controllers for smooth, repeatable positioning across drivetrain and actuator subsystems.',
      },
      {
        title: 'Driver-Focused TeleOp',
        detail:
          'Clean, responsive control mappings and automated assist macros to reduce cognitive load during high-pressure matches.',
      },
    ],
    tags: ['Java', 'FTC SDK', 'Odometry', 'PID Control', 'Computer Vision'],
    image: '/images/project-robotics.jpg',
    imageAlt: 'Close-up of precision anodized aluminum robotics assembly and gears',
    repoUrl: 'https://github.com/LUCAIM08',
  },
  {
    slug: 'web-systems',
    index: '02',
    title: 'Web Systems',
    tagline: 'Fast, custom web applications and modern frontend dashboards.',
    category: 'Web',
    role: 'Full-Stack Developer',
    focus: 'UI Architecture & Performance',
    summary:
      'A collection of custom web apps, interfaces, and dashboards engineered for speed, clean component structure, and responsive usability across devices.',
    overview: [
      'Modern web software should feel instant, clear, and effortless to maintain. I build interfaces using component-driven architectures with strict attention to layout rhythm, accessibility, and bundle size.',
      'Across personal tools and custom web projects, I combine Astro, React, TypeScript, and Tailwind CSS with REST APIs and lightweight backends to ship reliable experiences from concept to deployment.',
    ],
    highlights: [
      {
        title: 'Performance-First Architecture',
        detail:
          'Lean static and client bundles built with Astro and React to keep page loads fast and interactions fluid.',
      },
      {
        title: 'Reusable Design Systems',
        detail:
          'Typed components, consistent spacing tokens, and full dark/light theme support structured for easy iteration.',
      },
      {
        title: 'API & Data Integration',
        detail:
          'Clean client-server integration over REST APIs with predictable state handling and resilient loading and error states.',
      },
    ],
    tags: ['Astro', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js'],
    image: '/images/project-web.jpg',
    imageAlt: 'Minimalist dark aluminum laptop displaying an abstract dark-mode dashboard',
    repoUrl: 'https://github.com/LUCAIM08',
  },
  {
    slug: 'system-network-tools',
    index: '03',
    title: 'System & Network Tools',
    tagline: 'Lightweight scripts for automation, diagnostics, and Linux administration.',
    category: 'Systems',
    role: 'Developer & Systems Builder',
    focus: 'Automation & Networking',
    summary:
      'Focused command-line utilities and scripts written in Python and Bash to automate workflows, inspect network behavior, and simplify system administration.',
    overview: [
      'Understanding how software behaves beneath the UI makes every layer stronger. I regularly write small, dependable CLI tools to diagnose networks, automate routine Linux tasks, and inspect traffic.',
      'Each utility prioritizes clear output, minimal dependencies, and composability so it fits naturally into terminal workflows and containerized environments.',
    ],
    highlights: [
      {
        title: 'Workflow Automation',
        detail:
          'Python and Bash scripts that turn repetitive setup, file processing, and maintenance tasks into single predictable commands.',
      },
      {
        title: 'Network Diagnostics',
        detail:
          'Tools and analysis workflows for verifying connectivity, inspecting packets, and troubleshooting local network configurations.',
      },
      {
        title: 'Linux & Container Friendly',
        detail:
          'Built to run cleanly on Linux hosts, Raspberry Pi setups, and Docker containers with minimal overhead.',
      },
    ],
    tags: ['Python', 'Bash', 'Linux', 'Networking', 'Docker'],
    image: '/images/project-systems.jpg',
    imageAlt: 'Minimalist macro shot of dark anodized heatsink and neatly aligned network cables',
    repoUrl: 'https://github.com/LUCAIM08',
  },
];

export const aboutCopy = {
  eyebrow: 'About Me',
  headline: 'Curious about how every layer works—from circuits to the screen.',
  intro: [
    "I'm Luca Illica Magrini (LUCAIM08), a computer science student who likes building software that bridges the physical and digital worlds.",
    'My work spans competition robotics in FIRST Tech Challenge (#25074), embedded experiments on Arduino, ESP32, and Raspberry Pi, Linux networking utilities, and clean web applications.',
    'What drives me is straightforward: take a raw idea, understand the problem deeply, and turn it into something simple, fast, and dependable.',
  ],
} as const;

export const focusAreas: FocusItem[] = [
  {
    eyebrow: 'Education',
    title: 'Computer Science Student',
    description:
      'Studying computer science and telecommunications while deepening practical skills across software architecture, systems, and security.',
  },
  {
    eyebrow: 'Competition',
    title: 'FTC Robotics #25074',
    description:
      'Developing autonomous routines, TeleOp controls, sensor pipelines, and PID-tuned mechanisms in Java with the FTC SDK.',
  },
  {
    eyebrow: 'Independent',
    title: 'Web & Systems Building',
    description:
      'Shipping custom web apps, personal dashboards, and lightweight CLI tools for automation and network diagnostics.',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    label: 'Languages',
    description: 'Core languages for systems, robotics, and web.',
    items: ['Python', 'C++', 'C', 'Java', 'JavaScript', 'TypeScript', 'Bash'],
  },
  {
    id: 'web',
    label: 'Web & Frameworks',
    description: 'Modern tools for fast, clean interfaces and APIs.',
    items: ['React', 'Astro', 'Tailwind CSS', 'Node.js', 'Framer Motion', 'REST APIs'],
  },
  {
    id: 'robotics',
    label: 'Robotics & Embedded',
    description: 'Hardware control, sensors, and competition firmware.',
    items: ['FTC SDK', 'Arduino', 'ESP32', 'Raspberry Pi', 'Sensors & I/O', 'PID Control'],
  },
  {
    id: 'systems',
    label: 'Systems & Security',
    description: 'Infrastructure, networking, and developer tooling.',
    items: ['Linux', 'Networking', 'Git', 'Docker', 'Wireshark', 'Cybersecurity'],
  },
];

export const principles: Principle[] = [
  {
    number: '01',
    title: 'Clarity over complexity',
    description:
      'The best solution is usually the simplest one that holds up cleanly—both in code structure and in user experience.',
  },
  {
    number: '02',
    title: 'Built to hold up',
    description:
      'Whether on a competition field or in a browser, software should stay predictable under real-world edge cases.',
  },
  {
    number: '03',
    title: 'End-to-end thinking',
    description:
      'Working across hardware, networks, and frontends helps spot bottlenecks early and build cohesive systems.',
  },
];

export const projectTypes = [
  'Web Application',
  'Embedded / Hardware',
  'Automation / Scripts',
  'Collaboration / Other',
] as const;

export const directLinks: DirectLink[] = [
  {
    label: 'Email',
    display: siteConfig.email,
    copyValue: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    label: 'GitHub',
    display: 'github.com/LUCAIM08',
    copyValue: siteConfig.githubUrl,
    href: siteConfig.githubUrl,
    external: true,
  },
  {
    label: 'LinkedIn',
    display: 'luca-illica-magrini',
    copyValue: siteConfig.linkedinUrl,
    href: siteConfig.linkedinUrl,
    external: true,
  },
  {
    label: 'Discord',
    display: siteConfig.discordHandle,
    copyValue: siteConfig.discordHandle,
  },
];

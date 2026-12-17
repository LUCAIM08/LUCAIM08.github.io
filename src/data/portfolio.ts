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

export interface ProjectStep {
  step: string;
  title: string;
  detail: string;
}

export interface ProjectLayer {
  component: string;
  technology: string;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  category: 'Security' | 'Robotics' | 'Web' | 'Systems';
  status?: 'In Progress';
  role: string;
  focus: string;
  summary: string;
  overview: string[];
  highlights: ProjectHighlight[];
  pipeline?: ProjectStep[];
  architecture?: ProjectLayer[];
  tags: string[];
  image: string;
  imageAlt: string;
  repoUrl?: string;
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
    slug: 'active-defense-ai-honeypot',
    index: '01',
    title: 'Active-Defense AI Honeypot',
    tagline:
      'Transparent Raspberry Pi 5 gateway that silently redirects attackers into a Docker honeypot powered by a local LLM.',
    category: 'Security',
    status: 'In Progress',
    role: 'Creator & Lead Developer',
    focus: 'Capstone · Network Defense & AI',
    summary:
      'High school senior capstone project implementing active network defense: a Python/Scapy gateway detects suspicious traffic, reroutes it invisibly via nftables DNAT into an isolated Docker shell driven by Ollama (Llama 3.2 / Mistral), and alerts operators in real time.',
    overview: [
      'Traditional firewalls drop suspicious connections immediately, revealing little about an intruder’s intent. Built for my high school capstone exam, this project explores active defense using a modular three-node architecture: a perimeter gateway, a central AI and persistence backend, and an operator console.',
      'Running on a Raspberry Pi 5 (64-bit Lite on NVMe), the gateway monitors Layer 2–4 traffic non-invasively with Python and Scapy. When an IP crosses a behavioral threshold—such as port scanning, SYN floods, or repeated failed logins—kernel-level nftables Destination NAT silently diverts its session into a VLAN-isolated Docker honeypot without resetting the TCP connection.',
      'Inside the decoy shell, every command is forwarded via REST API to a locally hosted Ollama model (Llama 3.2 or Mistral). The LLM generates plausible OS responses to keep the attacker engaged, computes a live risk score, logs everything to MySQL, and streams concise natural-language summaries to a native Android operator app with one-tap IP blocking.',
    ],
    highlights: [
      {
        title: 'Invisible DNAT Redirection',
        detail:
          'Uses Linux networking, dedicated VLAN/subnet segmentation, and kernel-level nftables DNAT to divert hostile traffic into an isolated Docker sandbox without tipping off the intruder.',
      },
      {
        title: 'Local LLM Decoy & Risk Scoring',
        detail:
          'Integrates Ollama (Llama 3.2 / Mistral) over REST APIs to simulate coherent shell outputs offline, score attacker intent in real time, and generate readable incident summaries.',
      },
      {
        title: 'Real-Time Operator App',
        detail:
          'Native Android client (Java/Kotlin) and web dashboard connected via WebSockets for instant alerts, live session inspection, AI attack reports, and one-tap firewall blocking.',
      },
    ],
    pipeline: [
      {
        step: '01',
        title: 'Passive Edge Monitoring',
        detail:
          'The Raspberry Pi 5 sits as the perimeter gateway. Python + Scapy scripts inspect L2–L4 frames non-invasively so legitimate traffic flows untouched.',
      },
      {
        step: '02',
        title: 'Anomaly Detection',
        detail:
          'Connection rates and behaviors are correlated per source host to flag sequential/distributed port scans, SYN floods, and repeated failed logins.',
      },
      {
        step: '03',
        title: 'Silent DNAT Rerouting',
        detail:
          'Once flagged, kernel-level nftables Destination NAT rules transparently redirect the attacker’s packets to the isolated Docker honeypot with no TCP reset.',
      },
      {
        step: '04',
        title: 'LLM-Simulated Shell & Scoring',
        detail:
          'Commands entered in the decoy terminal are sent via REST API to Ollama, which returns realistic system output, logs every action, and scores session severity.',
      },
      {
        step: '05',
        title: 'Live Alert & Active Mitigation',
        detail:
          'WebSocket alerts deliver the IP, command log, and AI summary to the Android app, letting an operator push an immediate firewall drop rule with one tap.',
      },
    ],
    architecture: [
      { component: 'Host OS & Storage', technology: 'Raspberry Pi OS 64-bit Lite + NVMe (Pi 5)' },
      { component: 'Routing & NAT', technology: 'Linux Networking · VLANs · nftables' },
      { component: 'Packet Inspection', technology: 'Python + Scapy (L2–L4)' },
      { component: 'Honeypot Sandbox', technology: 'Docker Engine (isolated container)' },
      { component: 'AI Engine', technology: 'Ollama (Llama 3.2 / Mistral, local)' },
      { component: 'API & Streaming', technology: 'FastAPI / Flask / Node.js · WebSockets' },
      { component: 'Persistence', technology: 'MySQL (sessions, commands, alerts)' },
      { component: 'Operator Interface', technology: 'Android Studio (Java/Kotlin) + Web Dashboard' },
    ],
    tags: ['Python', 'Scapy', 'nftables', 'Docker', 'Ollama', 'MySQL', 'WebSockets', 'Android'],
    image: '/images/project-honeypot.jpg',
    imageAlt: 'Minimalist matte-black aluminum Raspberry Pi 5 gateway enclosure with braided Ethernet cable',
  },
  {
    slug: 'ftc-robotics-25074',
    index: '02',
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
    index: '03',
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
    index: '04',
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
    eyebrow: 'Capstone · In Progress',
    title: 'Active-Defense AI Honeypot',
    description:
      'Building my senior exam project: a Raspberry Pi 5 gateway with Scapy, nftables DNAT, isolated Docker honeypots, local Ollama LLMs, and an Android operator app.',
  },
  {
    eyebrow: 'Education',
    title: 'Computer Science Student',
    description:
      'Studying computer science and telecommunications with a strong focus on software architecture, networking, Linux systems, and cybersecurity.',
  },
  {
    eyebrow: 'Competition',
    title: 'FTC Robotics #25074',
    description:
      'Developing autonomous routines, TeleOp controls, sensor pipelines, and PID-tuned mechanisms in Java with the FTC SDK.',
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    label: 'Languages',
    description: 'Core languages for systems, robotics, mobile, and web.',
    items: ['Python', 'C++', 'C', 'Java', 'Kotlin', 'JavaScript', 'TypeScript', 'Bash'],
  },
  {
    id: 'web',
    label: 'Web, APIs & Mobile',
    description: 'Modern tools for fast interfaces, realtime backends, and apps.',
    items: ['React', 'Astro', 'Tailwind CSS', 'Node.js', 'FastAPI', 'REST APIs', 'WebSockets', 'Android Studio'],
  },
  {
    id: 'robotics',
    label: 'Robotics & Embedded',
    description: 'Hardware control, sensors, and competition firmware.',
    items: ['FTC SDK', 'Arduino', 'ESP32', 'Raspberry Pi', 'Sensors & I/O', 'PID Control'],
  },
  {
    id: 'systems',
    label: 'Systems, Security & AI',
    description: 'Infrastructure, networking, active defense, and local LLMs.',
    items: ['Linux', 'nftables', 'Scapy', 'Networking', 'Docker', 'MySQL', 'Ollama', 'Wireshark', 'Git', 'Cybersecurity'],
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

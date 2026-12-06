/**
 * Central portfolio data for Anshul Nitin.
 * Every fact on the site comes from this file.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Anshul Nitin',
  displayName: 'Anshul Nitin',
  firstName: 'ANSHUL',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'AN ANSHUL ORIGINAL',
  role: 'CSE Cyber Security Student & Enthusiast | Content Creator & Editor | Writer | Gamer',
  tagline: ['Cybersecurity', 'Literature', 'Content', 'Games'],
  intro:
    "I'm a B.Tech CSE (Cyber Security) student at SRM Institute of Science and Technology. I like writing, research, and building things that solve real problems, from systems projects in C++ to security tools and technical reports. Outside class, I spend my time reading, creating content, and gaming.",
  location: 'India',
  email: 'anshul.nitin@icloud.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/anshul-nitin-cyberspace/',
    github: 'https://github.com/anshulnitin-cyberspace',
    website: 'https://anshulnitin-cyberspace.vercel.app/',
  },
  // Placeholder until the final resume PDF is added.
  resumePdf: import.meta.env.BASE_URL + 'assets/Anshul_Nitin_Resume.pdf',
  portrait: {
    src: import.meta.env.BASE_URL + 'assets/portrait-720.webp',
    srcSet: `assets/portrait-420.webp 420w, assets/portrait-720.webp 720w, assets/portrait-1100.webp 1100w`,
    alt: 'Portrait of Anshul Nitin',
  },
  interests: ['Cybersecurity', 'Writing', 'Gaming'],
};

export const education = [
  {
    school: 'SRM Institute of Science and Technology',
    place: 'Chennai, Tamil Nadu',
    degree: 'B.Tech - Computer Science and Engineering (Cyber Security)',
    period: 'August 2026 – May 2030',
    score: '',
  },
  {
    school: 'SRM Public School',
    place: '',
    degree: 'High School Diploma (11 & 12)',
    period: '',
    score: '',
  },
];

export const experience: {
  company: string;
  role: string;
  place: string;
  period: string;
  points: string[];
}[] = [];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  live?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'project-ruenix',
    title: 'Project RUENIX',
    year: '2025',
    genre: 'Research • Space Systems',
    logline: 'An independent research concept for autonomous Martian brick manufacturing using local resources.',
    stack: ['Research', 'Systems Engineering', 'Technical Writing'],
    build: [
      'Mapped a 6-step manufacturing cycle covering regolith excavation, alkaline mixing, and thermal curing under Martian conditions.',
      'Wrote the full technical proposal and designed system architecture diagrams for international presentation at ORBITA.',
    ],
    features: [
      'In-situ resource utilization (ISRU) concept',
      'Radiation shielding, closed-loop water recovery (<5% loss), and hybrid power planning',
      'Material feasibility study for geopolymer bricks',
      'Complete technical proposal and architecture diagrams',
    ],
    metrics: [
      { value: '20–30 MPa', label: 'geopolymer strength benchmark' },
      { value: '<5%', label: 'planned water loss' },
      { value: '6', label: 'manufacturing steps mapped' },
      { value: 'International', label: 'finalist, Russia' },
    ],
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'shield',
  },
  {
    id: 'quant-order-book',
    title: 'Quantitative Order Book & Risk Engine',
    year: '2026',
    genre: 'C++ • Systems • Finance',
    logline: 'A C++20 limit order book built for speed, with a real-time market depth view.',
    stack: ['C++20', 'CMake', 'GoogleTest', 'Python ctypes', 'WebSocket'],
    build: [
      'Built an O(1) price-time priority limit order book supporting limit, market, stop-loss, and stop-limit orders.',
      'Reached about 412,000 orders/sec with 2.4 µs average latency and 6.6 µs p99 latency using zero-allocation memory pools and custom arenas.',
    ],
    features: [
      'O(1) price-time priority matching',
      'Limit, market, stop-loss, and stop-limit orders',
      'C-API exports for Python via ctypes',
      'Async WebSocket server for live L2 depth snapshots',
    ],
    metrics: [
      { value: '412k', label: 'orders/sec' },
      { value: '2.4 µs', label: 'average latency' },
      { value: '6.6 µs', label: 'p99 latency' },
      { value: 'C++20', label: 'core engine' },
    ],
    github: 'https://github.com/anshulnitin-cyberspace',
    palette: { from: '#1a0d02', via: '#8a4a07', to: '#0a0806', accent: '#ffb547' },
    motif: 'flow',
  },
  {
    id: 'avellaneda-stoikov-amm',
    title: 'Avellaneda-Stoikov AMM',
    year: '2026',
    genre: 'Python • Quantitative Modeling',
    logline: 'A market-making simulation based on the Avellaneda-Stoikov model.',
    stack: ['Python', 'NumPy', 'Matplotlib', 'C++ Submodule'],
    build: [
      'Implemented inventory-skewed reservation pricing to adjust bid/ask quotes based on inventory risk, volatility, and trading horizon.',
      'Linked the C++ matching engine as a Git submodule and generated PnL and quote-spread telemetry plots from simulated fills.',
    ],
    features: [
      'Avellaneda-Stoikov optimal quoting',
      'Inventory-risk skew',
      'C++ matching engine integration',
      'PnL and spread telemetry plots',
    ],
    metrics: [
      { value: '2008', label: 'Avellaneda-Stoikov model' },
      { value: 'Real-time', label: 'quote adjustment' },
      { value: 'PnL', label: 'telemetry tracking' },
    ],
    github: 'https://github.com/anshulnitin-cyberspace',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'flow',
  },
  {
    id: 'dmr-varohraa',
    title: 'DMR Varohraa',
    year: '2024',
    genre: 'Robotics • Research • Technical Writing',
    logline: 'A disaster management rover concept documented from mechanical design to sensor workflow and impact analysis.',
    stack: ['Research', 'Systems Design', 'Technical Documentation'],
    build: [
      'Led research and section integration for a multi-disciplinary disaster management rover concept for search-and-rescue scenarios.',
      'Combined mechanical design, autonomous workflow, material choices, and socio-economic impact analysis into one technical report.',
    ],
    features: [
      'Multi-sensor workflow (LIDAR, thermal imaging, gas detection)',
      'Material analysis for chassis and sensor protection',
      'Modular payload planning for rescue scenarios',
      'End-to-end technical report ownership',
    ],
    metrics: [
      { value: 'DMR-V', label: 'rover concept' },
      { value: 'Multi-sensor', label: 'navigation plan' },
      { value: 'Lead', label: 'research & report role' },
    ],
    palette: { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' },
    motif: 'tenants',
  },
  {
    id: 'srm-swift-signin',
    title: 'SRM Swift Sign-In',
    year: '2026',
    genre: 'Browser Extension • Productivity',
    logline: 'A Manifest V3 Chrome extension that speeds up SRMIST Google Workspace sign-in.',
    stack: ['JavaScript', 'Chrome Extension APIs', 'Manifest V3'],
    build: [
      'Replaced polling with event-driven execution and scoped mutation observers to keep CPU overhead near zero.',
      'Handled account selection and credential injection locally with Chrome storage and direct DOM value setting.',
    ],
    features: [
      'Event-driven execution (no polling)',
      'Sub-millisecond fast exit on logged-in sessions',
      'SPA account chooser handling',
      'Local-first credential storage',
    ],
    metrics: [
      { value: '<1 ms', label: 'fast-exit check' },
      { value: 'MV3', label: 'Manifest V3 extension' },
      { value: 'Local', label: 'credential storage' },
    ],
    github: 'https://github.com/anshulnitin-cyberspace',
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'shield',
  },
  {
    id: 'qr-file-transfer',
    title: 'QR File Transfer',
    year: '2026',
    genre: 'Python • Networking • Utility',
    logline: 'A local-network file sharing tool that connects devices through a QR code.',
    stack: ['Python', 'HTTP', 'QR Codes', 'Networking'],
    build: [
      'Starts a local web server and generates a QR code for the host address so another device can connect quickly.',
      'Transfers files over the local network without cloud storage or extra setup.',
    ],
    features: [
      'QR-code connection flow',
      'Local web server',
      'No cloud dependency',
      'Multi-format file transfer',
    ],
    metrics: [
      { value: 'LAN', label: 'local transfer' },
      { value: '0', label: 'cloud dependency' },
      { value: 'QR', label: 'device handshake' },
    ],
    github: 'https://github.com/anshulnitin-cyberspace',
    palette: { from: '#08131d', via: '#1a4f6b', to: '#05090d', accent: '#7fd7ff' },
    motif: 'flow',
  },
  {
    id: 'simple-port-scanner',
    title: 'Simple Port Scanner',
    year: '2026',
    genre: 'Python • Cybersecurity',
    logline: 'A small TCP port scanner for checking reachable hosts and open ports.',
    stack: ['Python', 'Sockets', 'TCP/IP', 'Threading'],
    build: [
      'Uses socket connections and TCP handshake results to detect open ports on a target host.',
      'Supports configurable port ranges and threaded scans for faster checks.',
    ],
    features: [
      'Configurable port ranges',
      'Threaded scanning',
      'TCP handshake checks',
      'Real-time output',
    ],
    metrics: [
      { value: 'TCP', label: 'scan method' },
      { value: 'Multi-threaded', label: 'probe execution' },
      { value: 'CLI', label: 'tool interface' },
    ],
    github: 'https://github.com/anshulnitin-cyberspace',
    palette: { from: '#160b08', via: '#6d3520', to: '#0a0706', accent: '#ff9b6a' },
    motif: 'shield',
  },
  {
    id: 'caesar-cipher',
    title: 'Caesar Cipher',
    year: '2026',
    genre: 'Python • Cryptography',
    logline: 'A small Caesar cipher tool for encrypting and decrypting text with a shift key.',
    stack: ['Python', 'Cryptography Basics', 'String Handling'],
    build: [
      'Implements modular character shifting for encryption and decryption with a user-defined key.',
      'Handles input cleanly while keeping non-alphabetic characters intact.',
    ],
    features: [
      'Encrypt and decrypt modes',
      'User-defined shift key',
      'Input validation',
      'Preserves punctuation and spacing',
    ],
    metrics: [
      { value: 'mod 26', label: 'cipher logic' },
      { value: '2-way', label: 'encrypt/decrypt' },
      { value: 'CLI', label: 'simple interface' },
    ],
    github: 'https://github.com/anshulnitin-cyberspace',
    palette: { from: '#111015', via: '#4a4558', to: '#07070a', accent: '#d7c7ff' },
    motif: 'tenants',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'orbita-finalist',
    title: 'International Finalist',
    org: 'ORBITA International Space Tournament (Russia)',
    detail: 'Represented India in the Cosmonautics Project Competition with Project RUENIX.',
    laurel: 'International Finalist',
  },
  {
    id: 'sof-olympiads',
    title: '35+ Gold Medals',
    org: 'SOF Olympiads',
    detail: 'Won 35+ gold medals across SOF Olympiads over 5 years.',
    laurel: '5-Year Run',
  },
  {
    id: 'spelling-bee',
    title: 'International Level',
    org: 'Spelling Bee',
    detail: 'Reached the international level in Spelling Bee competition.',
    laurel: 'International Level',
  },
];

export type Certification = { issuer: string; name: string; link?: string; image?: string };

export const certifications: Certification[] = [
  { issuer: 'Cisco', name: 'Introduction to Cybersecurity', link: 'https://www.credly.com/badges/2e84a3bb-4f52-4e68-87af-b70b3984b33a' },
  { issuer: 'IBM', name: 'Cybersecurity Fundamentals', link: 'https://www.credly.com/earner/earned/badge/a57fd15c-4722-4bca-b44c-867dcf75550e' },
  { issuer: 'Cisco', name: 'Linux Unhatched', link: 'https://www.credly.com/earner/earned/badge/32a25190-440e-4bbe-a62f-a539b4e577a9' },
  { issuer: 'IIT Madras', name: 'Data Science and AI', image: import.meta.env.BASE_URL + 'assets/madras-datascience-ai.jpg' },
  { issuer: 'Deloitte', name: 'Deloitte Australia - Cyber Job Simulation', link: 'https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/E9pA6qsdbeyEkp3ti_9PBTqmSxAf6zZTseP_6af9e03b291935b56013ee57_1794761224974_completion_certificate.pdf' },
  { issuer: 'Mastercard', name: 'Mastercard - Cybersecurity Job Simulation', link: 'https://www.theforage.com/completion-certificates/mfxGwGDp6WkQmtmTf/vcKAB5yYAgvemepGQ_mfxGwGDp6WkQmtmTf_6af9e03b291935b56013ee57_1794805982353_completion_certificate.pdf' },
  { issuer: 'Tata Group', name: 'Tata - Cybersecurity Analyst Job Simulation', link: 'https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/gmf3ypEXBj2wvfQWC_ifobHAoMjQs9s6bKS_6af9e03b291935b56013ee57_1796230448439_completion_certificate.pdf' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'writing-creative',
    title: 'Writing & Creative',
    subtitle: 'The core craft',
    skills: [
      { name: 'Writing', mono: 'Wr', note: 'Primary' },
      { name: 'Technical Writing', mono: 'Tw' },
      { name: 'Research & Development', mono: 'Rd' },
      { name: 'Presentation Skills', mono: 'Pr' },
      { name: 'Content Editing', mono: 'Ce' },
      { name: 'Storytelling', mono: 'St' },
    ],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    subtitle: 'Security foundations',
    skills: [
      { name: 'Cybersecurity Fundamentals', mono: 'Cf' },
      { name: 'Network Security', mono: 'Ns' },
      { name: 'Cryptography', mono: 'Cr' },
      { name: 'Socket Programming', mono: 'Sp' },
      { name: 'TCP/IP', mono: 'Ip' },
      { name: 'Cyber Threat Analysis', mono: 'Ta' },
    ],
  },
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Programming languages',
    skills: [
      { name: 'C++', mono: 'C+' },
      { name: 'Python', mono: 'Py' },
      { name: 'C', mono: 'C' },
      { name: 'JavaScript', mono: 'Js' },
    ],
  },
  {
    id: 'systems-tools',
    title: 'Systems & Tools',
    subtitle: 'Build and debug tools',
    skills: [
      { name: 'CMake', mono: 'Cm' },
      { name: 'GoogleTest', mono: 'Gt' },
      { name: 'Git', mono: 'Gi' },
      { name: 'Linux CLI', mono: 'Lx' },
      { name: 'WebSocket', mono: 'Ws' },
      { name: 'NumPy', mono: 'Np' },
      { name: 'Matplotlib', mono: 'Mp' },
    ],
  },
  {
    id: 'web-extensions',
    title: 'Web & Extensions',
    subtitle: 'Browser-side work',
    skills: [
      { name: 'Browser APIs', mono: 'Ba' },
      { name: 'DOM Manipulation', mono: 'Dm' },
      { name: 'Chrome Extensions', mono: 'Cx' },
      { name: 'Web Performance', mono: 'Wp' },
    ],
  },
  {
    id: 'core-cs',
    title: 'Core CS',
    subtitle: 'Foundations',
    skills: [
      { name: 'Data Structures & Algorithms', mono: 'Da' },
      { name: 'Algorithm Design', mono: 'Ad' },
      { name: 'Multithreading', mono: 'Mt' },
      { name: 'Low-Latency Systems', mono: 'Ll' },
      { name: 'Data Analysis', mono: 'An' },
    ],
  },
  {
    id: 'interests',
    title: 'Interests',
    subtitle: 'Outside the terminal',
    skills: [
      { name: 'Gaming', mono: 'Gm' },
      { name: 'Reading', mono: 'Re' },
      { name: 'Literature', mono: 'Li' },
      { name: 'Content Creation', mono: 'Cc' },
    ],
  },
];

export const skillEvidence: Record<string, string[]> = {
  Writing: ['Project RUENIX proposal', 'DMR Varohraa technical report'],
  'Technical Writing': ['Project RUENIX', 'DMR Varohraa'],
  'Research & Development': ['Project RUENIX', 'DMR Varohraa'],
  'Presentation Skills': ['ORBITA International Space Tournament'],
  'Content Editing': ['SRM Public School journalism committee'],
  'Cybersecurity Fundamentals': ['Cisco Introduction to Cybersecurity', 'IBM Cybersecurity Fundamentals'],
  'Network Security': ['Simple Port Scanner', 'Tata Cybersecurity Analyst Job Simulation'],
  Cryptography: ['Caesar Cipher', 'IBM Cybersecurity Fundamentals'],
  'Socket Programming': ['Simple Port Scanner'],
  'TCP/IP': ['Simple Port Scanner'],
  'Cyber Threat Analysis': ['Deloitte Australia - Cyber Job Simulation', 'Mastercard Cybersecurity Job Simulation'],
  'C++': ['Quantitative Order Book & Risk Engine', 'Avellaneda-Stoikov AMM integration'],
  Python: ['Avellaneda-Stoikov AMM', 'QR File Transfer', 'Simple Port Scanner', 'Caesar Cipher'],
  JavaScript: ['SRM Swift Sign-In'],
  CMake: ['Quantitative Order Book & Risk Engine'],
  GoogleTest: ['Quantitative Order Book & Risk Engine'],
  Git: ['Avellaneda-Stoikov AMM (submodule workflow)'],
  'Linux CLI': ['Cisco Linux Unhatched'],
  WebSocket: ['Quantitative Order Book & Risk Engine'],
  NumPy: ['Avellaneda-Stoikov AMM'],
  Matplotlib: ['Avellaneda-Stoikov AMM'],
  'Browser APIs': ['SRM Swift Sign-In'],
  'DOM Manipulation': ['SRM Swift Sign-In'],
  'Chrome Extensions': ['SRM Swift Sign-In'],
  'Data Structures & Algorithms': ['Quantitative Order Book & Risk Engine'],
  'Algorithm Design': ['Quantitative Order Book & Risk Engine'],
  Multithreading: ['Simple Port Scanner'],
  'Low-Latency Systems': ['Quantitative Order Book & Risk Engine'],
  'Data Analysis': ['IIT Madras Data Science and AI'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'The Foundation',
    period: 'School years',
    synopsis: 'School years at SRM Public School, where writing, competition, and curiosity took root.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'School Years',
        description: 'High school diploma at SRM Public School. Journalism committee, volunteering, guitar, and writing were part of daily life.',
        tags: ['SRM Public School', 'Journalism', 'Writing'],
        runtime: '11 & 12',
        palette: amber,
      },
      {
        code: 'S01 E02',
        title: 'The Medal Run',
        description: 'Won 35+ gold medals in SOF Olympiads over 5 years and reached the international level in Spelling Bee.',
        tags: ['SOF Olympiads', 'Spelling Bee'],
        runtime: '5 years',
        palette: crimson,
      },
    ],
  },
  {
    number: 2,
    title: 'Enter SRMIST',
    period: '2026 – Present',
    synopsis: 'B.Tech in Computer Science and Engineering with specialization in Cyber Security.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'Cyber Security',
        description: 'Started B.Tech CSE (Cyber Security) at SRM Institute of Science and Technology.',
        tags: ['B.Tech', 'CSE', 'Cyber Security'],
        runtime: 'Aug 2026 – May 2030',
        palette: ocean,
      },
      {
        code: 'S02 E02',
        title: 'Credentials',
        description: 'Completed certifications across cybersecurity, Linux, AI, and job simulations from Cisco, IBM, IIT Madras, Deloitte, Mastercard, and Tata.',
        tags: ['Cisco', 'IBM', 'IIT Madras', 'Forage'],
        runtime: '7 certifications',
        palette: jade,
      },
    ],
  },
  {
    number: 3,
    title: 'Research & Reports',
    period: '2024 – 2025',
    synopsis: 'Research projects that combined technical work with clear documentation.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'DMR Varohraa',
        description: 'Led research and report integration for a disaster management rover concept covering sensors, materials, and rescue workflows.',
        tags: ['Research', 'Robotics', 'Technical Writing'],
        runtime: '2024',
        palette: violet,
      },
      {
        code: 'S03 E02',
        title: 'Project RUENIX',
        description: 'Built a Martian ISRU brick-manufacturing concept and presented it at the ORBITA International Space Tournament, earning International Finalist (Russia).',
        tags: ['ORBITA', 'ISRU', 'International Finalist'],
        runtime: '2025',
        palette: crimson,
      },
    ],
  },
  {
    number: 4,
    title: 'Systems & Security Builds',
    period: '2026',
    synopsis: 'Hands-on projects across C++, Python, browser tools, and security basics.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'The Order Book',
        description: 'Built a C++20 limit order book with 412k orders/sec throughput and microsecond-level latency.',
        tags: ['C++20', 'Low Latency', 'WebSocket'],
        runtime: 'Feb – Mar 2026',
        palette: amber,
      },
      {
        code: 'S04 E02',
        title: 'The Market Model',
        description: 'Implemented an Avellaneda-Stoikov market-making simulation with inventory-aware quoting and PnL telemetry.',
        tags: ['Python', 'NumPy', 'Quant'],
        runtime: 'Apr – May 2026',
        palette: ocean,
      },
      {
        code: 'S04 E03',
        title: 'Tools & Utilities',
        description: 'Built SRM Swift Sign-In, QR File Transfer, Simple Port Scanner, and Caesar Cipher as practical utility projects.',
        tags: ['Chrome Extension', 'Networking', 'Cryptography'],
        runtime: '2026',
        palette: jade,
      },
    ],
  },
  {
    number: 5,
    title: "What's Next",
    period: 'Now streaming',
    synopsis: 'The next arc is still being written.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'Next Chapter',
        description: 'Learning more about cybersecurity, building sharper systems, and keeping writing close to the work.',
        tags: ['Cybersecurity', 'Writing', 'Systems'],
        runtime: 'In progress',
        palette: violet,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'Research highlight', title: 'Project RUENIX', detail: 'International Finalist, Russia (ORBITA)', palette: crimson },
  { label: 'Systems build', title: 'Order Book Engine', detail: '412k orders/sec • 2.4 µs avg latency', palette: amber },
  { label: 'Quant project', title: 'Avellaneda-Stoikov AMM', detail: 'Inventory-aware quoting and PnL telemetry', palette: ocean },
  { label: 'Research lead', title: 'DMR Varohraa', detail: 'Disaster management rover concept', palette: violet },
  { label: 'Academic path', title: 'CSE Cyber Security', detail: 'B.Tech at SRMIST', palette: jade },
  { label: 'Competition record', title: '35+ Gold Medals', detail: 'SOF Olympiads across 5 years', palette: amber },
  { label: 'Global stage', title: 'Spelling Bee', detail: 'Reached international level', palette: crimson },
  { label: 'Browser tool', title: 'SRM Swift Sign-In', detail: 'Manifest V3 Chrome extension', palette: jade },
  { label: 'Security basics', title: 'Port Scanner', detail: 'TCP scanning with sockets and threading', palette: ocean },
  { label: 'Creative side', title: 'Writing & Content', detail: 'Research, reports, and storytelling', palette: violet },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [];

export type ProfileId = 'anshul' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'anshul',
    name: 'Anshul',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Profile, achievements & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • Education & interests', palette: violet },
  journey: { nav: 'Journey', card: 'My Journey', meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`, palette: amber },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Top 10 picks', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Moments', card: 'My Achievements', meta: `${achievements.length} Moments • ${certifications.length} Certifications`, palette: crimson },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Resume • View & download', palette: violet },
};



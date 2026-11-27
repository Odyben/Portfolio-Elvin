/**
 * Every piece of copy and data on the page, carried over unchanged from the previous portfolio. Edit here, not in
 * the components.
 */

export const EMAIL = 'elvinharrizon90@gmail.com'
export const CV = '/ElvinHarrizonBinMBenlyRyxler-Resume.pdf'
export const GITHUB = 'https://github.com/Odyben'

// Simple Icons CDN, tinted per theme by the caller
export const logo = (slug: string, hex = '171412') => `https://cdn.simpleicons.org/${slug}/${hex}`

export const STATS = [
  { value: '3.79', label: 'CGPA, Diploma in IT' },
  { value: '6/6', label: "Semesters on the Dean's List" },
  { value: '5', label: 'Systems shipped, 2025 to 2026' },
  { value: '2', label: 'Gold awards for innovation' }
]

export const STACK = [
  ['laravel', 'Laravel'], ['php', 'PHP'], ['python', 'Python'], ['flask', 'Flask'], ['javascript', 'JavaScript'],
  ['typescript', 'TypeScript'], ['react', 'React'], ['nextdotjs', 'Next.js'], ['nodedotjs', 'Node.js'],
  ['tailwindcss', 'Tailwind CSS'], ['mysql', 'MySQL'], ['mongodb', 'MongoDB'], ['firebase', 'Firebase'],
  ['kotlin', 'Kotlin'], ['openjdk', 'Java'], ['git', 'Git'], ['github', 'GitHub'], ['figma', 'Figma'],
  ['postman', 'Postman'], ['bootstrap', 'Bootstrap'], ['androidstudio', 'Android Studio'], ['intellijidea', 'IntelliJ IDEA']
] as const

export interface Project {
  id: string
  label: string
  eyebrow: string
  title: [string, string]
  chips: { text: string; solid?: boolean }[]
  role: string
  desc: string
  points: string[]
  tech: [string, string][]
  note: string
  shot: { src: string; alt: string; w: number; h: number }
}

export const PROJECTS: Project[] = [
  {
    id: 'vms',
    label: 'Vendor Management',
    eyebrow: '2026, Sarawak Energy',
    title: ['Vendor', 'Management System'],
    chips: [{ text: '2026' }, { text: 'Enterprise' }],
    role: 'Fullstack Developer, full SDLC',
    desc: 'Reads vendor PDFs, extracts the data automatically and turns it into presentation reports. I took it from requirements gathering through to deployment.',
    points: [
      'Automated PDF data extraction with algorithmic parsing',
      'Interface switches between English and Bahasa Melayu',
      'Presentation reports generated with PptxGenJS'
    ],
    tech: [['python', 'Python'], ['flask', 'Flask'], ['javascript', 'JavaScript']],
    note: 'PDF.js, PptxGenJS',
    shot: { src: '/project/opt/vms.webp', alt: 'The Sarawak Energy vendor portal landing page, with the vendor portal sign in', w: 1400, h: 782 }
  },
  {
    id: 'intranet',
    label: 'Intranet Hospital Serian',
    eyebrow: '2026, Hospital Serian',
    title: ['Intranet', 'Hospital Serian'],
    chips: [{ text: '2026' }, { text: 'Healthcare' }],
    role: 'Fullstack Developer',
    desc: 'One portal for hospital staff: internal announcements, official policy documents, digital KKM forms and a searchable staff extension directory.',
    points: [
      'Searchable staff extension directory',
      'Digital repository for KKM forms',
      'Announcements and policy documents in one place'
    ],
    tech: [['laravel', 'Laravel'], ['php', 'PHP'], ['tailwindcss', 'Tailwind CSS'], ['mysql', 'MySQL']],
    note: 'REST API, Blade',
    shot: { src: '/project/opt/intranet.webp', alt: 'The Hospital Serian intranet home page, with navigation for documents, forms and the staff directory', w: 1052, h: 1012 }
  },
  {
    id: 'optical',
    label: 'Optical World',
    eyebrow: '2025, Gold award',
    title: ['Optical', 'World'],
    chips: [{ text: '2025' }, { text: 'Gold award', solid: true }],
    role: 'Fullstack Developer',
    desc: 'A web and mobile store for an optical shop. Customers try frames on virtually, and staff run inventory and sales from an admin panel.',
    points: [
      'AR and AI virtual try-on for frames',
      'Storefront on both web and mobile',
      'Admin panel for inventory and sales'
    ],
    tech: [['php', 'PHP'], ['nodedotjs', 'Node.js'], ['mysql', 'MySQL'], ['tailwindcss', 'Tailwind CSS']],
    note: 'AR try-on',
    shot: { src: '/project/opt/optical-world.webp', alt: 'The Optical World admin dashboard, with revenue, order counts and a sales chart', w: 1197, h: 578 }
  },
  {
    id: 'skbs',
    label: 'SK Bendang Siam',
    eyebrow: '2026, Perak',
    title: ['SK Bendang Siam', 'Web System'],
    chips: [{ text: '2026' }, { text: 'Education' }],
    role: 'Backend Developer, with the school’s developer',
    desc: 'School system with an information hub, a student result portal and an admin dashboard for student and academic data. I built the backend.',
    points: [
      'Student result portal',
      'Admin dashboard for student and academic data',
      'School information hub'
    ],
    tech: [['php', 'PHP'], ['mysql', 'MySQL'], ['javascript', 'JavaScript']],
    note: 'Schema design',
    shot: { src: '/project/opt/sk-bendang-siam.webp', alt: 'The SK Bendang Siam admin dashboard, with counts for administrators, teachers and school modules', w: 1400, h: 697 }
  },
  {
    id: 'cell',
    label: 'Cell Canvas Learning Lab',
    eyebrow: '2025, Politeknik Ungku Omar',
    title: ['Cell Canvas', 'Learning Lab'],
    chips: [{ text: '2025' }, { text: 'Entrepreneurship' }],
    role: 'Co-Innovator and Fullstack Developer',
    desc: 'An interactive learning app for entrepreneurs. The financial planner walks a user through their numbers, then exports the finished plan.',
    points: [
      'Interactive financial planner',
      'Plans export to PDF or JPG',
      'Built across two polytechnics'
    ],
    tech: [['php', 'PHP'], ['javascript', 'JavaScript'], ['tailwindcss', 'Tailwind CSS'], ['bootstrap', 'Bootstrap']],
    note: 'Client-side export',
    shot: { src: '/project/opt/cell-canvas.webp', alt: 'The Cell Canvas landing page, with the interactive Business Model Canvas preview', w: 1400, h: 748 }
  }
]

export type DutyIcon =
  | 'seal' | 'wrench' | 'network' | 'shield' | 'code' | 'zap' | 'database' | 'monitor' | 'cable' | 'users'

export interface Job {
  when: string
  iso: string
  chips: { text: string; solid?: boolean }[]
  title: string
  titleLang?: 'ms'
  translation?: string
  org: string
  now?: boolean
  duties: { icon: DutyIcon; title: string; body: string }[]
}

export const JOBS: Job[] = [
  {
    when: 'Jul 2026 to present',
    iso: '2026-07',
    chips: [{ text: 'Current', solid: true }, { text: 'Contract' }],
    title: 'Penolong Pegawai Teknologi Maklumat',
    titleLang: 'ms',
    translation: 'Assistant IT Officer',
    org: 'Jabatan Kesihatan Negeri Sarawak, Personel MyStep',
    now: true,
    duties: [
      { icon: 'seal', title: 'System and asset maintenance', body: 'Maintain KKM applications such as MPIS and MyWorkspace, and keep technical logs and asset records current.' },
      { icon: 'wrench', title: 'Technical support', body: 'Troubleshoot hardware and software for hospital users so daily operations keep running.' },
      { icon: 'network', title: 'Network and infrastructure', body: 'Monitor and maintain hospital LAN and WAN connectivity and the server room.' },
      { icon: 'shield', title: 'ICT security', body: 'Manage user access control, keep antivirus compliance and run routine data backups.' }
    ]
  },
  {
    when: 'Jan 2026 to May 2026',
    iso: '2026-01',
    chips: [{ text: 'Internship' }],
    title: 'Vendor Development',
    org: 'Sarawak Energy Berhad',
    duties: [
      { icon: 'code', title: 'System development', body: 'Co-developed and optimised the Vendor Management portal, organising digital content and departmental workflows.' },
      { icon: 'zap', title: 'Process automation', body: 'Designed and integrated a chatbot that answers Bumiputera tendering enquiries and speeds up responses.' },
      { icon: 'database', title: 'Database management', body: 'Structured and maintained the databases behind vendor tracking and panel rotation.' }
    ]
  },
  {
    when: 'Mar 2023 to May 2023',
    iso: '2023-03',
    chips: [{ text: 'Internship' }],
    title: 'Computer Technician',
    org: 'Micron Team (Sarawak) Sdn Bhd',
    duties: [
      { icon: 'monitor', title: 'Infrastructure support', body: 'Installed hardware and software, ran preventive maintenance and troubleshot ICT equipment.' },
      { icon: 'cable', title: 'Network management', body: 'Configured local area networks, including structured cabling and router setup.' },
      { icon: 'users', title: 'Client troubleshooting', body: 'Resolved system issues for clients and explained the fixes in plain language.' }
    ]
  }
]

export const SKILLS = {
  backend: {
    title: 'Backend',
    body: 'APIs, business logic and data access. This is the directory search behind the hospital intranet.',
    file: 'DirectoryController.php',
    tags: ['PHP / Laravel', 'Python / Flask', 'Node.js', 'REST API', 'Java', 'Kotlin', 'C++']
  },
  frontend: {
    title: 'Frontend',
    body: 'Responsive interfaces that people use every day, on whatever device they bring.',
    tools: [['javascript', 'JavaScript'], ['typescript', 'TypeScript'], ['react', 'React'], ['nextdotjs', 'Next.js'], ['tailwindcss', 'Tailwind CSS'], ['html5', 'HTML5'], ['css', 'CSS']] as [string, string][],
    tags: ['Accessible markup', 'Design systems', 'Bilingual UI']
  },
  data: {
    title: 'Data',
    body: 'Schemas, pipelines and the reporting that sits on top of them.',
    tools: [['mysql', 'MySQL'], ['mongodb', 'MongoDB'], ['firebase', 'Firebase']] as [string, string][],
    tags: ['Schema design', 'Data pipelines', 'Analytics and mining']
  },
  infra: {
    title: 'Infrastructure',
    body: 'The side most developers skip. I run it daily in a hospital ICT unit.',
    items: [
      { icon: 'network', text: 'LAN and WAN connectivity, structured cabling' },
      { icon: 'server', text: 'Server room monitoring and maintenance' },
      { icon: 'shield', text: 'User access control and antivirus compliance' },
      { icon: 'database', text: 'Routine backups and recovery checks' }
    ],
    tags: ['AWS', 'Router config', 'Asset records']
  },
  tooling: {
    title: 'Tooling',
    body: 'Where the work actually gets done.',
    tools: [
      [null, 'VS Code'], [null, 'Antigravity IDE'], ['git', 'Git'], ['github', 'GitHub'], ['postman', 'Postman'],
      ['figma', 'Figma'], ['androidstudio', 'Android Studio'], ['intellijidea', 'IntelliJ IDEA'],
      ['apachenetbeanside', 'NetBeans'], ['xampp', 'XAMPP']
    ] as [string | null, string][]
  },
  ai: {
    title: 'AI in the workflow',
    body: 'Used daily, and integrated into systems where it earns its place.',
    tools: [
      ['claude', 'Claude'], [null, 'ChatGPT'], ['googlegemini', 'Gemini'], ['notebooklm', 'NotebookLM'],
      ['githubcopilot', 'GitHub Copilot'], ['perplexity', 'Perplexity'], [null, 'Local LLM agents']
    ] as [string | null, string][]
  }
}

// The directory search from the hospital intranet, as typed out in the Backend cell. [class, text] tokens per line.
export const CODE: [string, string][][] = [
  [['c', '// staff extension directory search']],
  [['k', 'public function '], ['f', 'search'], ['', '('], ['f', 'Request '], ['', '$request)']],
  [['', '{']],
  [['', '    $q = $request'], ['', '->'], ['f', 'string'], ['', '('], ['s', "'q'"], ['', ');']],
  [],
  [['', '    '], ['k', 'return '], ['f', 'Staff'], ['', '::'], ['f', 'query'], ['', '()']],
  [['', '        ->'], ['f', 'where'], ['', '('], ['s', "'unit'"], ['', ', '], ['s', "'like'"], ['', ', '], ['s', '"%{$q}%"'], ['', ')']],
  [['', '        ->'], ['f', 'orderBy'], ['', '('], ['s', "'unit'"], ['', ')']],
  [['', '        ->'], ['f', 'paginate'], ['', '(20);']],
  [['', '}']]
]

export const AWARDS = [
  { year: '2026', kind: 'medal', rank: 'Gold Medal', event: 'iNEXTECH 2025', body: '3rd International Next-Generation Innovation and Technology Exposition, UiTM Cawangan Melaka' },
  { year: '2025', kind: 'medal', rank: 'Gold Award', event: 'POLIKU Research and Innovation Exhibition', body: 'For Optical World, Politeknik Kuching Sarawak' },
  { year: '2024', kind: 'trophy', rank: 'Champion', event: 'Web Technology Competition', body: 'Politeknik Kuching Sarawak' },
  { year: '2022', kind: 'medal', rank: 'Second Place', event: 'JomLaunch Youth Innovation', body: 'Web Development, Dewan Perniagaan Melayu Malaysia, Kuala Lumpur' },
  { year: '2023, 2025', kind: 'certificate', rank: '', event: 'WorldSkills Malaysia Sarawak', body: 'Competitor, Web Technology category, MIETD Sarawak' }
] as const

export interface Cert {
  file: string
  group: 'nvidia' | 'uol' | 'google' | 'ibm' | 'hp'
  logo?: string
  seal?: string
  issuer: string
  via?: string
  title: string
  date: string
  iso: string
  verify?: string
  verifyOn?: string
  id?: string
  idLabel?: string
  note?: string
  w: number
  h: number
}

export const CERTS: Cert[] = [
  { file: 'nvidia-ai-infrastructure', group: 'nvidia', logo: 'nvidia', issuer: 'NVIDIA', via: 'Coursera',
    title: 'AI Infrastructure and Operations Fundamentals', date: '9 Jul 2026', iso: '2026-07-09',
    verify: 'https://coursera.org/verify/ZM5AXFJ7N99J', verifyOn: 'Coursera', w: 1122, h: 863 },
  { file: 'uol-managing-technology-projects', group: 'uol', seal: 'UoL', issuer: 'University of London', via: 'Coursera',
    title: 'Managing Technology Projects for Business Success', date: '24 Jun 2026', iso: '2026-06-24',
    verify: 'https://coursera.org/verify/HTTXGVZH5B1X', verifyOn: 'Coursera', w: 1065, h: 827 },
  { file: 'google-ux-design', group: 'google', logo: 'google', issuer: 'Google', via: 'Coursera',
    title: 'Foundations of User Experience (UX) Design', date: '27 Dec 2025', iso: '2025-12-27',
    verify: 'https://coursera.org/verify/1XY60LQZGCXS', verifyOn: 'Coursera', w: 1069, h: 824 },
  { file: 'ibm-web-development-fundamentals', group: 'ibm', seal: 'IBM', issuer: 'IBM SkillsBuild',
    title: 'Web Development Fundamentals', date: '9 Jun 2026', iso: '2026-06-09',
    verify: 'https://www.credly.com/badges/9feca5bb-174b-4b1b-8e37-41c8e4312dca', verifyOn: 'Credly', w: 1065, h: 800 },
  { file: 'google-gemini-certified-student', group: 'google', logo: 'google', issuer: 'Google for Education',
    title: 'Gemini Certified Student (University)', date: '7 Jun 2026', iso: '2026-06-07',
    note: 'Valid to Jun 2029', w: 1060, h: 823 },
  { file: 'hp-ai-for-business-professionals', group: 'hp', logo: 'hp', issuer: 'HP LIFE', via: 'HP Foundation',
    title: 'AI for Business Professionals', date: '7 Jun 2026', iso: '2026-06-07',
    id: 'fc10940e-fed0-4353-8e46-42594385e32b', idLabel: 'serial number', w: 1217, h: 862 },
  { file: 'ibm-customer-engagement-fundamentals', group: 'ibm', seal: 'IBM', issuer: 'IBM SkillsBuild',
    title: 'Customer Engagement Fundamentals', date: '10 Jun 2026', iso: '2026-06-10',
    verify: 'https://www.credly.com/badges/af05a1b1-4905-4c2c-862d-27a42aa1e3d6', verifyOn: 'Credly', w: 1116, h: 838 },
  { file: 'ibm-software-engineering-coding', group: 'ibm', seal: 'IBM', issuer: 'IBM SkillsBuild',
    title: 'Software Engineering and Coding', date: '10 Jun 2026', iso: '2026-06-10',
    id: 'ALM-COURSE_3822995', idLabel: 'course ID', w: 1155, h: 711 },
  { file: 'ibm-software-engineering-reliability', group: 'ibm', seal: 'IBM', issuer: 'IBM SkillsBuild',
    title: 'Apply Software Engineering Principles to Drive Reliability', date: '10 Jun 2026', iso: '2026-06-10',
    id: 'ISG-C110062G', idLabel: 'course ID', w: 1151, h: 706 },
  { file: 'ibm-agile-methodology', group: 'ibm', seal: 'IBM', issuer: 'IBM SkillsBuild', via: 'Codecademy',
    title: 'Software Development Methodology: What is Agile?', date: '10 Jun 2026', iso: '2026-06-10',
    id: 'URL-GZZKPAOXHXS', idLabel: 'course ID', w: 1155, h: 710 },
  { file: 'hp-data-science-analytics', group: 'hp', logo: 'hp', issuer: 'HP LIFE', via: 'HP Foundation',
    title: 'Data Science and Analytics', date: '7 Jun 2026', iso: '2026-06-07',
    id: 'f31553ab-3e5a-43f1-b58c-d40305408ca0', idLabel: 'serial number', w: 1218, h: 863 },
  { file: 'hp-critical-thinking-ai-era', group: 'hp', logo: 'hp', issuer: 'HP LIFE', via: 'HP Foundation',
    title: 'Critical Thinking in the AI Era', date: '7 Jun 2026', iso: '2026-06-07',
    id: '0dde7974-5001-48a6-8146-2580791104ac', idLabel: 'serial number', w: 1164, h: 822 }
]

export const CERT_GROUPS = [
  ['all', 'All'], ['nvidia', 'NVIDIA'], ['google', 'Google'], ['uol', 'Univ. of London'], ['ibm', 'IBM SkillsBuild'], ['hp', 'HP LIFE']
] as const

export const ABOUT = {
  lead: 'I work on both sides of IT.',
  leadTail: 'The code that runs a system, and the network it runs on.',
  body: [
    'I build full-stack web systems, mostly Laravel or Flask on MySQL. Those include an intranet for Hospital Serian, a vendor management system with automated PDF extraction, and a school system built together with a developer in Perak.',
    'I also work hands-on with infrastructure. I have configured LANs and routers, and today I support users, networks and the server room in hospital ICT operations. So I think about how a system gets deployed, secured and supported, not only how it looks.',
    "I finished my Diploma in Information Technology at Politeknik Kuching Sarawak on the Dean's List in all six semesters, and I am now looking for an IT role around Kuching or Sri Aman."
  ],
  education: [
    { title: 'Diploma in Information Technology (Digital)', when: 'May 2026', iso: '2026-05', where: 'Politeknik Kuching Sarawak', cgpa: '3.79 CGPA', dean: "Dean's List in all six semesters" },
    { title: 'Certificate in Information Technology', when: 'Jul 2023', iso: '2023-07', where: 'Kolej Komuniti Mas Gading', cgpa: '3.58 CGPA' }
  ],
  languages: [
    { name: 'Malay', level: 'Excellent' },
    { name: 'Iban', level: 'Excellent' },
    { name: 'English', level: 'Good' }
  ]
}

// The gallery: eight photos and one clip, caption-free by the owner's request. `area` places each in the grid.
export const GALLERY = [
  { kind: 'photo', area: 'g-a', full: '/blog/photo-01.webp', sm: '/blog/photo-01-sm.webp', w: 1080, h: 608, sw: 640, sh: 360, sizes: '(max-width: 640px) 100vw, 800px' },
  { kind: 'photo', area: 'g-b', full: '/blog/photo-02.webp', sm: '/blog/photo-02-sm.webp', w: 1080, h: 498, sw: 640, sh: 295, sizes: '(max-width: 640px) 100vw, 800px' },
  { kind: 'clip', area: 'g-v' },
  { kind: 'photo', area: 'g-p', full: '/blog/photo-03.webp', sm: '/blog/photo-03-sm.webp', w: 810, h: 1080, sw: 480, sh: 640, sizes: '(max-width: 640px) 50vw, 300px' },
  { kind: 'photo', area: 'g-p', full: '/blog/photo-04.webp', sm: '/blog/photo-04-sm.webp', w: 810, h: 1080, sw: 480, sh: 640, sizes: '(max-width: 640px) 50vw, 300px' },
  { kind: 'photo', area: 'g-p', full: '/blog/photo-05.webp', sm: '/blog/photo-05-sm.webp', w: 810, h: 1080, sw: 480, sh: 640, sizes: '(max-width: 640px) 50vw, 300px' },
  { kind: 'photo', area: 'g-p', full: '/blog/photo-06.webp', sm: '/blog/photo-06-sm.webp', w: 810, h: 1080, sw: 480, sh: 640, sizes: '(max-width: 640px) 50vw, 300px' },
  { kind: 'photo', area: 'g-c', full: '/blog/photo-07.webp', sm: '/blog/photo-07-sm.webp', w: 810, h: 1080, sw: 480, sh: 640, sizes: '(max-width: 640px) 50vw, 400px' },
  { kind: 'photo', area: 'g-d', full: '/blog/photo-08.webp', sm: '/blog/photo-08-sm.webp', w: 1080, h: 810, sw: 640, sh: 480, sizes: '(max-width: 640px) 100vw, 800px' }
] as const

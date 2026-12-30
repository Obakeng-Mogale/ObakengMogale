export type Project = {
  title: string
  description: string
  url?: string
  stack: string[]
  visualLabel: string
}

export type Experience = {
  organization: string
  role: string
  dates: string
  highlights: string[]
}

export type Education = {
  institution: string
  qualification: string
  dates: string
  location: string
  details: string
}

export const profile = {
  name: 'Obakeng Mogale',
  intro:
    'Final-year Computer Science student at Stellenbosch University. I build software across systems programming and machine learning.',
  githubUrl: 'https://github.com/Obakeng-Mogale',
  linkedinUrl: 'https://linkedin.com/in/obakeng-mogale',
  email: 'mogaleobakeng68@gmail.com',
}

export const experience: Experience[] = [
  {
    organization: 'Stellenbosch University',
    role: 'Research Assistant · Generative Music',
    dates: '2026 – Present',
    highlights: [
      'Researching sequence models and tokenization for generative music.',
    ],
  },
  {
    organization: 'Stellenbosch University',
    role: 'Teaching Assistant · Computer Science & Mathematics',
    dates: '2026',
    highlights: [
      'Taught systems programming, computer architecture, formal proofs, and linear algebra.',
    ],
  },
  {
    organization: 'Private Academic Tutor',
    role: 'Grade 12 Mathematics Tutor',
    dates: '2024',
    highlights: [
      'Tutored mathematics with an emphasis on logic and problem-solving.',
    ],
  },
]

export const projects: Project[] = [
  {
    title: 'Real-Time Telecom Rewards Engine',
    description:
      'Built a live rewards engine using event-driven rules and low-latency triggers.',
    stack: ['Event-driven systems', 'Web deployment'],
    visualLabel: 'EVENT-DRIVEN SYSTEMS',
  },
  {
    title: 'Neural Network from Scratch',
    description:
      'Implemented a multi-layer perceptron, backpropagation, SGD, and momentum in NumPy.',
    stack: ['Python', 'NumPy', 'Machine learning'],
    visualLabel: 'MACHINE LEARNING',
  },
  {
    title: 'WISTL Language Compiler',
    description:
      'Created an LL(1) compiler for the JVM with parsing, type checking, and bytecode generation.',
    stack: ['C', 'Compiler design', 'JVM'],
    visualLabel: 'LANGUAGES & COMPILERS',
  },
  {
    title: 'LaunchLab Hackathons',
    description:
      'Prototyped health-tech and cloud tools into full-stack hackathon MVPs.',
    stack: ['Full-stack', 'Rapid prototyping', '2024–2025'],
    visualLabel: 'RAPID PROTOTYPING',
  },
]

export const skillGroups = [
  {
    category: 'Languages',
    skills: ['C', 'C++', 'Java', 'Python', 'x86 Assembly (NASM)', 'JavaScript', 'SQL'],
  },
  {
    category: 'Frameworks & libraries',
    skills: ['NumPy', 'TensorFlow / Keras', 'scikit-learn', 'Flask', 'OpenMP', 'MPI'],
  },
  {
    category: 'Tools & systems',
    skills: ['Linux', 'Git & GitHub', 'GDB', 'Valgrind', 'NoSQL', 'Neovim'],
  },
  {
    category: 'Focus areas',
    skills: ['Systems programming', 'Compiler design', 'Concurrency', 'Computer architecture', 'Machine learning'],
  },
]

export const education: Education[] = [
  {
    institution: 'Stellenbosch University',
    qualification: 'BSc Computer Science · Focal area: Data Science',
    dates: 'Jan 2024 – Dec 2026 (Expected)',
    location: 'Stellenbosch, South Africa',
    details: 'Focus: data science, algorithms, systems, and machine learning.',
  },
  {
    institution: 'The Way Christian School',
    qualification: 'National Senior Certificate (NSC)',
    dates: 'Jan 2019 – Dec 2023',
    location: 'Pretoria, South Africa',
    details: 'Cum Laude Leadership Program.',
  },
]

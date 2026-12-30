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
  location: string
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
  role: 'Computer Science · Data Science',
  location: 'Stellenbosch, South Africa',
  intro:
    'Final-year Computer Science student at Stellenbosch University focused on Data Science and systems-level programming. I enjoy building high-performance software from first principles.',
  githubUrl: 'https://github.com/Obakeng-Mogale',
  linkedinUrl: 'https://linkedin.com/in/obakeng-mogale',
  email: 'mogaleobakeng68@gmail.com',
}

export const experience: Experience[] = [
  {
    organization: 'Stellenbosch University',
    role: 'Undergraduate Research Assistant · Generative Music Modeling',
    dates: '2026 – Present',
    location: 'Stellenbosch, South Africa',
    highlights: [
      'Investigating neural sequence architectures and symbolic tokenization strategies for algorithmic music generation.',
      'Designing preprocessing pipelines and evaluating how well deep learning models retain harmonic and rhythmic structure.',
    ],
  },
  {
    organization: 'Stellenbosch University',
    role: 'Teaching Assistant · Computer Science 244 & Mathematics 244',
    dates: '2026',
    location: 'Stellenbosch, South Africa',
    highlights: [
      'Led practical sessions and mentored students in computer architecture, memory management, assembly, and systems programming.',
      'Facilitated Mathematics 244 tutorials covering formal proofs, real analysis, and linear algebra.',
    ],
  },
  {
    organization: 'Private Academic Tutor',
    role: 'Grade 12 Mathematics Tutor',
    dates: '2024',
    location: 'Stellenbosch, South Africa',
    highlights: [
      'Created tailored lesson plans focused on formal logic and analytical problem-solving for matric exam preparation.',
    ],
  },
]

export const projects: Project[] = [
  {
    title: 'Real-Time Telecom Rewards Engine',
    description:
      'Collaborated on a live web-based rewards engine for Spatial Edge, modeling automated SMS and mobile-data rewards with event-driven rules and low-latency triggers.',
    stack: ['Team of 6', 'Event-driven systems', 'Web deployment'],
    visualLabel: 'EVENT-DRIVEN SYSTEMS',
  },
  {
    title: 'Neural Network from Scratch',
    description:
      'Built a modular multi-layer perceptron using NumPy, implementing backpropagation, SGD, momentum, and learning-rate decay without a high-level ML framework.',
    stack: ['Python', 'NumPy', 'Machine learning'],
    visualLabel: 'MACHINE LEARNING',
  },
  {
    title: 'WISTL Language Compiler',
    description:
      'Designed an LL(1) compiler targeting the JVM, with custom lexical analysis, recursive-descent parsing, type checking, and bytecode generation.',
    stack: ['C', 'Compiler design', 'JVM'],
    visualLabel: 'LANGUAGES & COMPILERS',
  },
  {
    title: 'LaunchLab Hackathons',
    description:
      'Prototyped health-tech and cloud-scalability solutions, taking ideas to functional full-stack MVPs during two consecutive 48-hour hackathons.',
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
    details:
      'Relevant coursework: Data Structures, Algorithms, Systems Programming, Computer Architecture, Real Analysis, Linear Algebra, Statistical Inference, and Machine Learning.',
  },
  {
    institution: 'The Way Christian School',
    qualification: 'National Senior Certificate (NSC)',
    dates: 'Jan 2019 – Dec 2023',
    location: 'Pretoria, South Africa',
    details: 'Cum Laude Leadership Program, 2023.',
  },
]

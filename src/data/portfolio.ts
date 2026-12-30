export type ProjectLink = {
  label: string
  href: string
}

export type Project = {
  title: string
  context: string
  role: string
  tags: string[]
  links?: ProjectLink[]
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
  details: string
}

export const profile = {
  name: 'Obakeng Mogale',
  role: 'Computer Science · Data Science',
  location: 'Stellenbosch, Western Cape',
  bio:
    'Final-year Computer Science student at Stellenbosch University specializing in Data Science and systems-level programming. Experienced in teaching computer architecture and pure mathematics, building real-time backend engines, and researching generative sequence models. Passionate about architecting high-performance software from first principles.',
  githubUrl: 'https://github.com/Obakeng-Mogale',
  linkedinUrl: 'https://linkedin.com/in/obakeng-mogale',
  email: 'mogaleobakeng68@gmail.com',
}

export const experience: Experience[] = [
  {
    organization: 'Stellenbosch University',
    role: 'Undergraduate Research Assistant · Generative Music Modeling',
    dates: '2026—present',
    highlights: [
      'Investigating neural sequence architectures and symbolic tokenization for algorithmic music.',
      'Building preprocessing pipelines and evaluating harmonic and rhythmic structure retention.',
    ],
  },
  {
    organization: 'Stellenbosch University',
    role: 'Teaching Assistant · Computer Science 244 & Mathematics 244',
    dates: '2026',
    highlights: [
      'Led labs in computer architecture, memory management, assembly, and systems programming.',
      'Tutored formal proofs, real analysis, and linear algebra.',
    ],
  },
  {
    organization: 'Private Academic Tutor',
    role: 'Grade 12 Mathematics',
    dates: '2024',
    highlights: [
      'Prepared students through lessons in formal logic and analytical problem-solving.',
    ],
  },
]

export const projects: Project[] = [
  {
    title: 'Real-Time Telecom Rewards Engine',
    context:
      'For Spatial Edge, a live web app recreating Cell C’s automated SMS and mobile-data rewards flow.',
    role:
      'On a six-person team, worked on event-driven rule evaluation, low-latency triggers, and the user interface.',
    tags: ['Backend', 'Event-driven systems', 'Web'],
  },
  {
    title: 'Neural Network from Scratch',
    context:
      'A modular multilayer perceptron built entirely in NumPy, with a test client for MNIST predictions.',
    role:
      'Implemented backpropagation, SGD, momentum, and learning-rate decay without a high-level ML framework.',
    tags: ['Python', 'NumPy', 'Machine learning'],
    links: [
      {
        label: 'Source on GitHub',
        href: 'https://github.com/Obakeng-Mogale/neural-network-from-scratch',
      },
    ],
  },
  {
    title: 'WISTL Language Compiler',
    context: 'An LL(1) compiler for WISTL that targets the Java Virtual Machine.',
    role:
      'Built lexical analysis, recursive-descent parsing, type checking, and bytecode generation; passed all integration tests.',
    tags: ['C', 'Compiler design', 'JVM'],
  },
  {
    title: 'LaunchLab Hackathons',
    context:
      'Two 48-hour events focused on health-tech and cloud scalability.',
    role: 'Prototyped and deployed functional full-stack MVPs with the teams.',
    tags: ['Health-tech', 'Cloud scalability', '2024—2025'],
    links: [
      {
        label: 'Hackathon repository',
        href: 'https://github.com/Obakeng-Mogale/hackathon',
      },
    ],
  },
]

export const skillGroups = [
  {
    category: 'Languages',
    skills: ['C', 'C++', 'Java', 'Python', 'x86 Assembly (NASM)', 'JavaScript', 'SQL'],
  },
  {
    category: 'Libraries & frameworks',
    skills: ['NumPy', 'TensorFlow / Keras', 'scikit-learn', 'Flask', 'OpenMP', 'MPI'],
  },
  {
    category: 'Tools',
    skills: ['Linux', 'Git / GitHub', 'GDB', 'Valgrind', 'NoSQL', 'Neovim'],
  },
]

export const education: Education[] = [
  {
    institution: 'Stellenbosch University',
    qualification: 'BSc Computer Science · Data Science',
    dates: '2024—2026 (expected)',
    details:
      'Coursework includes algorithms, systems programming, computer architecture, statistics, and machine learning.',
  },
  {
    institution: 'The Way Christian School',
    qualification: 'National Senior Certificate',
    dates: '2019—2023',
    details: 'Cum Laude Leadership Program.',
  },
]

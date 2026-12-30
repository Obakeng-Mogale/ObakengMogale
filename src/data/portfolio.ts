export type Project = {
  slug: string
  title: string
  description: string
}

export const profile = {
  name: 'Obakeng Mogale',
  bio:
    'I graduated with a BSc in Computer Science (Data Science) from Stellenbosch University and will enter BSc Honours in 2027.',
  location: 'Stellenbosch, Western Cape',
  githubUrl: 'https://github.com/Obakeng-Mogale',
  linkedinUrl: 'https://linkedin.com/in/obakeng-mogale',
  email: 'mogaleobakeng68@gmail.com',
}

export const projects: Project[] = [
  {
    slug: 'tok-bench',
    title: 'tok_bench',
    description: 'MIDI tokenization and DFA audits.',
  },
  {
    slug: 'wistl',
    title: 'WISTL JVM compiler',
    description: 'An LL(1) compiler for WISTL targeting the Java Virtual Machine.',
  },
  {
    slug: 'spat-2',
    title: 'SPAT-2',
    description: 'An architecture and engineering summary of SPAT-2.',
  },
]

export const focusAreas = [
  {
    label: 'Languages',
    value: 'Python, C/C++, Java, TypeScript and React',
  },
  {
    label: 'Fields',
    value: 'Systems, machine learning, formal methods',
  },
]

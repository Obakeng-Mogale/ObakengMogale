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
    description:
      'A research workbench for MIDI symbolic tokenization. It pairs tokenizer experiments with DFA audits to inspect how musical sequences are encoded.',
  },
  {
    slug: 'wistl',
    title: 'WISTL JVM compiler',
    description:
      'An LL(1) compiler written in C and targeting the JVM. Its full pipeline covers custom lexical analysis, recursive-descent parsing, type checking, and bytecode generation; all integration tests passed.',
  },
  {
    slug: 'spat-2',
    title: 'SPAT-2',
    description:
      "A five-month, six-person engineering project to model Cell C's automated SMS and mobile-data rewards flow. The architecture includes event-driven rule evaluation, low-latency triggers, and a user-facing web interface.",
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

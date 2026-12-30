import type { Project } from '../data/portfolio'

type ProjectCardProps = {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <ul className="project-stack">
        {project.stack.map((item) => <li key={item}>{item}</li>)}
      </ul>
      {project.url && (
        <a href={project.url} target="_blank" rel="noreferrer">
          View project <span aria-hidden="true">↗</span>
        </a>
      )}
    </article>
  )
}

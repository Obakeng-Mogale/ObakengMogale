import { useRef, useState } from 'react'
import type { Project } from '../data/portfolio'

type ProjectSliderProps = {
  projects: Project[]
}

export function ProjectSlider({ projects }: ProjectSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const touchStartX = useRef<number | null>(null)

  if (projects.length === 0) {
    return null
  }

  const activeProject = projects[activeIndex]
  const finishSwipe = (endX: number) => {
    if (touchStartX.current === null) {
      return
    }

    const distance = endX - touchStartX.current
    if (Math.abs(distance) > 45) {
      setActiveIndex((index) => (
        distance < 0
          ? Math.min(projects.length - 1, index + 1)
          : Math.max(0, index - 1)
      ))
    }

    touchStartX.current = null
  }

  return (
    <div className="project-slider" role="region" aria-label="Selected projects">
      <div
        className="project-slider-window"
        onTouchCancel={() => { touchStartX.current = null }}
        onTouchEnd={(event) => {
          const endX = event.changedTouches[0]?.clientX
          if (endX !== undefined) finishSwipe(endX)
        }}
        onTouchStart={(event) => {
          touchStartX.current = event.touches[0]?.clientX ?? null
        }}
      >
        <div
          className="project-slider-track"
          style={{ transform: `translateX(-${activeIndex * 100}%)` }}
        >
          {projects.map((project, index) => (
            <article
              className="project-slide"
              key={project.title}
              aria-hidden={index !== activeIndex}
              inert={index !== activeIndex}
            >
              <div className="project-visual" data-variant={index % 4}>
                <span className="project-visual-index">{String(index + 1).padStart(2, '0')}</span>
                <span className="project-visual-label">{project.visualLabel}</span>
                <span className="project-visual-orbit" aria-hidden="true" />
                <span className="project-visual-core" aria-hidden="true" />
                <span className="project-visual-caption">OBAKENG / PROJECTS</span>
              </div>
              <div className="project-slide-content">
                <p className="project-slide-kicker">
                  PROJECT {String(index + 1).padStart(2, '0')}
                </p>
                <h3>{project.title}</h3>
                <p className="project-slide-description">{project.description}</p>
                <ul className="project-stack" aria-label="Technologies and focus">
                  {project.stack.map((item) => <li key={item}>{item}</li>)}
                </ul>
                {project.url && (
                  <a className="project-slide-link" href={project.url} target="_blank" rel="noreferrer">
                    View project <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className="project-slider-controls">
        <div className="project-slider-pagination" aria-label="Choose a project">
          {projects.map((project, index) => (
            <button
              aria-label={`Go to project ${index + 1}: ${project.title}`}
              aria-current={index === activeIndex ? 'true' : undefined}
              className={index === activeIndex ? 'is-active' : ''}
              key={project.title}
              onClick={() => setActiveIndex(index)}
              type="button"
            />
          ))}
        </div>
        <p className="project-slider-count" aria-live="polite">
          {String(activeIndex + 1).padStart(2, '0')} <span>/</span> {String(projects.length).padStart(2, '0')}
          <span className="project-slider-current-title"> · {activeProject.title}</span>
        </p>
        <div className="project-slider-arrows">
          <button
            aria-label="Previous project"
            disabled={activeIndex === 0}
            onClick={() => setActiveIndex((index) => Math.max(0, index - 1))}
            type="button"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            aria-label="Next project"
            disabled={activeIndex === projects.length - 1}
            onClick={() => setActiveIndex((index) => Math.min(projects.length - 1, index + 1))}
            type="button"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  )
}

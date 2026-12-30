import { useCallback, useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, TouchEvent } from 'react'
import type { Project } from '../data/portfolio'

type ProjectCarouselProps = {
  projects: Project[]
}

export function ProjectCarousel({ projects }: ProjectCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState<'next' | 'previous'>('next')
  const windowRef = useRef<HTMLDivElement>(null)
  const touchStartX = useRef<number | null>(null)
  const lastWheelAt = useRef(Number.NEGATIVE_INFINITY)
  const moveBy = useCallback((step: number) => {
    setDirection(step > 0 ? 'next' : 'previous')
    setActiveIndex((index) => (index + step + projects.length) % projects.length)
  }, [projects.length])

  useEffect(() => {
    const carouselWindow = windowRef.current
    if (!carouselWindow || projects.length < 2) return

    const handleWheel = (event: WheelEvent) => {
      if (event.ctrlKey || Math.abs(event.deltaY) < 18) return

      event.preventDefault()
      const now = performance.now()
      if (now - lastWheelAt.current < 520) return

      lastWheelAt.current = now
      moveBy(event.deltaY > 0 ? 1 : -1)
    }

    carouselWindow.addEventListener('wheel', handleWheel, { passive: false })
    return () => carouselWindow.removeEventListener('wheel', handleWheel)
  }, [moveBy, projects.length])

  if (projects.length === 0) return null

  const goTo = (index: number) => {
    if (index === activeIndex) return
    setDirection(index > activeIndex ? 'next' : 'previous')
    setActiveIndex(index)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      moveBy(1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      moveBy(-1)
    }
  }

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return

    const endX = event.changedTouches[0]?.clientX
    if (endX !== undefined) {
      const distance = endX - touchStartX.current
      if (Math.abs(distance) > 45) moveBy(distance < 0 ? 1 : -1)
    }
    touchStartX.current = null
  }

  const activeProject = projects[activeIndex]

  return (
    <div
      className="project-carousel"
      role="region"
      aria-label="Selected projects"
      aria-roledescription="carousel"
    >
      <div
        className="project-carousel-window"
        ref={windowRef}
        onKeyDown={handleKeyDown}
        onTouchCancel={() => { touchStartX.current = null }}
        onTouchEnd={handleTouchEnd}
        onTouchStart={(event) => {
          touchStartX.current = event.touches[0]?.clientX ?? null
        }}
        tabIndex={0}
      >
        {projects.map((project, index) => (
          <article
            aria-hidden={index !== activeIndex}
            aria-label={`${index + 1} of ${projects.length}: ${project.title}`}
            aria-roledescription="slide"
            className={index === activeIndex ? 'project-slide is-active' : 'project-slide'}
            data-direction={direction}
            inert={index !== activeIndex}
            key={project.slug}
            role="group"
          >
            <div className="project-slide-title">
              <h3>
                {project.slug === 'tok-bench' ? <code>{project.title}</code> : project.title}
              </h3>
            </div>
            <div className="project-slide-copy">
              <p>{project.description}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="project-carousel-controls">
        <div className="project-pagination" role="group" aria-label="Choose a project">
          {projects.map((project, index) => (
            <button
              aria-current={index === activeIndex ? 'true' : undefined}
              aria-label={`Go to ${project.title}`}
              className={index === activeIndex ? 'is-active' : ''}
              key={project.slug}
              onClick={() => goTo(index)}
              type="button"
            />
          ))}
        </div>
        <p className="project-scroll-hint">Scroll over the card to browse</p>
        <div className="project-carousel-arrows">
          <button aria-label="Previous project" onClick={() => moveBy(-1)} type="button">
            ←
          </button>
          <button aria-label="Next project" onClick={() => moveBy(1)} type="button">
            →
          </button>
        </div>
      </div>
      <span className="visually-hidden" aria-live="polite" aria-atomic="true">
        {activeProject.title}
      </span>
    </div>
  )
}

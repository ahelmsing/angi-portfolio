import { useEffect, useRef, useState } from 'react'
import type { PortfolioSection } from '../../data/portfolioSections'
import HarmonyFoodsCaseStudy from '../HarmonyFoodsCaseStudy/HarmonyFoodsCaseStudy'
import './InteractiveProjects.css'

type InteractiveProjectsProps = {
  section: PortfolioSection
  onReturnToGrid: () => void
}

type ExpandedProject = 'harmony-foods' | 'escape-room' | null

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches)

    mediaQuery.addEventListener('change', updatePreference)
    return () => mediaQuery.removeEventListener('change', updatePreference)
  }, [])

  return prefersReducedMotion
}

function InteractiveProjects({
  section,
  onReturnToGrid,
}: InteractiveProjectsProps) {
  const [expandedProject, setExpandedProject] =
    useState<ExpandedProject>(null)
  const expandedContentRef = useRef<HTMLDivElement>(null)
  const prefersReducedMotion = usePrefersReducedMotion()

  const revealProject = (project: Exclude<ExpandedProject, null>) => {
    setExpandedProject(project)

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        expandedContentRef.current?.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        })
      })
    })
  }

  const closeExpandedProject = () => {
    setExpandedProject(null)
    onReturnToGrid()
  }

  return (
    <>
      <header className="section-gallery__header">
        <h1>{section.title}</h1>
        <p>{section.intro}</p>
      </header>

      <div className="interactive-projects__grid">
        {section.projects.map((project) => (
          <article className="interactive-project-card" key={project.title}>
            {project.video ? (
              <video
                className="interactive-project-card__media"
                src={project.video}
                muted
                loop
                playsInline
                preload="metadata"
                autoPlay={!prefersReducedMotion}
                aria-label="Muted preview of the Escape Room Cave Project"
              />
            ) : (
              <img
                className="interactive-project-card__media"
                src={project.image}
                alt={project.imageAlt ?? ''}
              />
            )}

            <div className="interactive-project-card__body">
              <h2>{project.title}</h2>
              <p className="interactive-project-card__category">
                {project.category}
              </p>
              <p className="interactive-project-card__description">
                {project.description}
              </p>

              <div className="interactive-project-card__actions">
                {project.title === 'Harmony Foods' && (
                  <>
                    <button
                      type="button"
                      aria-expanded={expandedProject === 'harmony-foods'}
                      aria-controls="harmony-foods-case-study"
                      onClick={() => revealProject('harmony-foods')}
                    >
                      View Case Study
                    </button>
                    <a
                      href="https://ahelmsing.github.io/angihelmsing.com/harmony-foods-site/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Visit Website
                    </a>
                  </>
                )}

                {project.title === 'Wine Tasting App' && (
                  <a
                    href="https://wine-tasting-app-five.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open Wine App
                  </a>
                )}

                {project.title === 'Escape Room Cave Project' && (
                  <button
                    type="button"
                    aria-expanded={expandedProject === 'escape-room'}
                    aria-controls="escape-room-project"
                    onClick={() => revealProject('escape-room')}
                  >
                    Watch Project
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div ref={expandedContentRef} className="interactive-projects__expanded">
        {expandedProject === 'harmony-foods' && (
          <div id="harmony-foods-case-study">
            <HarmonyFoodsCaseStudy onBack={closeExpandedProject} />
          </div>
        )}

        {expandedProject === 'escape-room' && (
          <section
            className="interactive-projects__video-project"
            id="escape-room-project"
            aria-labelledby="escape-room-project-heading"
          >
            <button
              className="case-study__back"
              type="button"
              aria-label="Back to Interactive projects"
              onClick={closeExpandedProject}
            >
              ←
            </button>
            <h2 id="escape-room-project-heading">Escape Room Cave Project</h2>
            <video
              src={section.projects.find((project) => project.video)?.video}
              controls
              autoPlay={!prefersReducedMotion}
              playsInline
              preload="metadata"
              aria-label="Escape Room Cave Project video"
            />
          </section>
        )}
      </div>
    </>
  )
}

export default InteractiveProjects

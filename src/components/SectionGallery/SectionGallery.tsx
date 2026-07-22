import { useRef, useState } from 'react'
import type { PortfolioSection } from '../../data/portfolioSections'
import BrandingProjects from '../BrandingProjects/BrandingProjects'
import CampaignProjects from '../CampaignProjects/CampaignProjects'
import CiderCaseStudy from '../CiderCaseStudy/CiderCaseStudy'
import EasleyCaseStudy from '../EasleyCaseStudy/EasleyCaseStudy'
import InteractiveProjects from '../InteractiveProjects/InteractiveProjects'
import MedalCaseStudy from '../MedalCaseStudy/MedalCaseStudy'
import MotionCaseStudy from '../MotionCaseStudy/MotionCaseStudy'
import SplashscatoCaseStudy from '../SplashscatoCaseStudy/SplashscatoCaseStudy'
import './SectionGallery.css'

type SectionGalleryProps = {
  section: PortfolioSection
  isVisible: boolean
}

type ProjectCardContentProps = {
  project: PortfolioSection['projects'][number]
}

function ProjectCardContent({ project }: ProjectCardContentProps) {
  return (
    <>
      {project.image ? (
        <img
          className="project-card__media"
          src={project.image}
          alt={project.imageAlt ?? ''}
        />
      ) : (
        <span className="project-card__media" aria-hidden="true" />
      )}
      <span className="project-card__title">{project.title}</span>
      {project.subtitle && (
        <span className="project-card__subtitle">{project.subtitle}</span>
      )}
      <span className="project-card__description">{project.description}</span>
      <span className="project-card__action">View Project →</span>
    </>
  )
}

function SectionGallery({ section, isVisible }: SectionGalleryProps) {
  const [activeProject, setActiveProject] = useState<string | null>(null)
  const galleryRef = useRef<HTMLElement>(null)

  const showProject = (projectTitle: string) => {
    if (
      projectTitle !== 'Splashscato' &&
      projectTitle !== 'Easley 250th Anniversary' &&
      projectTitle !== 'Cider Label and Carrier' &&
      projectTitle !== '11 Years of Medal Design' &&
      projectTitle !== 'Motion'
    ) {
      return
    }

    setActiveProject(projectTitle)
    galleryRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const showProjectGrid = () => {
    setActiveProject(null)
    galleryRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section
      ref={galleryRef}
      className={`section-gallery${isVisible ? ' section-gallery--visible' : ''}`}
      aria-hidden={!isVisible}
    >
      {section.title === 'Interactive' ? (
        <InteractiveProjects
          section={section}
          onReturnToGrid={() =>
            galleryRef.current?.scrollTo({
              top: 0,
              behavior: 'smooth',
            })
          }
        />
      ) : section.title === 'Branding' ? (
        <BrandingProjects
          section={section}
          onReturnToGrid={() =>
            galleryRef.current?.scrollTo({
              top: 0,
              behavior: 'smooth',
            })
          }
        />
      ) : section.title === 'Campaigns' ? (
        <CampaignProjects
          section={section}
          onReturnToGrid={() =>
            galleryRef.current?.scrollTo({
              top: 0,
              behavior: window.matchMedia('(prefers-reduced-motion: reduce)')
                .matches
                ? 'auto'
                : 'smooth',
            })
          }
        />
      ) : activeProject === 'Splashscato' ? (
        <SplashscatoCaseStudy onBack={showProjectGrid} />
      ) : activeProject === 'Easley 250th Anniversary' ? (
        <EasleyCaseStudy onBack={showProjectGrid} />
      ) : activeProject === 'Cider Label and Carrier' ? (
        <CiderCaseStudy onBack={showProjectGrid} />
      ) : activeProject === '11 Years of Medal Design' ? (
        <MedalCaseStudy onBack={showProjectGrid} />
      ) : activeProject === 'Motion' ? (
        <MotionCaseStudy onBack={showProjectGrid} />
      ) : (
        <>
          <header className="section-gallery__header">
            <h1>{section.title}</h1>
            <p>{section.intro}</p>
          </header>

          <div
            className={`section-gallery__grid${
              section.title === 'Medals' || section.title === 'Motion'
                ? ' section-gallery__grid--featured'
                : ''
            }`}
          >
            {section.projects.map((project) => (
              <button
                className="project-card project-card--interactive"
                type="button"
                tabIndex={isVisible ? 0 : -1}
                onClick={() => showProject(project.title)}
                key={project.title}
              >
                <ProjectCardContent project={project} />
              </button>
            ))}
          </div>
        </>
      )}
    </section>
  )
}

export default SectionGallery

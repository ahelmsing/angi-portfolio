import { useRef, useState } from 'react'
import brandDirection from '../../assets/EasleyHC_Logo_brand-cmyk.png'
import horizontalLogo from '../../assets/EasleyHC_Logo_logo03-horizontal.png'
import primaryLogo from '../../assets/EasleyHC_Logo_logo01-direction.png'
import bighornsIdentity from '../../assets/lvbighorns.png'
import type { PortfolioSection } from '../../data/portfolioSections'
import '../SplashscatoCaseStudy/SplashscatoCaseStudy.css'
import './BrandingProjects.css'

type BrandingProjectsProps = {
  section: PortfolioSection
  onReturnToGrid: () => void
}

type ExpandedProject = 'easley-hard-cider' | 'las-vegas-bighorns' | null

const ciderIdentityImages = [
  {
    src: brandDirection,
    caption: 'Brand direction',
    alt: 'Easley Hard Cider brand direction showing the identity’s primary visual language',
  },
  {
    src: primaryLogo,
    caption: 'Primary logo arrangement',
    alt: 'Primary Easley Hard Cider logo arrangement',
  },
  {
    src: horizontalLogo,
    caption: 'Horizontal logo arrangement',
    alt: 'Horizontal Easley Hard Cider logo arrangement',
  },
]

const ciderCapabilities =
  'Brand Identity • Logo Design • Visual Direction • Packaging Application • Logo System'

const bighornsCapabilities =
  'Brand Identity • Sports Branding • Logo Design • Supporting Marks • Visual System • Presentation Design'

function BrandingProjects({
  section,
  onReturnToGrid,
}: BrandingProjectsProps) {
  const [expandedProject, setExpandedProject] =
    useState<ExpandedProject>(null)
  const expandedContentRef = useRef<HTMLDivElement>(null)

  const revealProject = (project: Exclude<ExpandedProject, null>) => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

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

      <div className="branding-projects__grid">
        {section.projects.map((project) => {
          const projectId =
            project.title === 'Easley Hard Cider'
              ? 'easley-hard-cider'
              : 'las-vegas-bighorns'
          const actionLabel =
            project.title === 'Easley Hard Cider'
              ? 'View Identity'
              : 'View Concept'

          return (
            <article className="branding-project-card" key={project.title}>
              <img
                className="branding-project-card__media"
                src={project.image}
                alt={project.imageAlt ?? ''}
                loading="lazy"
                decoding="async"
              />
              <div className="branding-project-card__body">
                <h2>{project.title}</h2>
                <p className="branding-project-card__category">
                  {project.category}
                </p>
                <p className="branding-project-card__description">
                  {project.description}
                </p>
                <button
                  type="button"
                  aria-expanded={expandedProject === projectId}
                  aria-controls={`${projectId}-identity`}
                  onClick={() => revealProject(projectId)}
                >
                  {actionLabel}
                </button>
              </div>
            </article>
          )
        })}
      </div>

      <div ref={expandedContentRef} className="branding-projects__expanded">
        {expandedProject === 'easley-hard-cider' && (
          <article
            className="case-study branding-case-study"
            id="easley-hard-cider-identity"
          >
            <button
              className="case-study__back"
              type="button"
              aria-label="Back to Branding projects"
              onClick={closeExpandedProject}
            >
              ←
            </button>
            <header className="case-study__hero">
              <p className="branding-case-study__category">Brand Identity</p>
              <h1>Easley Hard Cider</h1>
              <p className="case-study__subtitle">
                A flexible identity developed for Easley Hard Cider, combining
                a bold primary mark with alternate logo arrangements designed
                to work across packaging and supporting brand applications.
              </p>
              <dl className="case-study__metadata branding-case-study__metadata">
                <div>
                  <dt>Capabilities</dt>
                  <dd>{ciderCapabilities}</dd>
                </div>
              </dl>
            </header>

            <section className="case-study__section">
              <h2>Identity System</h2>
              <div className="branding-case-study__identity-system">
                {ciderIdentityImages.map((image) => (
                  <figure key={image.caption}>
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      decoding="async"
                    />
                    <figcaption>{image.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </section>
          </article>
        )}

        {expandedProject === 'las-vegas-bighorns' && (
          <article
            className="case-study branding-case-study"
            id="las-vegas-bighorns-identity"
          >
            <button
              className="case-study__back"
              type="button"
              aria-label="Back to Branding projects"
              onClick={closeExpandedProject}
            >
              ←
            </button>
            <header className="case-study__hero">
              <p className="branding-case-study__category">
                Self-Initiated Sports Identity
              </p>
              <h1>Las Vegas Bighorns</h1>
              <p className="case-study__subtitle">
                Developed as an exploration of what a Las Vegas basketball
                identity could look like, the concept uses the desert bighorn
                as a symbol of strength, resilience, and regional character.
                The system extends beyond a primary logo into supporting marks
                and a broader visual language designed for a professional
                sports setting.
              </p>
              <dl className="case-study__metadata branding-case-study__metadata">
                <div>
                  <dt>Capabilities</dt>
                  <dd>{bighornsCapabilities}</dd>
                </div>
              </dl>
            </header>

            <section className="case-study__section">
              <h2>Identity Presentation</h2>
              <figure className="branding-case-study__presentation">
                <img
                  src={bighornsIdentity}
                  alt="Complete Las Vegas Bighorns self-initiated sports identity presentation with primary logo, supporting marks, typography, mascot, and uniform applications"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            </section>
          </article>
        )}
      </div>
    </>
  )
}

export default BrandingProjects

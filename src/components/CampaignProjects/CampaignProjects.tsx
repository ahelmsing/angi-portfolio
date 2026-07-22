import { useRef, useState } from 'react'
import campaignBrochure from '../../assets/06212026.png'
import maintenanceRecord from '../../assets/06252026.png'
import recoveredDrawing from '../../assets/06272026.png'
import newspaperFrontPage from '../../assets/07072026.png'
import authorArchiveNote from '../../assets/07192026.png'
import type { PortfolioSection } from '../../data/portfolioSections'
import '../SplashscatoCaseStudy/SplashscatoCaseStudy.css'
import './CampaignProjects.css'

type CampaignProjectsProps = {
  section: PortfolioSection
  onReturnToGrid: () => void
}

const campaignImages = [
  {
    src: campaignBrochure,
    alt: 'Gifted Advancement Program brochure with navy and gold institutional branding, program details, and school imagery',
  },
  {
    src: maintenanceRecord,
    alt: 'Facility maintenance note documenting a blue sun drawing discovered beneath stored linens',
  },
  {
    src: recoveredDrawing,
    alt: 'Worn crayon drawing of a sleeping lion beneath a crescent moon and stars',
  },
  {
    src: newspaperFrontPage,
    alt: 'Columbus Dispatch front page reporting a livestock crisis and nationwide meat shortages',
  },
  {
    src: authorArchiveNote,
    alt: 'Notes from the Author graphic layered over reports, newspaper clippings, photographs, and an archive access code',
  },
]

const capabilities =
  'Campaign Design • Social Media Graphics • Visual Storytelling • Brand Consistency • Motion Graphics • Website Support'

function CampaignProjects({
  section,
  onReturnToGrid,
}: CampaignProjectsProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const expandedContentRef = useRef<HTMLDivElement>(null)
  const project = section.projects[0]

  const revealCampaign = () => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    setIsExpanded(true)
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        expandedContentRef.current?.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        })
      })
    })
  }

  const closeCampaign = () => {
    setIsExpanded(false)
    onReturnToGrid()
  }

  return (
    <>
      <header className="section-gallery__header">
        <h1>{section.title}</h1>
        <p>{section.intro}</p>
      </header>

      <div className="campaign-projects__grid">
        <article className="campaign-project-card">
          <img
            className="campaign-project-card__media"
            src={project.image}
            alt={project.imageAlt ?? ''}
            loading="lazy"
            decoding="async"
          />
          <div className="campaign-project-card__body">
            <h2>{project.title}</h2>
            <p className="campaign-project-card__category">
              {project.category}
            </p>
            <p className="campaign-project-card__description">
              {project.description}
            </p>
            <button
              type="button"
              aria-expanded={isExpanded}
              aria-controls="aech-files-campaign"
              onClick={revealCampaign}
            >
              View Campaign
            </button>
          </div>
        </article>
      </div>

      <div ref={expandedContentRef} className="campaign-projects__expanded">
        {isExpanded && (
          <article
            className="case-study campaign-case-study"
            id="aech-files-campaign"
          >
            <button
              className="case-study__back"
              type="button"
              aria-label="Back to Campaigns projects"
              onClick={closeCampaign}
            >
              ←
            </button>

            <header className="case-study__hero">
              <p className="campaign-case-study__category">
                Integrated Social Campaign
              </p>
              <h1>The Aech Files</h1>
              <p className="case-study__subtitle">
                The Aech Files campaign was developed for an anonymous author
                whose identity remains intentionally separate from the project.
                The visual system uses internal records, transmissions,
                training materials, quote graphics, and promotional pieces to
                create an evolving in-world presence across social media while
                maintaining a consistent tone and recognizable visual identity.
              </p>

              <dl className="case-study__metadata campaign-case-study__metadata">
                <div>
                  <dt>Capabilities</dt>
                  <dd>{capabilities}</dd>
                </div>
              </dl>

              <div className="campaign-case-study__links">
                <a
                  href="https://theaechfiles.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit The Aech Files
                </a>
              </div>
            </header>

            <section
              className="case-study__section"
              aria-labelledby="campaign-gallery-heading"
            >
              <h2 id="campaign-gallery-heading">Campaign Series</h2>
              <div className="campaign-case-study__gallery">
                {campaignImages.map((image) => (
                  <figure key={image.src}>
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                ))}
              </div>
            </section>
          </article>
        )}
      </div>
    </>
  )
}

export default CampaignProjects

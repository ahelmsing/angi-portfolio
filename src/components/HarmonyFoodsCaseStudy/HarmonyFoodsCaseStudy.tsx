import accessTerminal from '../../assets/harmony-foods/Screenshot 2026-01-31 at 11-28-20 Access Terminal Harmony Foods.png'
import corporateBrands from '../../assets/harmony-foods/Screenshot 2026-01-31 at 11-21-36 Harmony Foods.png'
import employeeAccess from '../../assets/harmony-foods/Screenshot 2026-01-31 at 11-27-07 Employee Access Harmony Foods.png'
import internalSystemReview from '../../assets/harmony-foods/Screenshot 2026-01-31 at 11-28-42 Internal System Review Harmony Foods.png'
import pricklesIndex from '../../assets/harmony-foods/Screenshot 2026-01-31 at 11-32-39 PRICKLES Index Harmony Foods.png'
import prkRecord from '../../assets/harmony-foods/Screenshot 2026-01-31 at 11-30-41 PRK-009 Harmony Foods.png'
import publicHomepage from '../../assets/harmony-foods/Screenshot 2026-01-31 at 11-20-37 Harmony Foods.png'
import truFlavorLabs from '../../assets/harmony-foods/Screenshot 2026-01-31 at 11-22-13 TruFlavor Labs Harmony Foods.png'
import '../SplashscatoCaseStudy/SplashscatoCaseStudy.css'
import './HarmonyFoodsCaseStudy.css'

type HarmonyFoodsCaseStudyProps = {
  onBack: () => void
}

const narrativeScreens = [
  {
    label: 'Public homepage',
    src: publicHomepage,
    alt: 'Harmony Foods public homepage presenting the company’s polished corporate identity',
  },
  {
    label: 'Corporate brands',
    src: corporateBrands,
    alt: 'Harmony Foods corporate brands page introducing its public product portfolio',
  },
  {
    label: 'TruFlavor Labs',
    src: truFlavorLabs,
    alt: 'TruFlavor Labs page expanding the public-facing research narrative',
  },
  {
    label: 'Employee access',
    src: employeeAccess,
    alt: 'Harmony Foods employee access screen marking the shift into restricted systems',
  },
  {
    label: 'Access terminal',
    src: accessTerminal,
    alt: 'Harmony Foods access terminal leading into the hidden internal system',
  },
  {
    label: 'Internal system review',
    src: internalSystemReview,
    alt: 'Harmony Foods internal system review revealing confidential company information',
  },
  {
    label: 'PRK-009 classified record',
    src: prkRecord,
    alt: 'Harmony Foods PRK-009 classified record within the hidden archive',
  },
  {
    label: 'PRICKLES file index',
    src: pricklesIndex,
    alt: 'Harmony Foods PRICKLES file index exposing the deeper narrative archive',
  },
]

function HarmonyFoodsCaseStudy({ onBack }: HarmonyFoodsCaseStudyProps) {
  return (
    <article className="case-study harmony-case-study">
      <button
        className="case-study__back"
        type="button"
        aria-label="Back to Interactive projects"
        onClick={onBack}
      >
        ←
      </button>

      <header className="case-study__hero">
        <p className="harmony-case-study__category">
          Interactive Narrative Website
        </p>
        <h1>Harmony Foods</h1>
        <p className="case-study__subtitle">
          Harmony Foods is an interactive narrative website created as part of the Little Pr!cks universe. Designed to look like a legitimate corporate brand, the experience slowly rewards curious visitors with hidden pages, internal systems, and classified records that reveal the darker world operating behind the company’s polished public image.
        </p>

        <dl className="case-study__metadata harmony-case-study__metadata">
          <div>
            <dt>Capabilities</dt>
            <dd>
              Website Design • Front-End Development • UI/UX Design •
              Interactive Storytelling • Environmental Storytelling •
              Responsive Design
            </dd>
          </div>
          <div>
            <dt>Technology</dt>
            <dd>HTML • CSS • JavaScript</dd>
          </div>
        </dl>

        <a
          className="harmony-case-study__live-link"
          href="https://ahelmsing.github.io/angihelmsing.com/harmony-foods-site/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit Harmony Foods
        </a>
      </header>

      <section
        className="case-study__section harmony-case-study__narrative"
        aria-labelledby="harmony-narrative-heading"
      >
        <h2 id="harmony-narrative-heading">The Interactive Narrative</h2>
        <div className="harmony-case-study__screens">
          {narrativeScreens.map((screen, index) => (
            <figure className="harmony-case-study__screen" key={screen.label}>
              <img
                src={screen.src}
                alt={screen.alt}
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                <span>{String(index + 1).padStart(2, '0')}</span>
                {screen.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </article>
  )
}

export default HarmonyFoodsCaseStudy

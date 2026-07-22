import finalLabel from '../../assets/bb-design-bottle.png'
import originalLabel from '../../assets/bb_original.png'
import './SplashscatoCaseStudy.css'

type SplashscatoCaseStudyProps = {
  onBack: () => void
}

const designGoals = [
  {
    title: 'Modernize the Brand',
    description:
      'Move away from a novelty illustration style toward a cleaner premium appearance.',
  },
  {
    title: 'Maintain Personality',
    description:
      'Keep the relaxed beach inspiration without relying on cartoon imagery.',
  },
  {
    title: 'Create a Flexible System',
    description:
      'Build a label structure that could support future flavors while remaining visually consistent.',
  },
]

const productLine = [
  ['Blueberry', 'Produced'],
  ['Black Cherry', 'Designed'],
  ['Peach', 'Designed'],
  ['Strawberry', 'Designed'],
]

function SplashscatoCaseStudy({ onBack }: SplashscatoCaseStudyProps) {
  return (
    <article className="case-study">
      <button
        className="case-study__back"
        type="button"
        aria-label="Back to Packaging projects"
        onClick={onBack}
      >
        ←
      </button>

      <header className="case-study__hero">
        <h1>Splashscato Brand Refresh</h1>
        <p className="case-study__subtitle">
          Refreshing an established wine label with a more modern, premium
          coastal identity.
        </p>

        <dl className="case-study__metadata">
          <div>
            <dt>Client</dt>
            <dd>Easley Winery</dd>
          </div>
          <div>
            <dt>Role</dt>
            <dd>Packaging Design</dd>
          </div>
          <div>
            <dt>Deliverables</dt>
            <dd>Brand Refresh • Product Label System • Print Production</dd>
          </div>
        </dl>
      </header>

      <section className="case-study__section case-study__overview">
        <h2>Project Overview</h2>
        <div className="case-study__body-copy">
          <p>
            Splashscato originally featured a playful beach-party mascot and a
            whimsical illustration style. Easley Winery wanted to evolve the
            brand into something more modern and elegant while preserving its
            relaxed coastal personality.
          </p>
          <p>
            The redesign focused on cleaner typography, botanical fruit
            illustrations, layered shoreline textures, and a modular layout
            that could expand into a complete family of wine labels.
          </p>
        </div>
      </section>

      <section className="case-study__section">
        <h2>Before / After</h2>
        <div className="case-study__comparison">
          <figure>
            <h3>Original Label</h3>
            <img
              src={originalLabel}
              alt="Original Splashscato mascot-driven wine label"
            />
            <figcaption>
              Original mascot-driven label with a playful beach aesthetic.
            </figcaption>
          </figure>
          <figure>
            <h3>Final Label</h3>
            <img
              src={finalLabel}
              alt="Final Splashscato blueberry bottle and label design"
            />
            <figcaption>
              Redesigned label introducing a cleaner coastal identity and
              scalable visual system.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="case-study__section">
        <h2>Design Goals</h2>
        <div className="case-study__goals">
          {designGoals.map((goal) => (
            <article key={goal.title}>
              <h3>{goal.title}</h3>
              <p>{goal.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="case-study__section case-study__product-line">
        <h2>Designed as a Product Family</h2>
        <p>
          The Blueberry label became the first release in the refreshed
          Splashscato line. Additional flavors were designed using the same
          visual system, allowing the brand to grow while maintaining a
          recognizable shelf presence.
        </p>
        <ul className="case-study__statuses">
          {productLine.map(([flavor, status]) => (
            <li key={flavor}>
              <span>{flavor}</span>
              <span>{status}</span>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}

export default SplashscatoCaseStudy

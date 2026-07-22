import carrierArtwork from '../../assets/cider_carrier.png'
import finalLabel from '../../assets/cider_label.png'
import '../SplashscatoCaseStudy/SplashscatoCaseStudy.css'

type CiderCaseStudyProps = {
  onBack: () => void
}

const designGoals = [
  {
    title: 'Develop the Brand',
    description:
      'Build a visual identity flexible enough to survive naming changes and future product expansion.',
  },
  {
    title: 'Create an Adventurous Personality',
    description:
      'Capture the feeling of exploration and craftsmanship without relying on rustic clichés.',
  },
  {
    title: 'Design a Complete Packaging System',
    description:
      'Ensure the bottle label and six-pack carrier worked together as a cohesive retail package.',
  },
]

function CiderCaseStudy({ onBack }: CiderCaseStudyProps) {
  return (
    <article className="case-study cider-case-study">
      <button
        className="case-study__back"
        type="button"
        aria-label="Back to Packaging projects"
        onClick={onBack}
      >
        ←
      </button>

      <header className="case-study__hero">
        <h1>Easley Hard Cider</h1>
        <p className="case-study__subtitle">
          Helping shape a new cider brand from early concept through final
          production artwork.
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
            <dd>Bottle Label • Six-Pack Carrier • Print Production</dd>
          </div>
        </dl>
      </header>

      <section className="case-study__section case-study__overview">
        <h2>Project Overview</h2>
        <div className="case-study__body-copy">
          <p>
            This project began with the working name Wild Compass and a loose
            direction centered on the outdoors, hiking, and trail culture.
          </p>
          <p>
            With broad creative freedom, I developed the visual language,
            compass-driven identity, and package copy alongside the brand
            itself. When the product became Easley Hard Cider, the final
            direction retained that adventurous character within a clean,
            production-ready system that could extend across future releases.
          </p>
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

      <section className="case-study__section">
        <h2>From Working Name to Final Brand</h2>
        <div className="case-study__body-copy case-study__evolution-copy">
          <p>
            The project began with only a working name, Wild Compass, and a
            loose direction centered on the outdoors, hiking, and trail culture.
          </p>
          <p>
            From that starting point, I developed the visual concept, tone,
            illustration style, and temporary package copy. As the project
            evolved, the product name changed to Easley Hard Cider, while the
            core compass-driven identity remained part of the final direction.
          </p>
          <p>
            Several lines of copy originally written as concept-stage filler
            were retained in the finished packaging.
          </p>
        </div>
        <figure className="case-study__feature-image">
          <img
            src={finalLabel}
            alt="Final Easley Hard Cider bottle label design"
          />
          <figcaption>
            Final Easley Hard Cider label developed from the original Wild
            Compass working brief.
          </figcaption>
        </figure>
      </section>

      <section className="case-study__section">
        <h2>Final Packaging</h2>
        <figure className="case-study__feature-image">
          <img
            src={carrierArtwork}
            alt="Easley Hard Cider six-pack carrier artwork"
          />
          <figcaption>
            Completed carrier artwork designed to work as part of the overall
            product family.
          </figcaption>
        </figure>
      </section>

      <section className="case-study__section case-study__product-line">
        <h2>Building a Brand, Not Just a Label</h2>
        <p>
          Because the project evolved during development, the final work became
          more than a single package design. The visual system adapted as the
          product identity changed, resulting in a cohesive brand that could
          support future cider releases while remaining production ready.
        </p>
        <ul className="case-study__statuses">
          <li>Brand Development</li>
          <li>Packaging System</li>
          <li>Production Ready</li>
        </ul>
      </section>
    </article>
  )
}

export default CiderCaseStudy

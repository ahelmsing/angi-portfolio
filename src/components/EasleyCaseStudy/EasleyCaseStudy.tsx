import finalBottle from '../../assets/250-design-bottle.png'
import backLabel from '../../assets/250_back_label.png'
import '../SplashscatoCaseStudy/SplashscatoCaseStudy.css'
import './EasleyCaseStudy.css'

type EasleyCaseStudyProps = {
  onBack: () => void
}

const designGoals = [
  {
    title: 'Honor the Occasion',
    description:
      "Create a label that immediately communicated the significance of America’s 250th anniversary.",
  },
  {
    title: 'Keep It Elegant',
    description:
      'Avoid novelty or overly patriotic visual clichés in favor of a more refined commemorative look.',
  },
  {
    title: 'Design for Production',
    description:
      'Develop a finished front-and-back label system suitable for a limited commercial bottling.',
  },
]

function EasleyCaseStudy({ onBack }: EasleyCaseStudyProps) {
  return (
    <article className="case-study easley-case-study">
      <button
        className="case-study__back"
        type="button"
        aria-label="Back to Packaging projects"
        onClick={onBack}
      >
        ←
      </button>

      <header className="case-study__hero">
        <h1>Easley 250th Anniversary</h1>
        <p className="case-study__subtitle">
          A limited-edition commemorative wine label created for America’s
          250th anniversary.
        </p>

        <dl className="case-study__metadata case-study__metadata--four">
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
            <dd>Front Label • Back Label • Print Production</dd>
          </div>
          <div>
            <dt>Production</dt>
            <dd>Limited Edition • 100 Cases</dd>
          </div>
        </dl>
      </header>

      <section className="case-study__section case-study__overview">
        <h2>Project Overview</h2>
        <div className="case-study__body-copy">
          <p>
            Easley Winery commissioned a one-time commemorative Cabernet
            Sauvignon label for America’s 250th anniversary in 2026.
          </p>
          <p>
            The brief was intentionally open: include Lady Liberty somewhere
            in the design and create something modern and elegant. The final
            direction centered the Statue of Liberty within a refined,
            commemorative composition designed to feel special enough for a
            limited release while still fitting naturally within the winery’s
            product line.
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
        <h2>Final Design</h2>
        <figure className="case-study__feature-image">
          <img
            src={finalBottle}
            alt="Easley 250th Anniversary front-label artwork and produced bottle"
          />
          <figcaption>
            Final front-label artwork shown alongside the produced bottle.
          </figcaption>
        </figure>
      </section>

      <section className="case-study__section case-study__product-line">
        <h2>Produced as a Limited Edition</h2>
        <p>
          The commemorative Cabernet Sauvignon was produced as a one-time
          release limited to 100 cases. The finished label was applied to the
          bottled wine and released as part of Easley Winery’s 2026 anniversary
          offering.
        </p>
        <ul className="case-study__statuses">
          <li>Bottled</li>
          <li>100 Cases</li>
        </ul>
      </section>

      <section className="case-study__section">
        <h2>Back Label</h2>
        <img
          className="case-study__back-label-image"
          src={backLabel}
          alt="Easley 250th Anniversary back-label artwork"
        />
      </section>
    </article>
  )
}

export default EasleyCaseStudy

import heroGroup from '../../assets/medal_hero_group.png'
import completedMedal from '../../assets/medal-cij.png'
import productionArtwork from '../../assets/medal_pc.png'
import '../SplashscatoCaseStudy/SplashscatoCaseStudy.css'
import './MedalCaseStudy.css'

type MedalCaseStudyProps = {
  onBack: () => void
}

function MedalCaseStudy({ onBack }: MedalCaseStudyProps) {
  return (
    <article className="case-study medal-case-study">
      <button
        className="case-study__back"
        type="button"
        aria-label="Back to Medals projects"
        onClick={onBack}
      >
        ←
      </button>

      <header className="case-study__hero">
        <h1>11 Years of Medal Design</h1>
        <p className="case-study__subtitle">
          Creating collectible finisher medals that racers proudly earned and
          displayed.
        </p>

        <dl className="case-study__metadata">
          <div>
            <dt>Client</dt>
            <dd>Multiple Race Series</dd>
          </div>
          <div>
            <dt>Role</dt>
            <dd>Medal Design</dd>
          </div>
          <div>
            <dt>Deliverables</dt>
            <dd>
              Concept Development • Vector Artwork • Manufacturing Files •
              Production Support
            </dd>
          </div>
        </dl>

        <figure className="medal-case-study__hero-image">
          <img
            src={heroGroup}
            alt="Group of collectible finisher medals"
          />
        </figure>
      </header>

      <section className="case-study__section case-study__overview">
        <h2>The Challenge</h2>
        <div className="case-study__body-copy">
          <p>
            Each event required a unique medal that participants would be
            excited to earn while remaining practical to manufacture. Every
            design balanced creative storytelling with production
            considerations including shape, cut lines, enamel fills, ribbons,
            finishes, and manufacturing requirements.
          </p>
        </div>
      </section>

      <section className="case-study__section">
        <h2>From Screen to Finish Line</h2>
        <div className="medal-case-study__gallery">
          <img
            src={productionArtwork}
            alt="Vector artwork and production details for a race medal"
          />
          <img
            src={completedMedal}
            alt="Finished manufactured race medal"
          />
        </div>
      </section>

      <section className="case-study__section case-study__product-line">
        <h2>Designed to Be Earned</h2>
        <p>
          For more than eleven years I created race medals across a wide variety
          of themes and events. Every medal needed its own identity while
          becoming something runners would proudly wear, collect, and remember
          long after crossing the finish line.
        </p>
      </section>
    </article>
  )
}

export default MedalCaseStudy

import { useRef, useState } from 'react'
import eatingLifeTrailer from '../../assets/20250927EatingLife-(9x16).mp4'
import socialPromotion from '../../assets/05262026-web.mp4'
import littlePricksIntro from '../../assets/LPsIntro01.mp4'
import '../SplashscatoCaseStudy/SplashscatoCaseStudy.css'
import './MotionCaseStudy.css'

type MotionCaseStudyProps = {
  onBack: () => void
}

type VideoProps = {
  src: string
  label: string
  format?: 'landscape' | 'portrait' | 'social-portrait'
}

function SoundMotionVideo({
  src,
  label,
  format = 'landscape',
}: VideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isHovered, setIsHovered] = useState(false)
  const [hasAudioActivated, setHasAudioActivated] = useState(false)
  const [isMuted, setIsMuted] = useState(true)

  const activateAudio = () => {
    const video = videoRef.current

    if (!video || hasAudioActivated) return

    video.currentTime = 0
    video.muted = false
    setIsMuted(false)
    setHasAudioActivated(true)
    void video.play()
  }

  return (
    <div
      className={`motion-video motion-video--${format}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
    >
      <video
        ref={videoRef}
        src={src}
        aria-label={`${label}. Activate to hear audio.`}
        autoPlay
        muted={isMuted}
        loop
        playsInline
        preload="metadata"
        controls={isHovered}
        tabIndex={0}
        onClick={activateAudio}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            activateAudio()
          }
        }}
        onVolumeChange={(event) => setIsMuted(event.currentTarget.muted)}
      />
      <span
        className={`motion-video__sound-hint${
          isHovered && !hasAudioActivated
            ? ' motion-video__sound-hint--visible'
            : ''
        }`}
        aria-hidden="true"
      >
        ▶ Click for sound
      </span>
    </div>
  )
}

function SilentMotionVideo({
  src,
  label,
  format = 'social-portrait',
}: VideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [hasStarted, setHasStarted] = useState(false)

  const startPlayback = () => {
    const video = videoRef.current

    if (!video) return

    video.currentTime = 0
    setHasStarted(true)
    void video.play()
  }

  return (
    <div className={`motion-video motion-video--${format}`}>
      <video
        ref={videoRef}
        src={src}
        aria-label={label}
        muted
        playsInline
        controls
        preload="metadata"
        onPlay={(event) => {
          if (hasStarted) return

          event.currentTarget.currentTime = 0
          setHasStarted(true)
        }}
      />
      {!hasStarted && (
        <button
          className="motion-video__play-button"
          type="button"
          aria-label={`Play ${label}`}
          onClick={startPlayback}
        >
          ▶
        </button>
      )}
    </div>
  )
}

const projects = [
  {
    title: 'Little Pr!cks Animated Introduction',
    description:
      'An animated introduction created to establish the tone and personality of the Little Pr!cks universe through motion, pacing, and comic-inspired storytelling.',
    src: littlePricksIntro,
    format: 'landscape' as const,
    hasAudio: true,
  },
  {
    title: 'Eating Life Book Trailer',
    description:
      'A cinematic teaser created to introduce the atmosphere and mystery behind Eating Life using typography, editing, pacing, and AI-assisted visuals.',
    src: eatingLifeTrailer,
    format: 'portrait' as const,
    hasAudio: true,
  },
  {
    title: 'Eating Life Social Promotion',
    description:
      'A short-form promotional animation designed for social media, focusing on quick storytelling and visual impact.',
    src: socialPromotion,
    format: 'social-portrait' as const,
    hasAudio: false,
  },
]

function MotionCaseStudy({ onBack }: MotionCaseStudyProps) {
  return (
    <article className="case-study motion-case-study">
      <button
        className="case-study__back"
        type="button"
        aria-label="Back to Motion projects"
        onClick={onBack}
      >
        ←
      </button>

      <header className="case-study__hero motion-case-study__hero">
        <h1>Motion</h1>
        <h2>Storytelling Through Motion</h2>
        <p className="motion-case-study__intro">
          Motion is another design tool. Whether introducing a fictional
          universe, promoting a novel, or creating social content, each
          animation was built to support a story rather than exist for its own
          sake.
        </p>

        <dl className="case-study__metadata">
          <div>
            <dt>Role</dt>
            <dd>Motion Design</dd>
          </div>
          <div>
            <dt>Software</dt>
            <dd>
              Adobe Illustrator
              <br />
              Adobe Premiere Pro
              <br />
              Adobe After Effects
            </dd>
          </div>
          <div>
            <dt>Deliverables</dt>
            <dd>
              Motion Graphics • Video Editing • Storytelling • Social Media •
              Promotional Video
            </dd>
          </div>
        </dl>
      </header>

      <div className="motion-case-study__projects">
        {projects.map((project) => (
          <section className="case-study__section" key={project.title}>
            <h2>{project.title}</h2>
            {project.hasAudio ? (
              <SoundMotionVideo
                src={project.src}
                label={project.title}
                format={project.format}
              />
            ) : (
              <SilentMotionVideo
                src={project.src}
                label={project.title}
                format={project.format}
              />
            )}
            <p className="motion-case-study__description">
              {project.description}
            </p>
          </section>
        ))}
      </div>
    </article>
  )
}

export default MotionCaseStudy

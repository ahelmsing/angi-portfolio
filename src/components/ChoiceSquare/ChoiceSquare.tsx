import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { portfolioSections } from '../../data/portfolioSections'
import SectionGallery from '../SectionGallery/SectionGallery'
import './ChoiceSquare.css'

function PanelIcon({ index }: { index: number }) {
  const iconProps = {
    className: 'choice-square__icon',
    viewBox: '0 0 48 48',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
    focusable: false,
  }

  switch (index) {
    case 0:
      return (
        <svg {...iconProps}>
          <path d="M9 12h19l11 11-16 16L9 25V12Z" />
          <circle cx="17" cy="20" r="2.5" />
        </svg>
      )
    case 1:
      return (
        <svg {...iconProps}>
          <path d="m17 7 7 14L31 7" />
          <circle cx="24" cy="30" r="10" />
          <path d="m24 24 2 4 4 .6-3 3 .7 4.4-3.7-2-3.7 2 .7-4.4-3-3 4-.6 2-4Z" />
        </svg>
      )
    case 2:
      return (
        <svg {...iconProps}>
          <path d="M16 10v28l23-14-23-14Z" />
        </svg>
      )
    case 3:
      return (
        <svg {...iconProps}>
          <path d="m10 8 11 29 4-12 12-4L10 8Z" />
          <path d="m25 25 10 10" />
        </svg>
      )
    case 4:
      return (
        <svg {...iconProps}>
          <path d="m24 38 14-14 6 6-14 14-6-6Z" />
          <path d="m36 26-3-15L4 4l7 29 15 3M4 4l15 15" />
          <circle cx="22" cy="22" r="4" />
        </svg>
      )
    default:
      return (
        <svg {...iconProps}>
          <path d="M7 20h7l24-9v26l-24-9H7v-8Z" />
          <path d="m14 28 4 12h8l-4-9M42 18l4-3M43 24h4M42 30l4 3" />
        </svg>
      )
  }
}

function ChoiceSquare() {
  const [isOpen, setIsOpen] = useState(false)
  const [hasDividers, setHasDividers] = useState(false)
  const [isSeparated, setIsSeparated] = useState(false)
  const [isSettled, setIsSettled] = useState(false)
  const [selectedPanel, setSelectedPanel] = useState<number | null>(null)
  const timers = useRef<number[]>([])

  const clearTimers = () => {
    timers.current.forEach(window.clearTimeout)
    timers.current = []
  }

  const schedule = (callback: () => void, delay: number) => {
    timers.current.push(window.setTimeout(callback, delay))
  }

  useEffect(() => clearTimers, [])

  const open = () => {
    if (isOpen) return

    clearTimers()

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    setIsOpen(true)

    if (reduceMotion) {
      setHasDividers(true)
      setIsSeparated(true)
      setIsSettled(true)
      return
    }

    schedule(() => setHasDividers(true), 270)
    schedule(() => setIsSeparated(true), 615)
    schedule(() => setIsSettled(true), 1050)
  }

  const close = () => {
    if (!isOpen) return

    clearTimers()
    setSelectedPanel(null)

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    if (reduceMotion) {
      setIsSettled(false)
      setIsSeparated(false)
      setHasDividers(false)
      setIsOpen(false)
      return
    }

    setIsSeparated(false)
    setIsSettled(false)
    schedule(() => setHasDividers(false), 345)
    schedule(() => setIsOpen(false), 420)
  }

  const classes = [
    'choice-square',
    isOpen && 'choice-square--open',
    hasDividers && 'choice-square--divided',
    isSeparated && 'choice-square--separated',
    isSettled && 'choice-square--settled',
    selectedPanel !== null && 'choice-square--has-selection',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div
      className={`choice-square-stage${isOpen ? ' choice-square-stage--open' : ''
        }`}
      role={isOpen ? undefined : 'button'}
      tabIndex={isOpen ? -1 : 0}
      aria-label={isOpen ? undefined : 'Open Angi Helmsing portfolio'}
      aria-expanded={isOpen}
      onClick={open}
      onKeyDown={(event) => {
        if (!isOpen && (event.key === 'Enter' || event.key === ' ')) {
          event.preventDefault()
          open()
        }
      }}
    >
      <div
        className={`choice-square__landing${isOpen ? ' choice-square__landing--hidden' : ''
          }`}
        aria-hidden={isOpen}
      >
        <div className="choice-square__landing-heading">
          <span
            className="choice-square__landing-name"
            aria-label="ANGI HELMSING"
          >
            <span
              className="choice-square__landing-first-name"
              aria-hidden="true"
            >
              {'ANGI'.split('').map((letter, index) => (
                <span key={`${letter}-${index}`}>{letter}</span>
              ))}
            </span>
            <span
              className="choice-square__landing-last-name"
              aria-hidden="true"
            >
              {'HELMSING'.split('').map((letter, index) => (
                <span key={`${letter}-${index}`}>{letter}</span>
              ))}
            </span>
          </span>
          <span className="choice-square__landing-role">
            Multidisciplinary designer &amp; visual storyteller
          </span>
        </div>
        <p className="choice-square__landing-statement">
          Turning curious ideas into identities,{' '}
          <span className="choice-square__landing-statement-ending">
            objects, and experiences worth exploring.
          </span>
        </p>
        <span className="choice-square__landing-cue">
          Enter the portfolio
          <small>Six directions / one point of view</small>
        </span>
      </div>

      <div className={classes}>
        {portfolioSections.map((section, index) => (
          <button
            className={`choice-square__panel${selectedPanel === index ? ' choice-square__panel--selected' : ''
              }`}
            type="button"
            style={
              {
                '--rail-top': `${(selectedPanel === null || index < selectedPanel
                  ? index
                  : index - 1) * 76
                  }px`,
              } as CSSProperties
            }
            aria-label={section.title}
            tabIndex={isSeparated ? 0 : -1}
            aria-pressed={selectedPanel === index}
            aria-hidden={!isSeparated}
            onClick={(event) => {
              if (!isSeparated) return

              event.stopPropagation()
              setSelectedPanel(index)
            }}
            key={section.title}
          >
            <PanelIcon index={index} />
            <span className="choice-square__label">{section.title}</span>
          </button>
        ))}

        {selectedPanel !== null && (
          <SectionGallery
            section={portfolioSections[selectedPanel]}
            isVisible
            key={portfolioSections[selectedPanel].title}
          />
        )}

        <div
          className="choice-square__divider choice-square__divider--horizontal-1"
          aria-hidden="true"
        />
        <div
          className="choice-square__divider choice-square__divider--horizontal-2"
          aria-hidden="true"
        />
        <div
          className="choice-square__divider choice-square__divider--horizontal-3"
          aria-hidden="true"
        />
        <div
          className="choice-square__divider choice-square__divider--horizontal-4"
          aria-hidden="true"
        />
        <div
          className="choice-square__divider choice-square__divider--horizontal-5"
          aria-hidden="true"
        />
        <div
          className="choice-square__divider choice-square__divider--vertical-1"
          aria-hidden="true"
        />
        <div
          className="choice-square__divider choice-square__divider--vertical-2"
          aria-hidden="true"
        />
        <button
          className="choice-square__close"
          type="button"
          tabIndex={isOpen ? 0 : -1}
          aria-label="Close portfolio destinations"
          aria-hidden={!isOpen}
          onClick={(event) => {
            event.stopPropagation()
            close()
          }}
        >
          ×
        </button>
      </div>
    </div>
  )
}

export default ChoiceSquare

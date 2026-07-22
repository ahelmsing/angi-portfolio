import easleyBottle from '../assets/hero-250.png'
import ciderLabel from '../assets/hero-cider.png'
import splashscato from '../assets/hero-blueberry.png'
import medalThumbnail from '../assets/medal_thumb.png'
import motionThumbnail from '../assets/motion_thumb.png'
import harmonyFoodsThumbnail from '../assets/harmony-foods/Screenshot 2026-01-31 at 11-20-37 Harmony Foods.png'
import escapeRoomPreview from '../assets/EscapeRoomCaveProject.m4v'
import wineAppThumbnail from '../assets/wine_home.png'
import easleyHardCiderIdentity from '../assets/EasleyHC_Logo_brand-cmyk.png'
import lasVegasBighorns from '../assets/lvbighorns.png'
import aechFilesCampaign from '../assets/06212026.png'

export type PortfolioProject = {
  title: string
  category?: string
  subtitle?: string
  description: string
  image?: string
  imageAlt?: string
  video?: string
}

export type PortfolioSection = {
  title: string
  intro: string
  projects: PortfolioProject[]
}

export const portfolioSections: PortfolioSection[] = [
  {
    title: 'Packaging',
    intro: 'Packaging systems shaped by story, structure, and shelf presence.',
    projects: [
      {
        title: 'Splashscato',
        description: 'A rebrand of an existing wine series.',
        image: splashscato,
        imageAlt: 'Splashscato blueberry packaging design',
      },
      {
        title: 'Easley 250th Anniversary',
        description: 'Commemorative packaging celebrating the countrys milestone.',
        image: easleyBottle,
        imageAlt: 'Easley 250th Anniversary bottle design',
      },
      {
        title: 'Cider Label and Carrier',
        description: 'A coordinated label and carrier for a craft cider release.',
        image: ciderLabel,
        imageAlt: 'Cider label and carrier packaging design',
      },
    ],
  },
  {
    title: 'Medals',
    intro: 'Dimensional keepsakes designed to carry the identity of an event.',
    projects: [
      {
        title: '11 Years of Medal Design',
        description:
          'Designing collectible finisher medals that became the visual identity of race events across more than a decade.',
        image: medalThumbnail,
        imageAlt: 'A collection of custom race medal designs',
      },
    ],
  },
  {
    title: 'Motion',
    intro: 'Motion used to bring stories, brands, and products to life.',
    projects: [
      {
        title: 'Motion',
        subtitle: 'Motion used to bring stories, brands, and products to life.',
        description: 'Storytelling through animation, editing, and motion design.',
        image: motionThumbnail,
        imageAlt: 'Frame from the Little Pricks animated introduction',
      },
    ],
  },
  {
    title: 'Interactive',
    intro:
      'From immersive storytelling to practical user interfaces and interactive environments, these projects demonstrate how design and development come together to create engaging digital experiences.',
    projects: [
      {
        title: 'Harmony Foods',
        category: 'Interactive Narrative Website',
        description:
          'A fictional corporate website set within the Little Pr!cks universe. Its polished public-facing brand gradually reveals hidden systems, internal archives, classified records, and the darker story operating beneath the company’s surface.',
        image: harmonyFoodsThumbnail,
        imageAlt: 'Harmony Foods fictional corporate website homepage',
      },
      {
        title: 'Wine Tasting App',
        category: 'Application Design & Development',
        description:
          'A practical wine-tasting application designed to guide users through recording, organizing, and reviewing their tasting experience through a clear and approachable interface.',
        image: wineAppThumbnail,
        imageAlt: 'Wine Tasting App home screen',
      },
      {
        title: 'Escape Room Cave Project',
        category: 'Unreal Engine Environment',
        description:
          'An interactive cave environment created in Unreal Engine, combining level design, atmosphere, exploration, and gameplay systems within an escape-room experience.',
        video: escapeRoomPreview,
      },
    ],
  },
  {
    title: 'Branding',
    intro:
      'Identity systems created to give brands a distinct voice, visual direction, and recognizable presence across different applications.',
    projects: [
      {
        title: 'Easley Hard Cider',
        category: 'Brand Identity',
        description:
          'A flexible identity developed for Easley Hard Cider, combining a bold primary mark with alternate logo arrangements designed to work across packaging and supporting brand applications.',
        image: easleyHardCiderIdentity,
        imageAlt:
          'Easley Hard Cider brand direction with the primary identity and supporting visual elements',
      },
      {
        title: 'Las Vegas Bighorns',
        category: 'Sports Identity Concept',
        description:
          'A self-initiated identity concept for a potential Las Vegas professional basketball team, built around the strength, movement, and regional character of the desert bighorn sheep.',
        image: lasVegasBighorns,
        imageAlt:
          'Las Vegas Bighorns self-initiated basketball identity presentation',
      },
    ],
  },
  {
    title: 'Campaigns',
    intro:
      'Visual campaigns developed across social media, web, and motion to create a consistent identity and extend a project beyond a single design.',
    projects: [
      {
        title: 'The Aech Files',
        category: 'Social Media Campaign',
        description:
          'An ongoing visual campaign created for an anonymous author, using in-world documents, transmissions, promotional graphics, and motion to build curiosity around The Aech Files while preserving the author’s anonymity.',
        image: aechFilesCampaign,
        imageAlt:
          'Gifted Advancement Program brochure created as an in-world campaign artifact for The Aech Files',
      },
    ],
  },
]

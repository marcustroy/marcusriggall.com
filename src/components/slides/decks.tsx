import type { CSSProperties, ReactNode } from 'react'
import { caseStudies, type CaseStudyContent } from '@/components/case-study/content'
import { STAGE_TINTS } from '@/components/Stage'
import LinkedText from '@/components/vignettes/shared/LinkedText'
import { slides as insightsExplorerSlides, type Slide } from './slides'
import { PALETTE_BY_SLUG, SLIDE_FONT, paletteVars, type SlidePalette } from './themes'

export interface Deck {
  /** Matches the project's case study slug, and so its /<slug>/case-study URL. */
  slug: string
  projectName: string
  /** The deck's own title. */
  title: string
  /** The band behind the deck, in the project's colour. */
  tint: string
  slides: Slide[]
  /** The colour family for the slides, matching the tint behind the project's pages. */
  palette?: SlidePalette
}

/* ------------- Decks built from a project's written case study ------------- */

function Paragraphs({ text }: { text: string }) {
  return (
    <div className="space-y-5">
      {text
        .split(/\n\s*\n/)
        .filter(Boolean)
        .map((block, i) => {
          const lines = block.split('\n')
          const bullets = lines.filter((l) => l.trim().startsWith('•'))
          const prose = lines.filter((l) => !l.trim().startsWith('•')).join(' ')
          return (
            <div key={i} className="space-y-2">
              {prose && (
                <p>
                  <LinkedText text={prose} />
                </p>
              )}
              {bullets.length > 0 && (
                <ul className="space-y-1">
                  {bullets.map((b) => (
                    <li key={b} className="flex gap-4">
                      <span className="mt-[13px] h-[5px] w-[5px] shrink-0 rounded-full bg-secondary" />
                      <span>
                        <LinkedText text={b.replace(/^\s*•\s*/, '')} />
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )
        })}
    </div>
  )
}

// Re-colours a slide in its project's colour family (see slides/themes.ts).
function Themed({ palette, children }: { palette: SlidePalette; children: ReactNode }) {
  return (
    <div className="slide-themed relative h-full w-full overflow-hidden" style={{ ...paletteVars(palette), fontFamily: SLIDE_FONT } as CSSProperties}>
      {children}
    </div>
  )
}

// The text before the first bullet (the lead), and the rest.
function splitLead(text: string) {
  const [first, ...rest] = text.split(/\n\s*\n/)
  const hasProseLead = first && !first.trim().startsWith('•')
  return hasProseLead ? { lead: first, rest: rest.join('\n\n') } : { lead: '', rest: text }
}

// A small section label, the lead sentence set large, and the detail underneath.
function TextSlide({ title, text }: { title: ReactNode; text: string }) {
  const { lead, rest } = splitLead(text)
  return (
    <div className="flex h-full flex-col justify-center px-[88px]">
      <p className="text-[18px] font-medium uppercase tracking-[0.08em] text-tertiary">{title}</p>
      {lead ? (
        <p className="mt-6 max-w-[1000px] text-[44px] font-medium leading-[54px] tracking-[-0.02em] text-primary">
          <LinkedText text={lead.replace(/\n/g, ' ')} />
        </p>
      ) : (
        <h2 className="mt-6 text-[56px] font-medium leading-[60px] tracking-[-0.025em] text-primary">{title}</h2>
      )}
      {rest && (
        <div className="mt-10 max-h-[260px] max-w-[1000px] overflow-hidden text-[20px] leading-[30px] text-secondary">
          <Paragraphs text={rest} />
        </div>
      )}
    </div>
  )
}

function TitleSlide({ content }: { content: CaseStudyContent }) {
  return (
    <div className="grid h-full grid-cols-[1fr_1.15fr] items-center gap-20 px-[88px]">
      <h2 className="text-[60px] font-medium leading-[64px] tracking-[-0.025em] text-primary">{content.projectName}</h2>
      <div>
        <p className="text-[28px] leading-[40px] tracking-[-0.01em] text-secondary">{content.headline}</p>
        {content.meta && <p className="mt-6 text-[20px] text-tertiary">{content.meta}</p>}
      </div>
    </div>
  )
}

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

// Six-part outline: each deck gets these slides. Text in [square brackets] is still to be written.
const placeholderSections: { title: string; text: string }[] = [
  {
    title: 'Overview',
    text: `• My role: [Role, and what I owned.]
• Partners: [Who I worked with.]
• When: [Month year] to [Month year].
• [The one outcome I am proudest of, with a real number.]`,
  },
  {
    title: 'The challenge',
    text: `[The problem in one or two sentences.]

• [Who the customers are, and what they were struggling to do.]
• [Constraints: the data, the technology, the timeline.]
• [Why it mattered to customers and to the business.]`,
  },
  {
    title: 'Research',
    text: `[The most important thing the research showed.]

• [Methods: interviews, testing, data.]
• [A finding that changed the design.]`,
  },
  {
    title: 'Process',
    text: `• Discover: [How the problem was framed.]
• Direction: [How the approach was chosen.]
• Prototype: [What I built, and how.]
• Test: [Who I tested with, and what changed.]
• Ship: [When, and to whom.]`,
  },
  {
    title: 'Key decisions',
    text: `• [Decision one: what we chose, what pulled the other way, and why.]
• [Decision two.]
• [Decision three, if there is one.]`,
  },
  {
    title: 'The solution',
    text: `[What the design does, in one or two sentences.]

• [Screenshot: the main view.]
• [Screenshot: a key interaction.]
• [Screenshot: a detail worth showing.]`,
  },
  {
    title: 'Impact',
    text: `[The headline result.]

• [Metric, and what it was measured against.]
• [A customer quote.]`,
  },
  {
    title: 'Reflection',
    text: `• [The biggest shift in my thinking.]
• [What I would do differently, and why.]
• [What I would tell someone starting similar work.]`,
  },
]

// Each deck keeps what is already written, then fills in the rest of the six-part outline with placeholders.
function deckFromCaseStudy(content: CaseStudyContent): Deck {
  const written: { title: string; text: string }[] = [
    ...(content.columns ?? []).map((c) => ({ title: c.heading, text: [c.body, ...(c.stories ?? []).map((s) => s.story)].filter(Boolean).join('\n\n') })),
    ...content.decisionStories.map((s) => ({ title: s.title, text: s.story })),
  ].filter((s) => s.text)
  const hasBody = !!content.body && content.body !== 'Case study in progress'
  const sections = [
    hasBody ? { title: 'Overview', text: content.body } : placeholderSections[0],
    ...written,
    ...placeholderSections.slice(1),
  ]
  return buildDeck(content, sections)
}

function buildDeck(content: CaseStudyContent, sections: { title: string; text: string }[]): Deck {
  const palette = PALETTE_BY_SLUG[content.slug] ?? 'teal'
  return {
    slug: content.slug,
    projectName: content.projectName,
    title: `${content.projectName}: case study`,
    tint: content.tint ?? STAGE_TINTS[content.stageId] ?? 'var(--background-subtle)',
    palette,
    slides: [
      { id: 'title', label: content.projectName, notes: [], render: () => (
          <Themed palette={palette}>
            <TitleSlide content={content} />
          </Themed>
        ),
      },
      ...sections.map((s) => ({
        id: slugify(s.title),
        label: s.title,
        notes: [],
        render: () => (
          <Themed palette={palette}>
            <TextSlide title={s.title} text={s.text} />
          </Themed>
        ),
      })),
    ],
  }
}

/* ------------- Performance Culture Quadrant: placeholder deck ------------- */

// A six-part outline for the PCQ case study (overview, challenge, process, solution, impact, reflection).
// Text in [square brackets] is still to be written; the rest comes from the project page.
const pcqSections: { title: string; text: string }[] = [
  {
    title: 'Overview',
    text: `• My role: Lead Product Designer. I led product design for the release.
• Partners: People Science, Product, Product Marketing, Engineering and Data Science.
• When: [Month year] to March 2026, launched to all Engage customers.
• [The one outcome I am proudest of, with a real number.]`,
  },
  {
    title: 'The challenge',
    text: `Engagement has been the metric organisations use to understand their culture, but customers were searching for a more holistic view of their organisation.

• [Who the customers are, and what they were struggling to do.]
• [Constraints: the science, the data, the timeline.]
• [Why it mattered to customers and to the business.]`,
  },
  {
    title: 'Research',
    text: `Culture Amp's research across about 1,800 organisations found that those in the Peak Performance state had a median two-year share price increase of about 36%, while other organisations saw a median decline of about 11%.

• [What I learnt from customer testing (n = ).]
• [A finding that changed the design.]`,
  },
  {
    title: 'Process',
    text: `• Discover: [How the problem was reframed.]
• Direction: [How the culture states were defined.]
• Prototype: in code, on real survey data, using Claude Code and the [Design Sandbox](/design-sandbox).
• Test: [Who I tested with, and what changed.]
• Ship: March 2026.`,
  },
  {
    title: 'Key decisions',
    text: `• Prototype in code, not Figma. Early concepts started in Figma for collaboration, then moved to Claude Code so participants tested something that felt like the real product, on real data.
• [Decision two: what we chose, what pulled the other way, and why.]
• [Decision three, if there is one.]`,
  },
  {
    title: 'The solution',
    text: `The Performance Culture Quadrant maps Workplace Engagement and Performance Confidence into culture states, so organisations can see where they sit, how they compare to benchmarks and which groups need support.

• [Screenshot: the quadrant.]
• [Screenshot: Explore states and the side panel.]
• [Screenshot: Coach.]`,
  },
  {
    title: 'Impact',
    text: `The PCQ launched to all Engage customers in March 2026. It shows customers where they sit, which groups are pulling the result up or down, and what to do next.

• [Metric, and what it was measured against.]
• [A customer quote.]

[The Performance Culture Quadrant](https://www.cultureamp.com/platform/engage/performance-culture-quadrant) and [the science behind it.](https://www.cultureamp.com/blog/science-behind-pcq)`,
  },
  {
    title: 'Reflection',
    text: `• [The biggest shift in my thinking.]
• [What I would do differently, and why.]
• [What I would tell someone starting similar work.]`,
  },
]

/* ---------------------------------- Decks ---------------------------------- */

export const decks: Record<string, Deck> = {
  ...Object.fromEntries(Object.values(caseStudies).map((c) => [c.slug, deckFromCaseStudy(c)])),
  // The Performance Culture Quadrant has its own placeholder outline until its case study is written.
  'performance-culture-quadrant': buildDeck(caseStudies['performance-culture-quadrant'], pcqSections),
  // The Insights Explorer has a full deck of its own, in place of the generated one.
  'insights-explorer': {
    slug: 'insights-explorer',
    projectName: 'Insights Explorer',
    title: 'Demographic insights in Heatmap',
    tint: STAGE_TINTS['insights-explorer'],
    slides: insightsExplorerSlides.map((slide) => ({
      ...slide,
      render: () => <Themed palette="blue">{slide.render()}</Themed>,
    })),
    palette: 'blue',
  },
}

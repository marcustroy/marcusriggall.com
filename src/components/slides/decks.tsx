import type { ReactNode } from 'react'
import { caseStudies, type CaseStudyContent } from '@/components/case-study/content'
import { STAGE_TINTS } from '@/components/Stage'
import LinkedText from '@/components/vignettes/shared/LinkedText'
import { slides as insightsExplorerSlides, type Slide } from './slides'

export interface Deck {
  /** Matches the project's case study slug, and so its /<slug>/case-study URL. */
  slug: string
  projectName: string
  /** The deck's own title. */
  title: string
  /** The band behind the deck, in the project's colour. */
  tint: string
  slides: Slide[]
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

function TextSlide({ title, text }: { title: ReactNode; text: string }) {
  return (
    <div className="grid h-full grid-cols-[1fr_1.4fr] items-center gap-16 px-[88px]">
      <h2 className="text-[56px] font-medium leading-[60px] tracking-[-0.025em] text-primary">{title}</h2>
      <div className="max-h-[600px] overflow-hidden text-[20px] leading-[30px] text-secondary">
        <Paragraphs text={text} />
      </div>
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

function deckFromCaseStudy(content: CaseStudyContent): Deck {
  const sections: { title: string; text: string }[] = [
    ...(content.columns ?? []).map((c) => ({ title: c.heading, text: [c.body, ...(c.stories ?? []).map((s) => s.story)].filter(Boolean).join('\n\n') })),
    ...content.decisionStories.map((s) => ({ title: s.title, text: s.story })),
    ...(content.body && content.body !== 'Case study in progress' ? [{ title: 'Overview', text: content.body }] : []),
  ].filter((s) => s.text)

  return {
    slug: content.slug,
    projectName: content.projectName,
    title: `${content.projectName}: case study`,
    tint: content.tint ?? STAGE_TINTS[content.stageId] ?? 'var(--background-subtle)',
    slides: [
      { id: 'title', label: content.projectName, notes: [], render: () => <TitleSlide content={content} /> },
      ...sections.map((s) => ({
        id: slugify(s.title),
        label: s.title,
        notes: [],
        render: () => <TextSlide title={s.title} text={s.text} />,
      })),
    ],
  }
}

/* ---------------------------------- Decks ---------------------------------- */

export const decks: Record<string, Deck> = {
  ...Object.fromEntries(Object.values(caseStudies).map((c) => [c.slug, deckFromCaseStudy(c)])),
  // The Insights Explorer has a full deck of its own, in place of the generated one.
  'insights-explorer': {
    slug: 'insights-explorer',
    projectName: 'Insights Explorer',
    title: 'Demographic insights in Heatmap',
    tint: STAGE_TINTS['insights-explorer'],
    slides: insightsExplorerSlides,
  },
}

'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import Header from '@/components/Header'
import SiteHeaderBar from '@/components/SiteHeaderBar'
import VignetteContainer from '@/components/vignettes/VignetteContainer'
import VignetteSplit from '@/components/vignettes/VignetteSplit'
import DecisionStories from '@/components/vignettes/shared/DecisionStories'
import LinkedText from '@/components/vignettes/shared/LinkedText'
import { Stage, STAGE_PADDING, STAGE_TINTS } from '@/components/Stage'
import { fadeInUp } from '@/lib/animations'
import { useReducedMotion } from '@/lib/useReducedMotion'
import { useRevealed } from '@/components/work/ProjectTransition'
import type { CaseStudyContent } from './content'

interface CaseStudyPageProps {
  content: CaseStudyContent
  /** The interactive UI shown beside the write-up. */
  children: React.ReactNode
  /** Extra content after the write-up, e.g. the full interactive UI. */
  after?: React.ReactNode
}

// Links to the project's case study slides. White on a tinted band; on hover it takes Kaizen gray-200
// (--neutral-100 is #F4F4F5 in light mode, and the matching dark surface in dark mode).
function CaseStudyButton({ slug }: { slug: string }) {
  return (
    <Link
      href={`/${slug}/case-study`}
      className="type-small shrink-0 whitespace-nowrap rounded-lg bg-hover-tint px-3 py-[7px] font-medium transition-colors duration-200 hover:bg-[var(--neutral-100)]"
      // Inline: the global `a { color: inherit }` rule outranks Tailwind's layered text colours.
      style={{ color: 'var(--primary)' }}
    >
      View case study
    </Link>
  )
}

// Shared layout for work case studies: breadcrumb, write-up on the left, interactive UI on the right.
const EASE_OUT = [0.22, 1, 0.36, 1] as const

export default function CaseStudyPage({ content, children, after }: CaseStudyPageProps) {
  // The page's own content comes in once any transition cover starts to fade (straight away on a direct visit),
  // one piece after another, so the cover gives way to the page instead of hiding a finished one.
  const revealed = useRevealed()
  const reducedMotion = useReducedMotion()
  const rise = (delay: number, y = 28, scale = 1) => ({
    initial: { opacity: 0, y, scale },
    animate: revealed ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y, scale },
    transition: reducedMotion ? { duration: 0 } : { duration: 0.9, delay: revealed ? delay : 0, ease: EASE_OUT },
  })

  const breadcrumb = (
  <nav aria-label="Breadcrumb" className="mb-8 lg:mb-12">
    <ol className="flex items-center gap-2 type-small">
      <li>
        <Link href="/" className="text-secondary hover:text-primary transition-colors">
          Home
        </Link>
      </li>
      <li aria-hidden="true" className="text-secondary">
        /
      </li>
      <li aria-current="page" className="text-primary">
        {content.projectName}
      </li>
    </ol>
  </nav>
  )

  // UI-first layout: a full-width tinted band (nav, headline, UI) above a white write-up.
  if (content.uiAbove) {
    return (
      <div className="min-h-screen overflow-x-hidden bg-background">
        <Header
          targetId="case-study-header"
          rootMargin="0px"
          homeHref="/"
          bandId="case-study-band"
          bandColor={content.tint ?? STAGE_TINTS[content.stageId]}
        />
        <div id="case-study-band" style={{ backgroundColor: content.tint ?? STAGE_TINTS[content.stageId] }}>
          <header id="case-study-header" className="px-6 lg:px-10 2xl:px-16">
            <SiteHeaderBar onTint />
          </header>
          <section className="pt-8 pb-8 lg:pb-10 px-6 lg:px-10 2xl:px-16">
            <div className="max-w-[1200px] mx-auto">
              <motion.div {...rise(0, 8)}>{breadcrumb}</motion.div>
              <div className="mb-8 flex items-start justify-between gap-6">
                <div className="max-w-[760px]">
                  <motion.h1 {...rise(0.12)} className="type-h2 text-primary">
                    {content.headline}
                  </motion.h1>
                  {content.meta && (
                    <motion.p {...rise(0.26, 16)} className="type-small text-secondary mt-3">
                      {content.meta}
                    </motion.p>
                  )}
                </div>
                <motion.div {...rise(0.2, 16)}>
                  <CaseStudyButton slug={content.slug} />
                </motion.div>
              </div>
              <VignetteContainer id={content.slug} allowOverflow>
                {/* The UI rises into place last, a little after the headline */}
                <motion.div {...rise(0.38, 64, 0.975)} style={{ transformOrigin: 'center top' }}>
                  {content.unstaged ? (
                    children
                  ) : (
                    <Stage id={content.stageId} frameless>
                      {children}
                    </Stage>
                  )}
                </motion.div>
              </VignetteContainer>
            </div>
          </section>
        </div>
        {!content.hideWriteUp && <section className="pt-8 lg:pt-10 pb-12 lg:pb-20 px-6 lg:px-10 2xl:px-16">
          <motion.div {...fadeInUp} className="max-w-[1200px] mx-auto">
            {content.columns ? (
              <>
                {content.body && (
                  <p className="type-body text-primary mb-10 max-w-[760px] whitespace-pre-line">
                    <LinkedText text={content.body} />
                  </p>
                )}
                <div className="grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">
                  {content.columns.map((column) => (
                    <div key={column.heading} className="min-w-0">
                      <h2 className="type-h3 text-primary">{column.heading}</h2>
                      {column.body && (
                        <p className="type-body text-primary mt-5 whitespace-pre-line">
                          <LinkedText text={column.body} />
                        </p>
                      )}
                      {column.stories && <DecisionStories stories={column.stories} alwaysExpanded />}
                    </div>
                ))}
                </div>
              </>
            ) : (
              <>
                {content.body && (
                  <p className="type-body text-primary max-w-[760px] whitespace-pre-line">
                    <LinkedText text={content.body} />
                  </p>
                )}
                {/* Each story gets its own column */}
                <div
                  className={`grid grid-cols-1 gap-10 md:gap-12 ${content.body ? 'mt-10' : ''} ${
                    content.decisionStories.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
                  }`}
                >
                  {content.decisionStories.map((story) => (
                    <div key={story.id} className="min-w-0 [&>div]:!mt-0">
                      <DecisionStories stories={[story]} alwaysExpanded />
                    </div>
                  ))}
                </div>
              </>
            )}
          </motion.div>
        </section>}
        {after}
        {content.footnote && (
          <footer className="px-6 pb-16 lg:px-10 lg:pb-24 2xl:px-16">
            <div className="mx-auto max-w-[1200px] border-t border-border-strong pt-6">
              <p className="type-small">{content.footnote}</p>
            </div>
          </footer>
        )}
      </div>
    )
  }

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Header targetId="case-study-header" rootMargin="0px" homeHref="/" />
      <header id="case-study-header" className="border-b border-border/50 px-6 lg:px-10 2xl:px-16">
        <SiteHeaderBar />
      </header>
      <section className="pt-8 pb-12 lg:pb-20 px-6 lg:px-10 2xl:px-16">
        <div className="max-w-[1200px] mx-auto">
          {breadcrumb}

          <VignetteContainer id={content.slug} allowOverflow>
            <motion.div {...fadeInUp}>
              <VignetteSplit
                columnsClass={content.wideUi ? 'xl:grid-cols-[360px_1fr] 2xl:grid-cols-[360px_1fr]' : undefined}
                title={
                  <div className="flex flex-col">
                    <h1 className="type-h2 text-primary">{content.headline}</h1>
                    {content.meta && <p className="type-small text-secondary mt-3">{content.meta}</p>}
                    <div className="mt-5">
                      <CaseStudyButton slug={content.slug} />
                    </div>
                    {content.body && (
                      <p className="type-body text-primary mt-5 whitespace-pre-line">
                        <LinkedText text={content.body} />
                      </p>
                    )}
                    <DecisionStories stories={content.decisionStories} alwaysExpanded />
                  </div>
                }
              >
                <div className="relative w-full min-w-0" style={{ overflow: 'visible' }}>
                  {content.unstaged ? (
                    children
                  ) : (
                    <Stage id={content.stageId} className={STAGE_PADDING}>
                      {children}
                    </Stage>
                  )}
                </div>
              </VignetteSplit>
            </motion.div>
          </VignetteContainer>
        </div>
      </section>
    </div>
  )
}

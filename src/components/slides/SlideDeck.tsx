'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize, X } from 'lucide-react'
import SiteHeaderBar from '@/components/SiteHeaderBar'
import { useReducedMotion } from '@/lib/useReducedMotion'
import { decks } from './decks'
import type { Slide } from './slides'

const CANVAS_W = 1280
const CANVAS_H = 720

const CARD_SHADOW =
  'shadow-[0_1px_2px_rgba(0,0,0,0.05),0_8px_16px_-8px_rgba(0,0,0,0.08),0_32px_64px_-24px_rgba(0,0,0,0.22)]'

const arrowButton =
  'flex h-9 w-9 items-center justify-center rounded-lg text-primary transition-colors duration-200 hover:bg-hover-tint disabled:opacity-30 disabled:hover:bg-transparent'

// Presentation mode: just the slide, scaled to fill the browser window on black. It does not take over the screen,
// so other windows and apps stay available. Arrow keys, space and a click move on;
// the controls appear when the mouse moves; Escape leaves.
function PresentMode({ slides, index, go, onExit }: { slides: Slide[]; index: number; go: (i: number) => void; onExit: () => void }) {
  const reducedMotion = useReducedMotion()
  const [size, setSize] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }))
  const [controls, setControls] = useState(true)
  const hideTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const last = slides.length - 1

  useEffect(() => {
    const update = () => setSize({ w: window.innerWidth, h: window.innerHeight })
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  // Arrow keys are handled by the deck; space and enter also move on here.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onExit()
      else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault()
        go(index + 1)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, index, onExit])

  const showControls = () => {
    setControls(true)
    clearTimeout(hideTimer.current)
    hideTimer.current = setTimeout(() => setControls(false), 2200)
  }
  useEffect(() => {
    hideTimer.current = setTimeout(() => setControls(false), 2200)
    return () => clearTimeout(hideTimer.current)
  }, [])

  const scale = Math.min(size.w / CANVAS_W, size.h / CANVAS_H)
  const slide = slides[index]

  return (
    <div
      role="dialog"
      aria-label="Presentation"
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-black ${controls ? '' : 'cursor-none'}`}
      onMouseMove={showControls}
      onClick={() => go(index + 1)}
    >
      <div className="relative overflow-hidden" style={{ width: CANVAS_W * scale, height: CANVAS_H * scale }}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={slide.id}
            className="absolute left-0 top-0 origin-top-left"
            style={{ width: CANVAS_W, height: CANVAS_H, transform: `scale(${scale})` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.2 }}
          >
            {slide.render()}
          </motion.div>
        </AnimatePresence>
      </div>
      <div
        className={`absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/70 to-transparent px-6 pb-5 pt-12 text-white transition-opacity duration-300 ${controls ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-1">
          <button type="button" className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-white/15 disabled:opacity-30" onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous slide">
            <ChevronLeft size={20} />
          </button>
          <button type="button" className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-white/15 disabled:opacity-30" onClick={() => go(index + 1)} disabled={index === last} aria-label="Next slide">
            <ChevronRight size={20} />
          </button>
          <span className="type-small ml-3 tabular-nums text-white/80">
            {index + 1} / {slides.length}
          </span>
        </div>
        <button type="button" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-white/15" onClick={onExit}>
          <X size={16} /> Exit
        </button>
      </div>
    </div>
  )
}

export default function SlideDeck({ deck: deckSlug }: { deck: string }) {
  const deck = decks[deckSlug]
  const { slides, tint } = deck
  const reducedMotion = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [presenting, setPresenting] = useState(false)
  const exitPresenting = useCallback(() => setPresenting(false), [])
  const [scale, setScale] = useState(1)
  const frame = useRef<HTMLDivElement>(null)
  const last = slides.length - 1
  const hasNotes = slides.some((s) => s.notes.length > 0)

  // The page and its footer take the project's tint, so no white shows beneath the slides.
  useEffect(() => {
    const previous = [document.documentElement.style.backgroundColor, document.body.style.backgroundColor]
    document.documentElement.style.backgroundColor = tint
    document.body.style.backgroundColor = tint
    return () => {
      document.documentElement.style.backgroundColor = previous[0]
      document.body.style.backgroundColor = previous[1]
    }
  }, [tint])

  // The slide number lives in the URL hash (#4), so a slide can be linked to.
  useEffect(() => {
    const fromHash = () => {
      const n = Number.parseInt(window.location.hash.slice(1), 10)
      if (n >= 1 && n <= slides.length) setIndex(n - 1)
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [slides.length])

  const go = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(last, next))
      setIndex(clamped)
      window.history.replaceState(null, '', `#${clamped + 1}`)
    },
    [last],
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === 'ArrowRight' || e.key === 'PageDown') go(index + 1)
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(index - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, index])

  // The 1280 x 720 canvas scales to whatever width the frame has.
  useEffect(() => {
    const el = frame.current
    if (!el) return
    const update = () => setScale(el.clientWidth / CANVAS_W)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const slide = slides[index]

  return (
    <div className="overflow-x-hidden">
      <div style={{ backgroundColor: tint }}>
        <header className="px-6 lg:px-10 2xl:px-16">
          <SiteHeaderBar onTint />
        </header>
        <section className="px-6 pb-8 pt-8 lg:px-10 lg:pb-10 2xl:px-16">
          <div className="mx-auto max-w-[1200px]">
            <nav aria-label="Breadcrumb" className="mb-8 lg:mb-10">
              <ol className="type-small flex items-center gap-2">
                <li>
                  <Link href="/" className="text-secondary transition-colors hover:text-primary">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true" className="text-secondary">
                  /
                </li>
                <li>
                  <Link href={`/${deck.slug}`} className="text-secondary transition-colors hover:text-primary">
                    {deck.projectName}
                  </Link>
                </li>
                <li aria-hidden="true" className="text-secondary">
                  /
                </li>
                <li aria-current="page" className="text-primary">
                  Case study
                </li>
              </ol>
            </nav>

            <div className="mb-4 flex justify-end">
              <button
                type="button"
                onClick={() => setPresenting(true)}
                className="type-small flex items-center gap-2 rounded-full bg-hover-tint px-4 py-1.5 text-primary transition-colors duration-200 hover:bg-[var(--neutral-100)]"
              >
                <Maximize size={14} />
                Present
              </button>
            </div>

            <div
              ref={frame}
              className={`relative w-full overflow-hidden rounded-2xl bg-background-elevated ${CARD_SHADOW}`}
              style={{ aspectRatio: `${CANVAS_W} / ${CANVAS_H}` }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${slide.label}, slide ${index + 1} of ${slides.length}`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={slide.id}
                  className="absolute left-0 top-0 origin-top-left"
                  style={{ width: CANVAS_W, height: CANVAS_H, transform: `scale(${scale})` }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reducedMotion ? 0 : 0.2 }}
                >
                  {slide.render()}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-1">
                <button type="button" className={arrowButton} onClick={() => go(index - 1)} disabled={index === 0} aria-label="Previous slide">
                  <ChevronLeft size={18} />
                </button>
                <button type="button" className={arrowButton} onClick={() => go(index + 1)} disabled={index === last} aria-label="Next slide">
                  <ChevronRight size={18} />
                </button>
              </div>
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Slides">
                {slides.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Slide ${i + 1}: ${s.label}`}
                    title={s.label}
                    onClick={() => go(i)}
                    className="group flex h-6 items-center px-0.5"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-200 ${i === index ? 'w-6 bg-primary' : 'w-1.5 bg-primary opacity-25 group-hover:opacity-50'}`}
                    />
                  </button>
                ))}
              </div>
              <div className="type-small tabular-nums">
                {index + 1} / {slides.length}
              </div>
            </div>
          </div>
        </section>
      </div>

      {presenting && <PresentMode slides={slides} index={index} go={go} onExit={exitPresenting} />}

      {hasNotes && (
      <section className="px-6 pb-16 pt-12 lg:px-10 lg:pb-24 lg:pt-16 2xl:px-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="max-w-[760px]">
            <h2 className="type-label">Presenter notes · {slide.label}</h2>
            {slide.notes.length ? (
              <div className="mt-4">
                {slide.notes.map((line, i) =>
                  line ? (
                    <p key={i} className="type-body text-primary">
                      {line}
                    </p>
                  ) : (
                    <div key={i} className="h-4" />
                  ),
                )}
              </div>
            ) : (
              <p className="type-body mt-4 text-secondary">No notes for this slide.</p>
            )}
          </div>
        </div>
      </section>
      )}
    </div>
  )
}

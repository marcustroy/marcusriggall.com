import type { ReactNode } from 'react'

/**
 * The shape of a case study written with CaseStudyTemplate.
 * Required fields are the sections every case study has; the optional ones are left out when a project has nothing for them.
 * Copy `example.tsx` to start a new one.
 */
export interface CaseStudyTemplateContent {
  slug: string
  /** Project name, shown in the breadcrumb. */
  projectName: string
  /** One sentence: what changed, and for whom. */
  headline: string
  /** Company and year, e.g. "Culture Amp, 2026". */
  meta?: string
  /** Tinted band behind the header and hero (any CSS colour). */
  tint?: string

  /** Role, ownership, partners and timing: the table under the hero. */
  overview: {
    role: string
    /** What I owned, in a sentence or two. */
    owned: string
    /** Who I worked with, by function. */
    partners: string[]
    /** When the work happened, e.g. "December 2025 to April 2026". */
    when: string
  }
  /** Shown above the overview when details are changed or hidden, e.g. "Details changed to respect confidentiality." */
  confidentialityNote?: string

  /** The Quick read: everything a skimming reader needs. */
  shortVersion: {
    problem: string
    /** Bullets: the specific things I did. */
    didThis: string[]
    /** One honest takeaway. */
    learnt: string
  }

  /** Deep dive sections, in reading order. */
  context: { title: string; body: string }
  research: {
    title?: string
    /** How the research was done, e.g. "12 customer interviews, usage data, support tickets". */
    methods: string[]
    findings: { title: string; body: string }[]
  }
  /** A short process line, e.g. Discover, Direction, Prototype, Test, Ship. */
  process?: { label: string; title: string }[]
  decisions: {
    title: string
    /** What we decided. */
    call: string
    /** What pulled the other way. */
    tension: string
    /** Why we chose it. */
    why: string
  }[]
  /** Options weighed. Leave out when there were no real trade-offs. */
  tradeOffs?: {
    title: string
    /** What we chose. */
    chose: string
    /** What we gave up or rejected. */
    gaveUp: string
    why: string
  }[]
  /** Key UI pieces. Each can embed a live component or an image through `visual`. */
  uiComponents?: {
    name: string
    description: string
    visual?: ReactNode
  }[]
  challenges: { title: string; body: string }[]
  outcome: {
    summary: string
    /** Numbers, with what they were measured against. */
    metrics?: { value: string; label: string }[]
  }
  reflection: {
    body: string
    /** What I'd do differently. */
    differently: { title: string; body: string }[]
  }
  /** Working files behind the case study (personas, journey maps, specs). */
  artefacts?: { type: string; title: string; description: string; href: string }[]
}

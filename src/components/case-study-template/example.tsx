import type { CaseStudyTemplateContent } from './types'

/**
 * Placeholder content for the case study template. To write a new case study:
 * 1. Copy this file and replace every bracketed line.
 * 2. Delete the optional sections (process, tradeOffs, uiComponents, artefacts, confidentialityNote) you don't need.
 * 3. Render it with <CaseStudyTemplate content={...}>, passing the hero UI as children.
 */
export const exampleCaseStudy: CaseStudyTemplateContent = {
  slug: 'case-study-template',
  projectName: '[Project name]',
  headline: '[One sentence: what changed, and for whom]',
  meta: '[Company, year]',

  overview: {
    role: '[Your title and what you led, e.g. Lead Product Designer, owning the design end to end]',
    owned: '[What you owned: the scope, the decisions, the outcomes you were accountable for]',
    partners: ['[Product]', '[Engineering]', '[Research]', '[Content design]'],
    when: '[Month year to month year]',
  },
  confidentialityNote: '[Remove this if nothing is hidden. Otherwise say what was changed and why.]',

  shortVersion: {
    problem: '[The customer or business problem, in two sentences.]',
    didThis: ['[The first thing you did]', '[The second thing you did]', '[The third thing you did]'],
    learnt: '[One honest takeaway.]',
  },

  context: {
    title: 'The problem',
    body: '[Who had the problem, what it cost them, and why it mattered to the business now.]',
  },
  research: {
    methods: ['[Customer interviews (n = )]', '[Usage data]', '[Support and feedback themes]'],
    findings: [
      { title: '[Finding one]', body: '[What you learnt, and what it changed.]' },
      { title: '[Finding two]', body: '[What you learnt, and what it changed.]' },
    ],
  },
  process: [
    { label: 'Discover', title: '[Reframe]' },
    { label: 'Direction', title: '[Principles]' },
    { label: 'Prototype', title: '[In code]' },
    { label: 'Test', title: '[With users]' },
    { label: 'Ship', title: '[Rolled out]' },
  ],
  decisions: [
    {
      title: '[Decision one]',
      call: '[What we decided.]',
      tension: '[What pulled the other way.]',
      why: '[Why we chose it.]',
    },
    {
      title: '[Decision two]',
      call: '[What we decided.]',
      tension: '[What pulled the other way.]',
      why: '[Why we chose it.]',
    },
  ],
  tradeOffs: [
    {
      title: '[The trade-off]',
      chose: '[The option you took.]',
      gaveUp: '[What you gave up or rejected.]',
      why: '[Why it was worth it.]',
    },
  ],
  uiComponents: [
    {
      name: '[Component name]',
      description: '[What it does, its states, and what it is built from.]',
      visual: <p className="type-small text-secondary">[Embed the live component or an image here]</p>,
    },
  ],
  challenges: [
    { title: '[Challenge one]', body: '[What went wrong or was hard, and how you handled it.]' },
    { title: '[Challenge two]', body: '[What went wrong or was hard, and how you handled it.]' },
  ],
  outcome: {
    summary: '[What shipped, and what changed for customers and the business.]',
    metrics: [
      { value: '[+0%]', label: '[Metric, and what it was measured against]' },
      { value: '[0]', label: '[Metric, and what it was measured against]' },
      { value: '[0%]', label: '[Metric, and what it was measured against]' },
    ],
  },
  reflection: {
    body: '[The biggest shift in your thinking, and what you would tell someone starting similar work.]',
    differently: [
      { title: '[What you would change]', body: '[Why, and what you would do instead.]' },
      { title: '[What you would change]', body: '[Why, and what you would do instead.]' },
    ],
  },
  artefacts: [
    { type: '[Journey map]', title: '[Title]', description: '[What it shows.]', href: '#' },
  ],
}

import type { CaseStudyTemplateContent } from './types'

// The Performance Culture Quadrant case study. Facts come from the project page; bracketed lines are still to be written.
export const pcqCaseStudy: CaseStudyTemplateContent = {
  slug: 'performance-culture-quadrant',
  projectName: 'Performance Culture Quadrant',
  headline:
    'Connecting engagement and performance confidence to help organisations understand their culture and identify the path to Peak Performance',
  meta: 'Culture Amp, 2026',
  tint: 'var(--tint-culture-quadrant)',

  overview: {
    role: 'Lead Product Designer',
    owned:
      'I led product design for the release of the Performance Culture Quadrant, transforming people science research into a scaleable and useable experience.',
    partners: ['People Science', 'Product', 'Product Marketing', 'Engineering', 'Data Science'],
    when: '[Month year] to March 2026 (launched to all Engage customers)',
  },

  shortVersion: {
    problem:
      'Engagement was the metric organisations used to understand their culture, but customers wanted a more holistic view of their organisation.',
    didThis: [
      'Turned People Science research into a scalable, usable experience: one view of Engaging Culture and Performance Confidence.',
      'Started in Figma for easy collaboration, then moved to prototypes built with Claude Code and the [Design Sandbox](/design-sandbox), using real survey data.',
      '[The decision or outcome you are proudest of]',
    ],
    learnt: '[One honest takeaway.]',
  },

  context: {
    title: 'The problem',
    body: "Engagement has been the metric organisations use to understand their culture, but customers were searching for a more holistic view of their organisation. The Performance Culture Quadrant combines the two outcomes that now matter most, Engaging Culture and Performance Confidence, into one view that provides a holistic picture of the employee experience.",
  },
  research: {
    methods: [
      "Culture Amp's research across about 1,800 organisations",
      'Prototype testing with participants, on real survey data',
      '[Customer interviews (n = )]',
    ],
    findings: [
      {
        title: 'Peak Performance organisations did better',
        body: "Culture Amp's research found that organisations in the Peak Performance state, where engagement and performance confidence are both high, had a median two-year share price increase of about 36%, while other organisations saw a median decline of about 11%. Read [the science behind it.](https://www.cultureamp.com/blog/science-behind-pcq)",
      },
      { title: '[Finding from customer testing]', body: '[What you learnt, and what it changed.]' },
    ],
  },
  process: [
    { label: 'Discover', title: '[Reframe]' },
    { label: 'Direction', title: '[Culture states]' },
    { label: 'Prototype', title: 'In code, on real data' },
    { label: 'Test', title: '[With customers]' },
    { label: 'Ship', title: 'March 2026' },
  ],
  decisions: [
    {
      title: 'Prototype with Claude Code on real survey data',
      call: 'Early concepts were created in Figma, then quickly moved to prototyping using Claude Code and the [Design Sandbox](/design-sandbox).',
      tension: 'Figma made collaboration easy.',
      why: 'Leveraging AI allowed prototypes to be created and iterated on quickly. Building on top of the existing codebase meant participants tested an experience that used real survey data and felt like using the Culture Amp product.',
    },
    {
      title: '[Decision two]',
      call: '[What we decided.]',
      tension: '[What pulled the other way.]',
      why: '[Why we chose it.]',
    },
  ],
  challenges: [
    { title: '[Challenge one]', body: '[What was hard, and how you handled it.]' },
    { title: '[Challenge two]', body: '[What was hard, and how you handled it.]' },
  ],
  outcome: {
    summary:
      'The PCQ launched to all Engage customers in March 2026. It shows customers where they sit, which groups are pulling the result up or down, and what to do next.\n\nSee [the Performance Culture Quadrant](https://www.cultureamp.com/platform/engage/performance-culture-quadrant) and [the science behind it.](https://www.cultureamp.com/blog/science-behind-pcq)',
    metrics: [{ value: '[0%]', label: '[Metric, and what it was measured against]' }],
  },
  reflection: {
    body: '[The biggest shift in your thinking, and what you would tell someone starting similar work.]',
    differently: [{ title: '[What you would change]', body: '[Why, and what you would do instead.]' }],
  },
}

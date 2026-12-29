import type { CaseStudyTemplateContent } from './types'

// Heatmap Survey Comparisons. Facts come from the project page; bracketed lines are still to be written.
export const heatmapCaseStudy: CaseStudyTemplateContent = {
  slug: 'heatmap-survey-comparisons',
  projectName: 'Heatmap Survey Comparisons',
  headline:
    'Comparisons across surveys help customers understand how results change over time, across teams, and against benchmarks in a single view',
  meta: 'Culture Amp',

  overview: {
    role: 'Lead Product Designer',
    owned: '[What you owned: the experience from concept to launch, and the decisions behind it]',
    partners: ['[Product]', '[Engineering]', '[Research]', '[Content design]'],
    when: '[Month year] to [month year]',
  },

  shortVersion: {
    problem:
      'Customers could compare results to a previous survey in every report except the Heatmap, the report they use most.',
    didThis: ['[The first thing you did]', '[The second thing you did]', '[The third thing you did]'],
    learnt: '[One honest takeaway.]',
  },

  context: {
    title: 'The problem',
    body: `Customers could compare results to a previous survey in every report except the Heatmap. The Heatmap inherently provides a high-level comparative view, but customers identify change over time.

The work supported two strategic priorities.

Deliver new, unique and valued workforce insights: giving customers the insights and data they need to drive decision making and action.

Improve the admin experience for enterprises: making the experience more consistent when navigating between reports.`,
  },
  research: {
    methods: ['Customer research on how the Heatmap is used', 'Pendo feedback', '[Prototype testing (n = )]'],
    findings: [
      {
        title: 'Customers use the Heatmap to build a picture of what is happening and why',
        body: `When customers use the Heatmap, their intent is to build a picture of what is happening and why. They want to answer questions like:
• Is this group changing over time?
• How does their experience compare with the rest of the company?`,
      },
      {
        title: 'The Heatmap is the most used report, and customers were asking',
        body: 'Over the 12 months before this work, Pendo feedback averaged 8.6 requests per quarter, with each request averaging $62k ARR.',
      },
    ],
  },
  decisions: [
    {
      title: '[Decision one]',
      call: '[What we decided.]',
      tension: '[What pulled the other way.]',
      why: '[Why we chose it.]',
    },
  ],
  challenges: [{ title: '[Challenge one]', body: '[What was hard, and how you handled it.]' }],
  outcome: {
    summary: `We defined success as:
• A reduction in feedback logged in Pendo
• The percentage of users selecting survey comparison within the first 6 months of release, accounting for lower usage outside of survey season
• An increase in Heatmap CSAT from 60%

[What shipped, and how those measures moved.]`,
    metrics: [{ value: '[0%]', label: '[Metric, and what it was measured against]' }],
  },
  reflection: {
    body: '[The biggest shift in your thinking, and what you would tell someone starting similar work.]',
    differently: [{ title: '[What you would change]', body: '[Why, and what you would do instead.]' }],
  },
}

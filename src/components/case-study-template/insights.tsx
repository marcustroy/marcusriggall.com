import type { CaseStudyTemplateContent } from './types'

// Insights Explorer. Facts come from the project page; bracketed lines are still to be written.
export const insightsCaseStudy: CaseStudyTemplateContent = {
  slug: 'insights-explorer',
  projectName: 'Insights Explorer',
  headline:
    'Bringing demographic insights into the Heatmap so customers can see what is happening across the organisation, and why',
  meta: 'Culture Amp, 2026',

  overview: {
    role: 'Lead Product Designer',
    owned: '[What you owned: the experience from concept to launch, and the decisions behind it]',
    partners: ['[Product]', '[Engineering]', '[Research]', '[Content design]'],
    when: '[Month year] to [month year]',
  },

  shortVersion: {
    problem:
      'Customers use the Heatmap to find areas of opportunity, but understanding the reasons behind them means navigating multiple reports.',
    didThis: ['[The first thing you did]', '[The second thing you did]', '[The third thing you did]'],
    learnt: '[One honest takeaway.]',
  },

  context: {
    title: 'The problem',
    body: `Customers use the Heatmap to identify areas of opportunity across the organisation, but understanding the reasons behind them requires navigating multiple reports.

The work supported two strategic priorities.

Deliver new, unique and valued workforce insights: providing customers with the insights and data they need to drive decision making and action.

Improve the admin experience for enterprises: a first step towards providing customers with contextual insight.`,
  },
  research: {
    methods: ['[Customer interviews (n = )]', '[Usage data]', '[Prototype testing (n = )]'],
    findings: [
      {
        title: 'Answers were spread across several reports',
        body: `To understand a result, customers need to look across:
• Trend of scores over time
• Neutral and unfavorable scores
• The intersection of demographics driving the results
• Comments to understand the why`,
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
    summary: `Success metrics:
• Increase Heatmap CSAT from a baseline of 47%
• Percentage of users who view the drawer (activation)
• Average number of views of the drawer (adoption)

[What shipped, and how those measures moved.]`,
    metrics: [{ value: '[0%]', label: '[Metric, and what it was measured against]' }],
  },
  reflection: {
    body: '[The biggest shift in your thinking, and what you would tell someone starting similar work.]',
    differently: [{ title: '[What you would change]', body: '[Why, and what you would do instead.]' }],
  },
}

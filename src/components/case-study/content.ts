import type { DecisionStory } from '@/components/vignettes/shared/DecisionStories'
import { prototypingContent } from '@/components/vignettes/prototyping/content'

export interface CaseStudyContent {
  /** URL segment, e.g. "heatmap-survey-comparisons" */
  slug: string
  /** Which tinted frame (see Stage) the interactive UI sits in. */
  stageId: string
  /** Give the interactive UI a wider column, with a narrower write-up beside it. */
  wideUi?: boolean
  /** Stack the layout with the UI above the write-up. */
  uiAbove?: boolean
  /** Overrides the band colour (defaults to the project's tint in Stage). */
  tint?: string
  /** Short line under the headline, e.g. company and year. */
  meta?: string
  projectName: string
  headline: string
  body: string
  /** Splits the write-up into headed columns (UI-first layout only), in place of body and decisionStories. */
  columns?: { heading: string; body?: string; stories?: DecisionStory[] }[]
  /** Don't show the columns or body on the page (the slides still use them); the page carries the same content elsewhere. */
  hideWriteUp?: boolean
  /** The UI brings its own tinted frame, so skip the shared Stage. */
  unstaged?: boolean
  /** A closing line at the very bottom of the page. */
  footnote?: string
  decisionStories: DecisionStory[]
}

export const caseStudies: Record<string, CaseStudyContent> = {
  'design-sandbox': {
    slug: 'design-sandbox',
    stageId: 'prototyping',
    uiAbove: true,
    // Zara Hussain's avatar circle in the sandbox UI: #8B5CF6 at 12% over white.
    tint: 'var(--tint-design-sandbox)',
    projectName: prototypingContent.projectName,
    headline: 'Internal repository to make AI prototyping faster and easier for designers and product managers',
    meta: 'Culture Amp, 2025',
    body: prototypingContent.body,
    decisionStories: prototypingContent.decisionStories,
  },
  'heatmap-survey-comparisons': {
    slug: 'heatmap-survey-comparisons',
    stageId: 'heatmap-comparisons',
    uiAbove: true,
    hideWriteUp: true,
    projectName: 'Heatmap Survey Comparisons',
    headline:
      'Comparisons across surveys help customers understand how results change over time, across teams, and against benchmarks in a single view',
    body: '',
    decisionStories: [
      {
        id: 'customer-problem',
        title: 'Customer problem',
        story: `Customers could compare results to a previous survey in every report except the Heatmap. The Heatmap inherently provides a high-level comparative view, but customers identify change over time.

Our research showed that when customers use the Heatmap, their intent is to build a picture of what is happening and why. They want to answer questions like:
• Is this group changing over time?
• How does their experience compare with the rest of the company?`,
      },
      {
        id: 'strategic-alignment',
        title: 'Strategic alignment',
        story: `The work supported two strategic priorities;

Deliver new, unique and valued workforce insights: giving customers the insights and data they need to drive decision making and action.

Improve the admin experience for enterprises: making the experience more consistent when navigating between reports.

We defined success as:
• A reduction in feedback logged in Pendo
• The percentage of users selecting survey comparison within the first 6 months of release, accounting for lower usage outside of survey season
• An increase in Heatmap CSAT from 60%

The Heatmap is the most used report, and over the 12 months preceding this work, Pendo feedback averaged 8.6 requests per quarter, with each request averaging $62k ARR.`,

      },
    ],
  },
  'insights-explorer': {
    slug: 'insights-explorer',
    stageId: 'insights-explorer',
    uiAbove: true,
    hideWriteUp: true,
    projectName: 'Insights Explorer',
    headline:
      'Bringing demographic insights into the Heatmap so customers can see what is happening across the organisation, and why',
    meta: 'Culture Amp, 2026',
    body: '',
    decisionStories: [
      {
        id: 'customer-problem',
        title: 'Customer problem',
        story: `Customers use the Heatmap to identify areas of opportunity across the organisation, but understanding the reasons behind them requires navigating multiple reports.

They need to look across:
• Trend of scores over time
• Neutral and unfavorable scores
• The intersection of demographics driving the results
• Comments to understand the why`,
      },
      {
        id: 'strategic-alignment',
        title: 'Strategic alignment',
        story: `The work supported two strategic priorities;

Deliver new, unique and valued workforce insights: providing customers with the insights and data they need to drive decision making and action.

Improve the admin experience for enterprises: a first step towards providing customers with contextual insight.

Success metrics:
• Increase Heatmap CSAT from a baseline of 47%
• Percentage of users who view the drawer (activation)
• Average number of views of the drawer (adoption)`,
      },
    ],
  },
  'performance-culture-quadrant': {
    slug: 'performance-culture-quadrant',
    stageId: 'culture-quadrant',
    unstaged: true,
    hideWriteUp: true,
    uiAbove: true,
    meta: 'Culture Amp, 2026',
    projectName: 'Performance Culture Quadrant',
    headline:
      'Connecting engagement and performance confidence to help organisations understand their culture and identify the path to Peak Performance',
    body: 'The Performance Culture Quadrant maps Workplace Engagement and Performance Confidence into culture states, backed by Culture Amp People Science, enabling organisations to see where they sit, how they compare to benchmarks and identify groups in need of support. The Insights Explorer allows leaders to dig into the data behind the favorable score, while Coach helps leaders explore survey themes, understand their results and decide on the next best action.',
    decisionStories: [],
    columns: [
      {
        heading: 'Customer and business impact',
        body: `Engagement has been the metric organisations use to understand their culture, but customers were searching for a more holistic view of their organisation. The Performance Culture Quadrant combines the two outcomes that now matter most, Engaging Culture and Performance Confidence, into one view that provides a holistic picture of the employee experience.

The PCQ launched to all Engage customers in March 2026. Culture Amp's research across about 1,800 organisations found that those in the Peak Performance state, where engagement and performance confidence are both high, had a median two-year share price increase of about 36%, while other organisations saw a median decline of about 11%. The PCQ shows customers where they sit, which groups are pulling the result up or down, and what to do next.

[The Performance Culture Quadrant](https://www.cultureamp.com/platform/engage/performance-culture-quadrant) and [the science behind it.](https://www.cultureamp.com/blog/science-behind-pcq)
`,
      },
      {
        heading: 'My role',
        body: `I led product design for the release of the Performance Culture Quadrant, partnering with People Science, Product, Product Marketing, Engineering and Data Science to transform people science research into a scaleable and useable experience.

Early concepts were created in Figma to allow for ease of collaboration, but quickly moved to prototyping using Claude Code and the [Design Sandbox](/design-sandbox) to create an experience that used real survey data while providing an experience that felt like using the Culture Amp Product.

Leveraging AI allowed prototypes to be created and iterated on quickly, with building on top of the existing codebase allowing for testing an experience that felt real for participants.`,
      },
    ],
  },
  'sensitive-comments-management': {
    slug: 'sensitive-comments-management',
    stageId: 'sensitive-comments',
    wideUi: true,
    projectName: 'Sensitive Comments Management',
    headline: 'Leveraging AI to identify sensitive comments to be reviewed and redacted',
    body: 'Case study in progress',
    decisionStories: [],
  },
}

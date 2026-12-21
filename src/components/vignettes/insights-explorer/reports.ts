// The reports a user can pick from "Select report" on the Insights Explorer page. Each is a department's
// results for the 2025 Engagement Survey, so the page and the insights drawer read differently for each.

export type Split = [number, number, number]; // favorable, neutral, unfavorable

export interface QuestionResult {
  title: string;
  factor: string;
  split: Split;
  /** Difference from the company overall, in percentage points */
  delta: number;
}

export interface FocusArea extends QuestionResult {
  impact: 'High' | 'Medium';
}

export interface ReportData {
  name: string;
  responses: number;
  invited: number;
  /** Engagement key factor */
  split: Split;
  delta: number;
  doingWell: QuestionResult[];
  opportunities: QuestionResult[];
  focusAreas: FocusArea[];
  spread: [string, string][];
  /** Favorable and neutral share at each survey, oldest first. Unfavorable is the remainder. */
  trend: { favorable: number[]; neutral: number[] };
}

export const participationRate = (r: ReportData) => Math.round((r.responses / r.invited) * 100);

const QUESTIONS = {
  time: { title: 'I am able to arrange time out from work when I need to', factor: 'Work & Life Blend' },
  perf: { title: 'My job performance is evaluated fairly', factor: 'Feedback & Recognition' },
  space: { title: 'Our physical workspace is enjoyable to work in', factor: 'Enablement' },
  dev: { title: 'Hooli is a great company for me to make a contribution to my development', factor: 'Learning & Development' },
  vision: { title: 'The leaders at Hooli have communicated a vision that motivates me', factor: 'Leadership' },
  inform: { title: 'The leaders at Hooli keep people informed about what is happening', factor: 'Leadership' },
  collab: { title: 'People in my team work well together', factor: 'Collaboration & Communication' },
  tools: { title: 'I have the tools and resources I need to do my job well', factor: 'Enablement' },
  recog: { title: 'I receive appropriate recognition for my contributions', factor: 'Feedback & Recognition' },
  innov: { title: 'I am encouraged to try new ways of doing things', factor: 'Innovation' },
  align: { title: 'I understand how my work contributes to company goals', factor: 'Alignment & Involvement' },
  manager: { title: 'My manager supports my professional growth', factor: 'Manager' },
} as const;

type QuestionId = keyof typeof QUESTIONS;

const q = (id: QuestionId, split: Split, delta: number): QuestionResult => ({ ...QUESTIONS[id], split, delta });
const focus = (id: QuestionId, impact: 'High' | 'Medium', split: Split, delta: number): FocusArea => ({ ...q(id, split, delta), impact });

// Neutral is a share of whoever is not favorable
const neutralFrom = (favorable: number[], share: number) => favorable.map((f) => Math.round((100 - f) * share));

export const REPORT_DATA: ReportData[] = [
  {
    name: 'Customer Support',
    responses: 14,
    invited: 14,
    split: [51, 12, 37],
    delta: -18,
    doingWell: [q('time', [93, 0, 7], 5), q('perf', [93, 0, 7], 14), q('space', [93, 0, 7], 1)],
    opportunities: [q('dev', [50, 14, 36], -26), q('vision', [43, 28, 29], -27), q('inform', [43, 28, 29], -29)],
    focusAreas: [focus('dev', 'High', [50, 14, 36], -26), focus('vision', 'High', [43, 28, 29], -27), focus('inform', 'Medium', [43, 28, 29], -29)],
    spread: [
      ['Gender', '51% (Group: Woman)'],
      ['Manager Name', '51% (Group: All Results)'],
      ['Remote Status', '49% (Group: Hybrid)'],
    ],
    trend: {
      favorable: [52, 47, 50, 55, 58, 50, 57, 63, 60, 65, 72],
      neutral: [23, 23, 19, 20, 15, 20, 20, 11, 16, 10, 12],
    },
  },
  {
    name: 'Design',
    responses: 9,
    invited: 10,
    split: [68, 18, 14],
    delta: 6,
    doingWell: [q('tools', [90, 5, 5], 8), q('collab', [88, 6, 6], 11), q('innov', [86, 7, 7], 9)],
    opportunities: [q('space', [58, 21, 21], -9), q('recog', [61, 17, 22], -6), q('time', [64, 16, 20], -4)],
    focusAreas: [focus('space', 'High', [58, 21, 21], -9), focus('recog', 'Medium', [61, 17, 22], -6), focus('time', 'Medium', [64, 16, 20], -4)],
    spread: [
      ['Tenure', '62% (Group: 1-2 years)'],
      ['Gender', '66% (Group: Man)'],
      ['Location', '71% (Group: Melbourne)'],
    ],
    trend: { favorable: [58, 56, 60, 61, 59, 63, 62, 65, 64, 66, 68], neutral: neutralFrom([58, 56, 60, 61, 59, 63, 62, 65, 64, 66, 68], 0.55) },
  },
  {
    name: 'Finance',
    responses: 22,
    invited: 24,
    split: [44, 26, 30],
    delta: -12,
    doingWell: [q('perf', [86, 9, 5], 3), q('align', [82, 10, 8], 2), q('manager', [80, 12, 8], -1)],
    opportunities: [q('dev', [31, 29, 40], -21), q('inform', [35, 27, 38], -18), q('vision', [38, 26, 36], -15)],
    focusAreas: [focus('dev', 'High', [31, 29, 40], -21), focus('inform', 'High', [35, 27, 38], -18), focus('vision', 'Medium', [38, 26, 36], -15)],
    spread: [
      ['Tenure', '38% (Group: 3-5 years)'],
      ['Gender', '44% (Group: Woman)'],
      ['Level', '41% (Group: Manager)'],
    ],
    trend: { favorable: [55, 53, 51, 52, 49, 50, 47, 48, 46, 45, 44], neutral: neutralFrom([55, 53, 51, 52, 49, 50, 47, 48, 46, 45, 44], 0.45) },
  },
  {
    name: 'Legal',
    responses: 6,
    invited: 6,
    split: [78, 11, 11],
    delta: 14,
    doingWell: [q('manager', [100, 0, 0], 19), q('time', [92, 8, 0], 9), q('collab', [92, 0, 8], 7)],
    opportunities: [q('space', [67, 17, 16], -4), q('tools', [72, 14, 14], -2), q('recog', [69, 16, 15], -5)],
    focusAreas: [focus('space', 'High', [67, 17, 16], -4), focus('tools', 'Medium', [72, 14, 14], -2), focus('recog', 'Medium', [69, 16, 15], -5)],
    spread: [
      ['Remote Status', '78% (Group: Remote)'],
      ['Tenure', '70% (Group: 5+ years)'],
      ['Gender', '74% (Group: Woman)'],
    ],
    trend: { favorable: [64, 66, 65, 69, 70, 72, 71, 74, 75, 77, 78], neutral: neutralFrom([64, 66, 65, 69, 70, 72, 71, 74, 75, 77, 78], 0.5) },
  },
  {
    name: 'Marketing',
    responses: 17,
    invited: 19,
    split: [57, 19, 24],
    delta: -5,
    doingWell: [q('innov', [88, 6, 6], 10), q('collab', [85, 9, 6], 7), q('align', [82, 10, 8], 4)],
    opportunities: [q('vision', [41, 27, 32], -16), q('dev', [46, 22, 32], -12), q('inform', [49, 20, 31], -9)],
    focusAreas: [focus('vision', 'High', [41, 27, 32], -16), focus('dev', 'High', [46, 22, 32], -12), focus('inform', 'Medium', [49, 20, 31], -9)],
    spread: [
      ['Manager Name', '49% (Group: A. Patel)'],
      ['Tenure', '52% (Group: Under 1 year)'],
      ['Location', '55% (Group: Sydney)'],
    ],
    trend: { favorable: [49, 52, 50, 54, 58, 55, 59, 56, 60, 58, 57], neutral: neutralFrom([49, 52, 50, 54, 58, 55, 59, 56, 60, 58, 57], 0.5) },
  },
  {
    name: 'Product',
    responses: 31,
    invited: 38,
    split: [62, 16, 22],
    delta: 1,
    doingWell: [q('align', [90, 6, 4], 8), q('innov', [87, 7, 6], 6), q('manager', [85, 8, 7], 5)],
    opportunities: [q('tools', [48, 25, 27], -11), q('space', [52, 22, 26], -8), q('perf', [55, 21, 24], -7)],
    focusAreas: [focus('tools', 'High', [48, 25, 27], -11), focus('space', 'Medium', [52, 22, 26], -8), focus('perf', 'Medium', [55, 21, 24], -7)],
    spread: [
      ['Remote Status', '54% (Group: Office-based)'],
      ['Gender', '60% (Group: Man)'],
      ['Level', '57% (Group: Individual contributor)'],
    ],
    trend: { favorable: [60, 59, 62, 58, 61, 63, 60, 64, 62, 61, 62], neutral: neutralFrom([60, 59, 62, 58, 61, 63, 60, 64, 62, 61, 62], 0.4) },
  },
];

export const REPORT_OPTIONS = REPORT_DATA.map((r) => ({ label: r.name, value: r.name }));

// A question's trend over the same eleven surveys. It ends at today's score, and moves a little each time.
const TREND_WOBBLE = [-7, -4, -6, -2, -5, -1, -3, 2, -1, 1, 0];
export function questionTrend([fav, neu, unf]: Split): { favorable: number[]; neutral: number[] } {
  const favorable = TREND_WOBBLE.map((w) => Math.max(5, Math.min(97, fav + w)));
  const share = neu + unf === 0 ? 0 : neu / (neu + unf);
  return { favorable, neutral: favorable.map((f) => Math.round((100 - f) * share)) };
}

// AI comment summaries for a question: how many comments, how they split by sentiment, and a summary of each.
export type Sentiment = 'Positive' | 'Neutral' | 'Negative';

export interface CommentSummary {
  total: number;
  /** Share of participants who commented, as a percentage */
  commentedPercent: number;
  sentiments: { sentiment: Sentiment; count: number; percent: number; summary: string; comments: string[] }[];
}

const SAMPLE_COMMENTS: Record<Sentiment, string[]> = {
  Positive: [
    'My team is great and I always feel supported.',
    'I can rely on my manager when something comes up.',
    'There is a real sense of trust here.',
    'People genuinely care about doing good work together.',
    'I feel listened to when I raise ideas.',
  ],
  Neutral: [
    'It is fine most of the time, but it depends on the week.',
    'Some things work well and others could be clearer.',
    'I do not have strong feelings either way.',
    'It varies a lot between teams.',
    'Okay for now, though I would like to see more consistency.',
  ],
  Negative: [
    'I would like to see more action on the feedback we give.',
    'Communication from leadership is not clear enough.',
    'It is hard to know what is happening across the company.',
    'There is little time to focus on growth.',
    'We raise the same issues every survey with no change.',
  ],
};

export function commentSummaryFor(report: ReportData, subject: { factor?: string; split: Split }): CommentSummary {
  const total = Math.max(4, Math.round(report.responses * 1.35));
  const [fav, neu] = subject.split;
  // Every sentiment has at least one comment
  const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));
  const positive = clamp(Math.round((fav / 100) * total), 1, total - 2);
  const neutral = clamp(Math.round((neu / 100) * total), 1, total - positive - 1);
  const counts: Record<Sentiment, number> = { Positive: positive, Neutral: neutral, Negative: total - positive - neutral };
  const topic = (subject.factor ?? 'this area').toLowerCase();
  const summaries: Record<Sentiment, string> = {
    Positive: `Employees are generally positive about ${topic}. They value the support and encouragement they receive from their colleagues and managers.`,
    Neutral: `Some employees feel ${topic} is acceptable but inconsistent, depending on the team and the workload at the time.`,
    Negative: `Employees who are less satisfied say ${topic} could be clearer and more consistent, and want to see action taken on their feedback.`,
  };
  return {
    total,
    commentedPercent: Math.min(100, Math.round((total / (report.responses * 1.35)) * 100)),
    sentiments: (['Positive', 'Neutral', 'Negative'] as Sentiment[]).map((s) => ({ sentiment: s, count: counts[s], percent: Math.round((counts[s] / total) * 100), summary: summaries[s], comments: SAMPLE_COMMENTS[s].slice(0, Math.min(5, counts[s])) })),
  };
}

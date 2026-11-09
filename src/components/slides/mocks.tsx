import type { ReactNode } from 'react'
import { CloudDownload, X } from 'lucide-react'

// Miniature product UI for the deck. Like the case studies, it is a picture of real (light) software,
// so it sits in `theme-light` in either site theme.

const PURPLE = '#4B2763'
const TEAL = '#7AD9B8'
const BLUE = '#0168B3'

const NAV = ['Home', 'Feedback', '1-on-1s', 'Goals', 'Performance', 'Development', 'Analytics']
const TABS = ['Summary', 'Insight', 'Participation', 'Questions', 'Heatmap', 'Comments']

function Window({ children, flat = false, height = 500 }: { children: ReactNode; flat?: boolean; height?: number }) {
  return (
    <div
      className={`theme-light relative overflow-hidden rounded-lg bg-white text-primary ${flat ? '' : 'shadow-[0_1px_2px_rgba(0,0,0,0.05),0_8px_16px_-8px_rgba(0,0,0,0.08),0_32px_64px_-24px_rgba(0,0,0,0.22)]'}`}
      style={{ width: 880, height }}
    >
      {children}
    </div>
  )
}

function TopNav() {
  return (
    <div className="flex h-9 items-center justify-between px-4 text-[10px] text-white" style={{ background: PURPLE }}>
      <div className="flex items-center gap-4">
        <span className="font-semibold">Culture Amp</span>
        {NAV.map((n) => (
          <span key={n} className="opacity-90">
            {n}
          </span>
        ))}
      </div>
      <div className="flex items-center gap-3 opacity-90">
        <span>Settings</span>
        <span>Help &amp; chat</span>
        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[8px] font-semibold" style={{ color: PURPLE }}>
          JB
        </span>
      </div>
    </div>
  )
}

function ReportHeader({ active }: { active: string }) {
  return (
    <div className="px-4 pb-0 pt-3 text-white" style={{ background: PURPLE }}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/50 text-[10px]">←</span>
          <span className="text-[16px] font-medium tracking-tight">Report: Baseline Engagement Survey DND</span>
          <span className="rounded-full bg-white/20 px-1.5 py-px text-[8px]">Live</span>
        </div>
        <div className="flex items-center gap-2 text-[9px]">
          <span className="rounded border border-white/70 px-2 py-1">Share reports</span>
          <span className="rounded px-2 py-1 font-medium text-[#1c4a3a]" style={{ background: TEAL }}>
            Take action →
          </span>
        </div>
      </div>
      <div className="mt-3 flex items-end justify-between text-[10px]">
        <div className="flex gap-5 pl-8">
          {TABS.map((t) => (
            <span
              key={t}
              className={`pb-2 ${t === active ? 'border-b-2 border-white font-semibold' : 'opacity-80'}`}
            >
              {t}
            </span>
          ))}
        </div>
        <div className="flex gap-3 pb-2 text-[9px] opacity-90">
          <span>Configure</span>
          <span>Export ⌄</span>
        </div>
      </div>
    </div>
  )
}

function Select({ label, value }: { label: string; value: string }) {
  return (
    <div className="mb-3">
      <div className="mb-1 text-[8px] text-tertiary">{label}</div>
      <div className="flex items-center justify-between rounded border border-border-strong bg-white px-2 py-1.5 text-[9px] text-secondary">
        {value}
        <span>⌄</span>
      </div>
    </div>
  )
}

function Sidebar() {
  return (
    <div className="w-[150px] shrink-0 pr-4 pt-1">
      <Select label="Select report" value="Administrator Report" />
      <Select label="Select leader" value="Select..." />
      <div className="mt-4 flex justify-between text-[8px] text-secondary">
        <span>Participation rate</span>
        <span>83%</span>
      </div>
      <div className="mt-1.5 flex justify-between text-[8px] text-secondary">
        <span>Responses</span>
        <span>146 of 176</span>
      </div>
      <div className="mt-4 rounded border border-border-strong px-2 py-1 text-[9px] text-secondary">+ Add filter</div>
      <div className="mt-3 text-[8px] text-secondary">Clear all</div>
    </div>
  )
}

function Body({ children }: { children: ReactNode }) {
  return <div className="flex bg-[#F4F5F7] px-10 pt-5" style={{ height: '100%' }}>{children}</div>
}

function Card({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-md border border-border-strong bg-white p-3 ${className}`}>
      <div className="mb-2 flex items-center justify-between text-[10px] text-secondary">
        <span>{title}</span>
        <span className="text-[8px]" style={{ color: BLUE }}>
          Export ⌄
        </span>
      </div>
      {children}
    </div>
  )
}

/* ------------------------------ Insight ------------------------------ */

const TREND = {
  fav: [52, 47, 50, 55, 58, 50, 57, 60, 62, 66, 72],
  neu: [12, 14, 11, 12, 10, 12, 11, 10, 9, 11, 12],
  unf: [18, 21, 22, 19, 20, 22, 20, 18, 19, 17, 16],
}

function TrendChart() {
  const w = 440
  const h = 130
  const x = (i: number) => 28 + (i * (w - 40)) / 10
  const y = (v: number) => h - 14 - (v / 100) * (h - 24)
  const line = (data: number[], color: string) => (
    <g>
      <polyline fill="none" stroke={color} strokeWidth="1.2" points={data.map((v, i) => `${x(i)},${y(v)}`).join(' ')} />
      {data.map((v, i) => (
        <circle key={i} cx={x(i)} cy={y(v)} r="2" fill="#fff" stroke={color} strokeWidth="1" />
      ))}
    </g>
  )
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height={h}>
      {[0, 25, 50, 75, 100].map((t) => (
        <g key={t}>
          <line x1="24" x2={w} y1={y(t)} y2={y(t)} stroke="#E4E4E7" strokeWidth="0.6" />
          <text x="0" y={y(t) + 3} fontSize="7" fill="#999">
            {t}
          </text>
        </g>
      ))}
      {line(TREND.unf, '#E0707B')}
      {line(TREND.neu, '#999')}
      {line(TREND.fav, '#5CCB9F')}
      {['JAN 2017', 'JAN 2018', 'JAN 2019', 'JAN 2020'].map((l, i) => (
        <text key={l} x={x(i * 3.3)} y={h - 2} fontSize="6.5" fill="#777" textAnchor="middle">
          {l}
        </text>
      ))}
    </svg>
  )
}

export function InsightMock() {
  return (
    <Window>
      <TopNav />
      <ReportHeader active="Insight" />
      <Body>
        <Sidebar />
        <div className="min-w-0 flex-1">
          <div className="mb-3 flex items-start justify-between">
            <div className="text-[14px] font-medium">Insight</div>
            <div className="text-right text-[7px] text-tertiary">
              COMPARED TO
              <div className="text-[9px] normal-case text-secondary">Non Profits 1000+, J… ⌄</div>
            </div>
          </div>
          <Card title="Key factor">
            <div className="flex items-center gap-4 py-2">
              <div>
                <div className="text-[16px]">Engagement</div>
                <div className="text-[8px] text-tertiary">n = 146</div>
              </div>
              <div className="flex-1">
                <div className="mb-1 flex text-[7px] text-tertiary">
                  <span style={{ width: '68%', textAlign: 'center' }}>FAVORABLE</span>
                  <span style={{ width: '10%', textAlign: 'center' }}>NEUTRAL</span>
                  <span style={{ width: '22%', textAlign: 'center' }}>UNFAVORABLE</span>
                </div>
                <div className="flex h-6 overflow-hidden rounded-sm text-[11px] font-semibold">
                  <span className="flex items-center justify-end pr-2" style={{ width: '68%', background: '#5CCB9F' }}>
                    68%
                  </span>
                  <span className="flex items-center justify-center bg-[#E4E4E7]" style={{ width: '10%' }}>
                    10
                  </span>
                  <span className="flex items-center justify-center text-white" style={{ width: '22%', background: '#E0707B' }}>
                    22
                  </span>
                </div>
              </div>
            </div>
          </Card>
          <Card title="Engagement trend from Oct 2016 to Jul 2020" className="mt-3">
            <TrendChart />
          </Card>
        </div>
      </Body>
    </Window>
  )
}

/* ----------------------------- Questions ----------------------------- */

const QUESTIONS = [
  { q: 'Other departments at Pied Piper collaborate well with us to get the job done', factor: 'Collaboration & Communication', n: 35, fav: 51, impact: 'MEDIUM', flag: false },
  { q: 'I have access to the things I need to do my job well', factor: 'Enablement', n: 34, fav: 72, impact: 'HIGH', flag: false },
  { q: 'I believe there are good career opportunities for me at Pied Piper', factor: 'Learning & Development', n: 42, fav: 57, impact: 'HIGH', flag: true },
  { q: 'I have access to the learning and development I need to do my job well', factor: 'Learning & Development', n: 23, fav: 46, impact: 'LOW', flag: false },
  { q: 'We are encouraged to be innovative even though some of our initiatives may not succeed', factor: 'Innovation', n: 24, fav: 48, impact: 'LOW', flag: false },
]

export function QuestionsMock() {
  return (
    <Window>
      <TopNav />
      <ReportHeader active="Questions" />
      <Body>
        <Sidebar />
        <div className="min-w-0 flex-1">
          <div className="mb-3 flex items-start justify-between">
            <div className="text-[14px] font-medium">Questions</div>
            <div className="text-right text-[7px] text-tertiary">
              COMPARED TO
              <div className="text-[9px] text-secondary">Non Profits 1000+, J… ⌄</div>
            </div>
          </div>
          <div className="mb-2 flex gap-4 border-b border-border-strong text-[9px]">
            <span className="border-b-2 pb-1.5 font-medium" style={{ borderColor: BLUE, color: BLUE }}>
              Rating questions <b className="ml-1 rounded-full px-1.5 py-px text-[8px] text-white" style={{ background: BLUE }}>48</b>
            </span>
            <span className="pb-1.5">Free text questions <b className="ml-1 font-normal text-tertiary">4</b></span>
            <span className="pb-1.5">Multiple choice questions <b className="ml-1 font-normal text-tertiary">2</b></span>
          </div>
          <div className="mb-2 text-[7px] leading-3 text-secondary">
            Questions marked in green are recommended focus areas based on the question’s impact on Engagement, favorable score and comparison to benchmarks.
          </div>
          <div className="grid grid-cols-[28px_40px_1fr_96px_44px_100px] items-center gap-2 px-1 pb-1 text-[7px] text-secondary">
            <span>Focus ▾</span>
            <span>Impact</span>
            <span>Question</span>
            <span>Factor</span>
            <span />
            <span>Favorable score</span>
          </div>
          <div className="rounded-sm border border-border-strong bg-white">
            {QUESTIONS.map((r, i) => (
              <div
                key={r.q}
                className={`grid grid-cols-[28px_40px_1fr_96px_44px_100px] items-center gap-2 px-1 py-2 text-[8px] leading-[11px] ${i ? 'border-t border-border' : ''}`}
              >
                <span style={{ color: r.flag ? '#2A9D96' : '#9ADBC4' }}>{r.flag ? '⚑' : '⚐'}</span>
                <span className="text-[6px] text-tertiary">{r.impact}</span>
                <span>{r.q}</span>
                <span className="text-secondary">{r.factor}</span>
                <span className="rounded border border-border-strong px-1 py-0.5 text-center text-[8px]">✦ {r.n}</span>
                <div className="flex h-4 overflow-hidden rounded-sm text-[8px] font-semibold">
                  <span className="flex items-center justify-end pr-1" style={{ width: `${r.fav}%`, background: '#5CCB9F' }}>
                    {r.fav}
                  </span>
                  <span className="bg-[#E4E4E7]" style={{ width: '12%' }} />
                  <span className="flex-1" style={{ background: '#E8949C' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Body>
    </Window>
  )
}

/* ------------------------------ Heatmap ------------------------------ */

const DEPARTMENTS = ['Engineering', 'Customer Success', 'Sales', 'Marketing', 'People Operations', 'Design', 'Product', 'Customer Support', 'Finance', 'Not Specified']
const RESPONSES = [41, 24, 23, 19, 11, 8, 8, 6, 6, 0]

const HEATMAP: { factor: string; overall: number; scores: (number | null)[] }[] = [
  { factor: 'Engagement', overall: 68, scores: [70, 77, 74, 66, 69, 40, 65, 60, 57, null] },
  { factor: 'Alignment & Involvement', overall: 77, scores: [78, 85, 80, 74, 82, 50, 75, 78, 69, null] },
  { factor: 'Collaboration & Communication', overall: 68, scores: [68, 74, 68, 72, 67, 58, 50, 67, 78, null] },
  { factor: 'Enablement', overall: 73, scores: [77, 71, 77, 67, 80, 47, 78, 75, 75, null] },
  { factor: 'Feedback & Recognition', overall: 72, scores: [70, 80, 75, 64, 75, 53, 73, 87, 67, null] },
  { factor: 'Innovation', overall: 48, scores: [51, 58, 43, 61, 45, 25, 25, 50, 33, null] },
  { factor: 'Leadership', overall: 76, scores: [77, 82, 80, 82, 70, 59, 59, 75, 54, null] },
  { factor: 'Learning & Development', overall: 62, scores: [61, 68, 67, 61, 71, 45, 40, 63, 67, null] },
  { factor: 'Management', overall: 84, scores: [86, 86, 85, 83, 91, 63, 75, 88, 79, null] },
  { factor: 'Service & Quality Focus', overall: 79, scores: [79, 83, 83, 75, 86, 69, 81, 83, 58, null] },
  { factor: 'Social Connection', overall: 77, scores: [76, 79, 83, 75, 73, 56, 75, 75, 92, null] },
  { factor: 'Teamwork & Ownership', overall: 82, scores: [85, 90, 83, 80, 73, 67, 75, 78, 78, null] },
  { factor: 'Work & Life Blend', overall: 85, scores: [89, 96, 81, 89, 85, 71, 63, 83, 72, null] },
  { factor: 'Action', overall: 70, scores: [68, 76, 75, 65, 70, 50, 72, 88, 63, null] },
  { factor: 'Voice', overall: 74, scores: [76, 74, 84, 72, 73, 58, 58, 72, 72, null] },
  { factor: 'Decision Making', overall: 73, scores: [73, 83, 70, 72, 82, 38, 75, 83, 67, null] },
]

function heat(v: number): { bg: string; bold: boolean } {
  if (v >= 85) return { bg: '#9BE0C6', bold: true }
  if (v >= 70) return { bg: '#CDEFE1', bold: false }
  if (v >= 62) return { bg: '#F7F7F8', bold: false }
  if (v >= 50) return { bg: '#F6D3D6', bold: false }
  return { bg: '#EE8B94', bold: true }
}

export const DRAWER_WINDOW_HEIGHT = 596

/** `drawer` hides the filters and opens the insights drawer on one cell; `flat` drops the shadow (for use inside a card). */
export function HeatmapMock({ drawer = false, flat = false }: { drawer?: boolean; flat?: boolean } = {}) {
  return (
    <Window flat={flat} height={drawer ? DRAWER_WINDOW_HEIGHT : 500}>
      <TopNav />
      <div className={`flex bg-[#F4F5F7] pt-4 ${drawer ? 'pl-8' : 'pl-10'}`} style={{ height: '100%' }}>
        <div className={`w-[130px] shrink-0 pr-4 pt-12 ${drawer ? 'hidden' : ''}`}>
          <Select label="Select report" value="Administrator Report" />
          <Select label="Select leader" value="Select..." />
          <div className="mt-4 flex justify-between text-[8px] text-secondary">
            <span>Participation rate</span>
            <span>83%</span>
          </div>
          <div className="mt-1.5 flex justify-between text-[8px] text-secondary">
            <span>Responses</span>
            <span>146 of 176</span>
          </div>
        </div>
        <div className="min-w-0">
          <div className="relative h-[62px]">
            <div className="absolute bottom-0 left-0 text-[8px] text-secondary">⌄ Expand all Factors</div>
            {['Company overall', ...DEPARTMENTS].map((d, i) => (
              <div
                key={d}
                className="absolute bottom-0 origin-bottom-left whitespace-nowrap text-[7px] text-secondary"
                // The overall column is 34px wide and starts 184px in; each department column is 27px after it
                style={{ left: i === 0 ? 197 : 227 + (i - 1) * 27, transform: 'rotate(-55deg)' }}
              >
                {d}
              </div>
            ))}
          </div>
          <div className="rounded-sm border border-border-strong bg-white">
            <div className="flex items-center text-[7px] text-secondary" style={{ height: 17 }}>
              <span className="w-[184px] pl-3">Responses</span>
              <span className="w-[34px] text-right">146</span>
              {RESPONSES.map((r, i) => (
                <span key={i} className="w-[27px] text-center">
                  {r}
                </span>
              ))}
            </div>
            {HEATMAP.map((row) => (
              <div
                key={row.factor}
                className="flex items-center border-t border-border text-[7px]"
                // With the drawer open, the factor it describes is outlined
                style={{ height: 19, outline: drawer && row.factor === 'Engagement' ? `2px solid ${ACCENT}` : undefined, outlineOffset: -1 }}
              >
                <span className="w-[184px] pl-3">⌄ {row.factor}</span>
                <span className="w-[34px] pr-1 text-right text-secondary">{row.overall}%</span>
                {row.scores.map((s, i) => {
                  if (s === null)
                    return (
                      <span key={i} className="w-[27px] text-center text-tertiary">
                        n/a
                      </span>
                    )
                  const { bg, bold } = heat(s)
                  return (
                    <span key={i} className={`flex h-full w-[27px] items-center justify-center ${bold ? 'font-semibold' : ''}`} style={{ background: bg }}>
                      {s}
                    </span>
                  )
                })}
              </div>
            ))}
          </div>
          <div className="mt-2 text-[8px]" style={{ color: BLUE }}>
            Color setting: <span className="text-secondary">■■ Green/Red ⌄</span>
          </div>
        </div>
        {drawer && <InsightsDrawer />}
      </div>
    </Window>
  )
}

/* ------------------------------ Comments ----------------------------- */

const COMMENTS: { text: string; sentiment: string; tone: 'pos' | 'neg' | 'neu'; topics: string[]; rating: string; replies: string; saved: boolean }[] = [
  { text: 'Team diversity', sentiment: 'Neutral', tone: 'neu', topics: ['Autonomy', 'Benefits'], rating: 'Agree', replies: 'Reply (3)', saved: true },
  { text: 'I’d like to see more guidelines around employee growth.', sentiment: 'Negative', tone: 'neg', topics: ['Autonomy'], rating: 'Neither agree nor disagree', replies: 'Reply (4)', saved: true },
  { text: 'excellent solution', sentiment: 'Positive', tone: 'pos', topics: ['Innovation'], rating: 'Disagree', replies: 'Reply (1)', saved: false },
  { text: 'Hackathons really allow direct contributions to Hooli’s business. There is a massive benefit through indirect means: promoting thinking, cross-team collaboration and creative disruption…', sentiment: 'Positive', tone: 'pos', topics: ['Environmental & Social Responsibility', 'Company Strategy & Goals', 'Collaboration'], rating: 'Strongly agree', replies: 'Reply (1)', saved: true },
  { text: 'I love working with my colleagues here.', sentiment: 'Positive', tone: 'pos', topics: ['Communication'], rating: 'Agree', replies: 'Reply', saved: true },
]

const TONE = { pos: '#DDF2E8', neg: '#FBE0E3', neu: '#EDEDF0' }

export function CommentsMock() {
  return (
    <Window>
      <TopNav />
      <div className="flex bg-[#F4F5F7] px-10 pt-4" style={{ height: '100%' }}>
        <Sidebar />
        <div className="min-w-0 flex-1">
          <div className="mb-2 flex gap-4 text-[8px]" style={{ color: BLUE }}>
            {['Any question ⌄', 'Any topic ⌄', 'Any sentiment ⌄', 'Any rating ⌄', 'Any replies ⌄', 'Any language ⌄'].map((f) => (
              <span key={f}>{f}</span>
            ))}
          </div>
          <div className="mb-2 flex items-center gap-2 text-[7px] text-secondary">
            Translate comments to English (US English)
            <span className="inline-block h-3 w-6 rounded-full bg-[#9a9aa3] p-px">
              <span className="block h-2.5 w-2.5 rounded-full bg-white" />
            </span>
          </div>
          <div className="rounded-md border border-border-strong bg-white">
            <div className="flex items-start justify-between border-b border-border px-3 py-2">
              <div>
                <div className="text-[10px] font-medium">At Pied Piper there is open and honest two-way communication</div>
                <div className="mt-0.5 text-[7px] text-tertiary">12 comments · 8% of participants commented</div>
              </div>
              <div className="text-right text-[7px] text-secondary">
                50% favorable
                <div style={{ color: '#C93B55' }}>↓22 compared to overall</div>
              </div>
            </div>
            {COMMENTS.map((c, i) => (
              <div key={c.text} className={`px-3 py-2 ${i ? 'border-t border-border' : ''}`}>
                <div className="flex justify-between gap-6">
                  <div className="text-[8px] leading-[11px]">{c.text}</div>
                  <div className="shrink-0 text-[7px] text-tertiary">{c.rating}</div>
                </div>
                <div className="mt-1.5 flex items-center justify-between text-[7px]">
                  <div className="flex flex-wrap gap-1">
                    <span className="rounded px-1.5 py-0.5" style={{ background: TONE[c.tone] }}>
                      {c.sentiment}
                    </span>
                    {c.topics.map((t) => (
                      <span key={t} className="rounded bg-[#EDEDF0] px-1.5 py-0.5">
                        {t} ✕
                      </span>
                    ))}
                    <span style={{ color: BLUE }} className="px-1 py-0.5">
                      Add topic
                    </span>
                  </div>
                  <div className="flex gap-3" style={{ color: BLUE }}>
                    <span>{c.replies}</span>
                    <span>{c.saved ? '▮ Saved' : '▯ Save'}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Window>
  )
}

/* ----------------------- Before / after (drawer) ---------------------- */

const ACCENT = '#8B5CF6'

function Bar({ w, h = 10, dark = false }: { w: number | string; h?: number; dark?: boolean }) {
  return <div className="rounded-sm" style={{ width: w, height: h, background: dark ? '#6B6F7A' : '#DADCE2' }} />
}

function Arrow({ from, to }: { from: [number, number]; to: [number, number] }) {
  // An elbow connector: right, then down/up, then right to the arrowhead.
  const mid = (from[0] + to[0]) / 2
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
      <path d={`M${from[0]},${from[1]} H${mid} V${to[1]} H${to[0] - 6}`} fill="none" stroke={ACCENT} strokeWidth="2" />
      <path d={`M${to[0] - 8},${to[1] - 5} L${to[0]},${to[1]} L${to[0] - 8},${to[1] + 5} Z`} fill={ACCENT} />
    </svg>
  )
}

export function InspectorWireframe() {
  const pane = ({ back, drawerLeft }: { back?: boolean; drawerLeft: number }) => (
    <div className="relative h-full overflow-hidden rounded-md bg-[#EEF0F4]" style={{ width: 560 }}>
      <div className="absolute left-3 right-3 top-3 h-3 rounded-sm bg-[#E0E3E9]" />
      <div className="absolute bottom-3 left-3 top-10 rounded-sm bg-[#E4E7EC]" style={{ width: drawerLeft - 28 }} />
      <div className="absolute bottom-3 top-6 rounded-md bg-white/70 p-3" style={{ left: drawerLeft, width: 560 - drawerLeft - 24 }}>
        <div className="mb-3 flex items-center justify-between text-[9px] font-semibold">
          <span>{back ? '←' : '·'}</span>
          <span>Drawer Title</span>
          <span>✕</span>
        </div>
        <div className="flex gap-2">
          <div className="h-12 w-12 rounded-sm bg-[#D6D9E0]" />
          <div className="flex-1 space-y-2 pt-1">
            <Bar w="100%" />
            <Bar w="70%" />
          </div>
        </div>
        <div className="mt-3 h-14 rounded-sm bg-[#D6D9E0]" />
        <div className="mt-3 flex gap-2">
          <div className="h-10 w-10 rounded-sm bg-[#D6D9E0]" />
          <div className="flex-1 space-y-2 pt-1">
            <Bar w="100%" />
            <Bar w="85%" />
          </div>
        </div>
        <div className="mt-3 h-14 rounded-sm bg-[#D6D9E0]" />
      </div>
    </div>
  )
  return (
    <div className="theme-light relative flex items-stretch gap-10 rounded-lg border-2 border-[#2b2f3a] bg-white p-4" style={{ width: 1180, height: 340 }}>
      {pane({ drawerLeft: 300 })}
      {pane({ back: true, drawerLeft: 330 })}
      <div className="absolute left-[264px] top-[118px] h-[46px] w-[124px] rounded-sm border-2" style={{ borderColor: ACCENT }}>
        <div className="m-1.5 h-[26px] rounded-sm bg-[#6B6F7A]" />
      </div>
      <Arrow from={[388, 141]} to={[590, 218]} />
    </div>
  )
}

type DrawerRow = { name: string; extra?: string }

export function TableDrawerMock({
  title,
  rows,
  drawerName,
  drawerLines,
  headerPurple = false,
  columns,
  arrowY,
}: {
  title: string
  rows: DrawerRow[]
  drawerName: string
  drawerLines: string[]
  headerPurple?: boolean
  columns: [string, string]
  /** Height of the highlighted row, where the arrow crosses from one view to the other. */
  arrowY: number
}) {
  const pane = (withDrawer: boolean) => (
    <div className="relative h-full overflow-hidden bg-white" style={{ width: 580 }}>
      {headerPurple ? (
        <div className="px-4 py-3 text-white" style={{ background: PURPLE }}>
          <div className="text-[13px] font-medium">{title}</div>
          <div className="mt-6" />
        </div>
      ) : (
        <div className="px-4 pt-3 text-[13px] font-medium">{title}</div>
      )}
      <div className="p-4 pt-3" style={{ width: withDrawer ? 360 : 580 }}>
        <div className="mb-2 grid grid-cols-[130px_1fr] gap-3 text-[7px] text-tertiary">
          <span>{columns[0]}</span>
          <span>{columns[1]}</span>
        </div>
        {rows.map((r, i) => (
          <div key={r.name} className="grid grid-cols-[130px_1fr] items-center gap-3 border-t border-border py-2.5 text-[8px]">
            <span className="w-fit rounded-sm px-1 py-0.5" style={{ color: BLUE, background: withDrawer && i === 0 ? '#D5E9FA' : undefined, outline: !withDrawer && i === 0 ? `2px solid ${ACCENT}` : undefined, outlineOffset: 3 }}>
              {r.name}
            </span>
            <span className="truncate text-secondary">{r.extra}</span>
          </div>
        ))}
      </div>
      {withDrawer && (
        <div className="absolute bottom-0 right-0 top-[40px] w-[220px] border-l border-border-strong bg-[#EEF4FB] p-3">
          <div className="text-[11px] font-medium">{drawerName}</div>
          <div className="mt-3 space-y-2.5">
            {drawerLines.map((l) => (
              <div key={l}>
                <div className="mb-1 text-[7px] text-tertiary">{l}</div>
                <div className="h-5 rounded-sm border border-border-strong bg-white" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
  return (
    <div className="theme-light relative flex items-stretch overflow-hidden rounded-lg border-2 border-[#2b2f3a] bg-white" style={{ width: 1160, height: 360 }}>
      {pane(false)}
      <div className="border-l-2 border-[#2b2f3a]" />
      {pane(true)}
      <Arrow from={[440, arrowY]} to={[572, arrowY]} />
    </div>
  )
}

/* ------------------------- Insights drawer ------------------------- */

const INK = '#2F2438'

function DrawerLink({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div>
        <div className="text-[9.5px] font-semibold leading-[13px]" style={{ color: INK }}>
          {title}
        </div>
        <div className="mt-1 text-[8.5px] leading-[12px]" style={{ color: INK }}>
          {children}
        </div>
      </div>
      <span className="text-[12px] leading-none" style={{ color: INK }}>
        →
      </span>
    </div>
  )
}

const DRAWER_TREND = {
  fav: [52, 47, 50, 55, 58, 50, 57, 63, 60, 65, 72],
  neu: [23, 23, 19, 20, 15, 20, 20, 11, 16, 10, 12],
  unf: [25, 30, 31, 25, 27, 30, 23, 26, 24, 25, 16],
}

function DrawerTrend() {
  const w = 280
  const h = 150
  const left = 34
  const x = (i: number) => left + (i * (w - left - 8)) / 10
  const y = (v: number) => 8 + (1 - v / 100) * 96
  const line = (data: number[], color: string) => (
    <g>
      <polyline fill="none" stroke={color} strokeWidth="1.8" points={data.map((v, i) => `${x(i)},${y(v)}`).join(' ')} />
      {data.map((v, i) => (
        <circle key={i} cx={x(i)} cy={y(v)} r="2.8" fill="#fff" stroke={color} strokeWidth="1.8" />
      ))}
    </g>
  )
  const series = [
    ['Favorable', '#5CCFB0', 0],
    ['Neutral', '#85838F', 78],
    ['Unfavorable', '#E0707B', 150],
  ] as const
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" aria-hidden="true">
      {[0, 25, 50, 75, 100].map((t) => (
        <g key={t}>
          <line x1={left} x2={w - 4} y1={y(t)} y2={y(t)} stroke="#E4E4E7" strokeWidth="0.8" />
          <text x="0" y={y(t) + 2.5} fontSize="7" fill="#666">
            {t === 0 ? '0%' : `${t}%`}
          </text>
        </g>
      ))}
      {line(DRAWER_TREND.unf, '#E0707B')}
      {line(DRAWER_TREND.neu, '#85838F')}
      {line(DRAWER_TREND.fav, '#5CCFB0')}
      {[
        ['May 2017', 0],
        ['Aug 2018', 5],
        ['Oct 2019', 9.6],
      ].map(([l, i]) => (
        <text key={l} x={x(i as number)} y={118} fontSize="7" fill="#666" textAnchor="middle">
          {l}
        </text>
      ))}
      {series.map(([label, color], k) => {
        const cx = 40 + k * 82
        return (
          <g key={label}>
            <circle cx={cx} cy={138} r="2.8" fill="#fff" stroke={color} strokeWidth="1.8" />
            <line x1={cx - 8} x2={cx - 3.8} y1={138} y2={138} stroke={color} strokeWidth="1.8" />
            <line x1={cx + 3.8} x2={cx + 8} y1={138} y2={138} stroke={color} strokeWidth="1.8" />
            <text x={cx + 12} y={140.5} fontSize="7.5" fill={INK}>
              {label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

// What the Insights Explorer shows beside the heatmap for a selected factor. Illustrative figures.
function InsightsDrawer() {
  return (
    <div className="absolute bottom-0 right-0 top-9 flex w-[310px] flex-col overflow-hidden border-l border-border-strong bg-white" style={{ color: INK }}>
      <div className="flex items-center justify-between border-b border-border-strong px-4 py-3">
        <div className="text-[13px] font-semibold">Engagement</div>
        <div className="flex items-center gap-3">
          <CloudDownload size={13} strokeWidth={2} />
          <X size={13} strokeWidth={2} />
        </div>
      </div>
      <div className="border-b border-border-strong px-4 py-3">
        <div className="text-[10px] font-semibold">Participation rate and favorable score</div>
        <div className="mt-1.5 text-[8.5px]">Participation rate: 100% (11 of 11)</div>
        <div className="mt-2 flex h-[14px] gap-[2px] text-[9px] font-semibold">
          <span className="flex items-center justify-end rounded-l-sm pr-1.5" style={{ width: '95%', background: '#7FD6BE' }}>
            95
          </span>
          <span className="bg-[#E4E4E7]" style={{ width: '2%' }} />
          <span className="flex min-w-[10px] flex-1 items-center justify-center rounded-r-sm" style={{ background: '#E8949C' }}>
            3
          </span>
        </div>
        <div className="mt-1.5 text-[8px]">
          <span className="font-semibold" style={{ color: '#1F7A55' }}>
            ↑ 25%
          </span>{' '}
          Retail July 2025
        </div>
      </div>
      <div className="space-y-3 px-4 py-3">
        <div className="text-[10px] font-semibold">Trend</div>
        <DrawerTrend />
      </div>
      <div className="space-y-3.5 border-t border-border-strong px-4 pb-4 pt-4">
        <DrawerLink title="Questions">Impact, favorable score and comparison for the Engagement questions</DrawerLink>
        <DrawerLink title="Recommended focus areas">
          Focus areas are recommended to prioritize actions for improvement. They are based on the questions impact on the outcome measure, favorable score and comparison to benchmarks
        </DrawerLink>
        <DrawerLink title="Spread of scores by demographic">Demographics with the largest spread of favorable scores</DrawerLink>
      </div>
    </div>
  )
}

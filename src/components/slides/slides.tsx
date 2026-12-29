import type { ReactNode } from 'react'
import { SLIDE_FONT } from './themes'
import { CommentsMock, HeatmapMock, InsightMock, InspectorWireframe, QuestionsMock, TableDrawerMock } from './mocks'

export interface Slide {
  id: string
  /** Short name, for the slide list. */
  label: string
  /** Presenter notes: one string per line. A blank string is a paragraph break. */
  notes: string[]
  render: () => ReactNode
}

/* ------------------------------ Layouts ------------------------------ */
// Slides are drawn on a 1280 x 720 canvas that the deck scales to fit.

// A small section label, the lead sentence set large, and the detail underneath.
function Split({ title, children }: { title: ReactNode; children: ReactNode; compact?: boolean }) {
  return (
    <div className="flex h-full flex-col justify-center px-[88px]" style={{ fontFamily: SLIDE_FONT }}>
      <p className="text-[18px] font-medium uppercase tracking-[0.08em] text-tertiary">{title}</p>
      <div className="mt-6 max-w-[1000px] text-[22px] leading-[32px] text-secondary [&>p:first-child]:mb-8 [&>p:first-child]:text-[40px] [&>p:first-child]:font-medium [&>p:first-child]:leading-[50px] [&>p:first-child]:tracking-[-0.02em] [&>p:first-child]:text-primary">
        {children}
      </div>
    </div>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1">
      {items.map((item) => (
        <li key={item} className="flex gap-4">
          <span className="mt-[17px] h-[6px] w-[6px] shrink-0 rounded-full bg-secondary" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function Lead({ children }: { children: ReactNode }) {
  return <span className="font-medium text-primary">{children}</span>
}

function Product({ children, sections, active }: { children: ReactNode; sections: string[]; active: string }) {
  return (
    <div className="flex h-full flex-col items-center justify-between pb-9 pt-8">
      <div>{children}</div>
      <SectionNav sections={sections} active={active} />
    </div>
  )
}

// The section names along the bottom: the current one in full colour, the rest faded.
function SectionNav({ sections, active }: { sections: string[]; active: string }) {
  return (
    <div className="flex w-full justify-between px-[100px]">
      {sections.map((s) => (
        <span key={s} className={`text-[30px] font-medium tracking-[-0.015em] ${s === active ? 'text-primary' : 'text-tertiary opacity-40'}`}>
          {s}
        </span>
      ))}
    </div>
  )
}

const REPORTS = ['Insights', 'Questions', 'Heatmap', 'Comments']
const INSPECTOR = ['Design system', 'Users', 'Career paths', 'Employee profile', 'Calibrations']

/* ------------------------------ Diagrams ------------------------------ */

type Kind = 'plain' | 'green' | 'yellow' | 'purple'
interface Node {
  id: string
  label: string
  x: number
  y: number
  r: number
  kind?: Kind
}

const KIND_STYLE: Record<Kind, { bg: string; fg: string; border: string }> = {
  plain: { bg: 'var(--surface-raised)', fg: 'var(--secondary)', border: 'var(--border-strong)' },
  green: { bg: '#1F9D55', fg: '#fff', border: '#1F9D55' },
  yellow: { bg: '#F3BD1B', fg: '#3B2F05', border: '#F3BD1B' },
  purple: { bg: '#6C47F0', fg: '#fff', border: '#6C47F0' },
}

const EDGE_COLOR: Record<Kind, string> = {
  plain: 'var(--tertiary)',
  green: '#1F9D55',
  yellow: '#E8A33A',
  purple: '#6C47F0',
}

function Diagram({ nodes, edges, extra, className = '' }: { nodes: Node[]; edges: [string, string, Kind?][]; extra?: ReactNode; className?: string }) {
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]))
  return (
    <div className={`absolute inset-0 ${className}`}>
      <svg className="absolute inset-0" width="1280" height="720" aria-hidden="true">
        {edges.map(([a, b, kind = 'plain']) => (
          <line key={`${a}-${b}`} x1={byId[a].x} y1={byId[a].y} x2={byId[b].x} y2={byId[b].y} stroke={EDGE_COLOR[kind]} strokeWidth="2" />
        ))}
        {extra}
      </svg>
      {nodes.map((n) => {
        const s = KIND_STYLE[n.kind ?? 'plain']
        return (
          <div
            key={n.id}
            className="absolute flex items-center justify-center rounded-full border-2 px-3 text-center"
            style={{
              left: n.x - n.r,
              top: n.y - n.r,
              width: n.r * 2,
              height: n.r * 2,
              background: s.bg,
              color: s.fg,
              borderColor: s.border,
              fontSize: n.r > 80 ? 26 : n.r < 56 ? 17 : 19,
              lineHeight: 1.2,
            }}
          >
            {n.label}
          </div>
        )
      })}
    </div>
  )
}

function DiagramText({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="absolute left-[88px] top-1/2 w-[440px] -translate-y-1/2">
      <h2 className="mb-5 text-[60px] font-medium leading-[64px] tracking-[-0.025em] text-primary">{title}</h2>
      <div className="space-y-6 text-[24px] leading-[34px] text-secondary">{children}</div>
    </div>
  )
}

const CURRENT_NODES: Node[] = [
  { id: 'ai1', label: 'AI comment summaries', x: 685, y: 127, r: 66, kind: 'green' },
  { id: 'ai2', label: 'AI comment comparison', x: 1024, y: 160, r: 66, kind: 'green' },
  { id: 'insight', label: 'Insight', x: 788, y: 254, r: 66 },
  { id: 'heatmap', label: 'Heatmap', x: 942, y: 300, r: 66 },
  { id: 'comments', label: 'Comments', x: 1101, y: 344, r: 65 },
  { id: 'summary', label: 'Summary', x: 808, y: 424, r: 66 },
  { id: 'questions', label: 'Questions', x: 969, y: 457, r: 65 },
  { id: 'actions', label: 'Actions', x: 837, y: 582, r: 65 },
  { id: 'ai3', label: 'AI comment summaries', x: 1079, y: 568, r: 65, kind: 'green' },
]
const CURRENT_EDGES: [string, string, Kind?][] = [
  ['ai1', 'insight', 'green'],
  ['ai2', 'heatmap', 'green'],
  ['insight', 'heatmap'],
  ['insight', 'summary'],
  ['heatmap', 'comments'],
  ['heatmap', 'summary'],
  ['heatmap', 'questions'],
  ['comments', 'questions'],
  ['summary', 'questions'],
  ['summary', 'actions'],
  ['questions', 'actions'],
  ['questions', 'ai3', 'green'],
]

const FUTURE_NODES: Node[] = [
  { id: 'leader', label: 'Leader dashboard', x: 908, y: 233, r: 53, kind: 'yellow' },
  { id: 'engage', label: 'Summary (engage insights)', x: 907, y: 376, r: 56, kind: 'yellow' },
  { id: 'coach', label: 'Coach / AI (coaching)', x: 590, y: 384, r: 53, kind: 'green' },
  { id: 'third', label: '3rd party / module data (CI)', x: 1213, y: 380, r: 56, kind: 'purple' },
  { id: 'insight', label: 'Insight', x: 680, y: 517, r: 51 },
  { id: 'heatmap', label: 'Heatmap', x: 793, y: 516, r: 51 },
  { id: 'actions', label: 'Actions', x: 907, y: 516, r: 51 },
  { id: 'questions', label: 'Questions', x: 1020, y: 515, r: 51 },
  { id: 'comments', label: 'Comments', x: 1131, y: 515, r: 51 },
]

const FIRST_NODES: Node[] = [
  { id: 'heatmap', label: 'Heatmap', x: 925, y: 423, r: 98 },
  { id: 'insight', label: 'Insight', x: 926, y: 194, r: 66 },
  { id: 'questions', label: 'Questions', x: 731, y: 309, r: 66 },
  { id: 'comments', label: 'Comments', x: 1118, y: 307, r: 66 },
  { id: 'ai1', label: 'AI comment summaries', x: 772, y: 556, r: 66, kind: 'green' },
  { id: 'ai2', label: 'AI comment comparison', x: 1084, y: 554, r: 66, kind: 'green' },
]

/* ------------------------------- Slides ------------------------------- */

export const slides: Slide[] = [
  {
    id: 'customer-problem',
    label: 'Customer problem',
    notes: [
      '– Use the insight report to understand trend, identify low favorability scores for factors',
      '– Questions report to identify focus areas and low favorability scores for questions',
      '– Use comments to validate favorability scores. AI comment summaries has helped to bring comments data closer to quant data',
      '',
      'From our customer research we know that when customers use the heatmap, their intent is to build a picture of what is happening and why.',
    ],
    render: () => (
      <Split title="Customer problem">
        <p className="mb-8">
          Customers use the Heatmap to identify areas of opportunity across the organisation, but understanding the reasons behind them requires navigating multiple reports.
        </p>
        <Bullets
          items={[
            'Trend of scores over time',
            'Neutral and unfavorable scores',
            'Intersection of demographics driving the results',
            'Comments to understand the why',
          ]}
        />
      </Split>
    ),
  },
  {
    id: 'report-insights',
    label: 'Insights report',
    notes: [
      '– Landing page when accessing a report',
      '– See Engagement favorability and trend',
      '– This report shows favorability for all other factors as well to provide a high level overview',
      '',
      '– Use the insight report to understand trend, identify low favorability scores for factors',
    ],
    render: () => (
      <Product sections={REPORTS} active="Insights">
        <InsightMock />
      </Product>
    ),
  },
  {
    id: 'report-questions',
    label: 'Questions report',
    notes: [
      '– Questions report is where customers can begin to see themes in the data when sorting by favorable score, focus, impact and trend',
      '– Questions report to identify focus areas and low favorability scores for questions',
      '– Use comments to validate favorability scores. AI comment summaries has helped to bring comments data closer to quant data',
    ],
    render: () => (
      <Product sections={REPORTS} active="Questions">
        <QuestionsMock />
      </Product>
    ),
  },
  {
    id: 'report-heatmap',
    label: 'Heatmap report',
    notes: [
      '– The heatmap allows customers to identify hotspots based on the data they’ve seen across the insight and question reports',
      '– Favorability might be low for a question or factor, but which groups are scoring lowest?',
      '– There is no trend to understand if favorability is moving up or down across surveys. It might be red, but is it moving in the right direction?',
      '– No comments data to provide additional insight into why the scores are the way they are',
    ],
    render: () => (
      <Product sections={REPORTS} active="Heatmap">
        <HeatmapMock />
      </Product>
    ),
  },
  {
    id: 'report-comments',
    label: 'Comments report',
    notes: [
      '– Comments report is a very long list of all comments grouped by question',
      '– Comments can be tagged as positive, neutral or negative, and the topic/s the comment is about',
      '– Can see favorability and trend per question of employees who left a comment',
      '– Customer PS use comments data as a tool to reinforce and create a narrative for customer results calls',
    ],
    render: () => (
      <Product sections={REPORTS} active="Comments">
        <CommentsMock />
      </Product>
    ),
  },
  {
    id: 'strategic-alignment',
    label: 'Strategic alignment',
    notes: ['– Meeting customers where they and providing the data they need', '– Custom heatmap CSAT of 61%', 'Select demographic in Heatmap CSAT of 33% (3 responses)'],
    render: () => (
      <Split compact title="Strategic alignment">
        <div className="space-y-8">
          <p>
            <Lead>Deliver new, unique and valued workforce insights</Lead>
            <br />
            Providing customers with the insights and data they need to drive decision making and action
          </p>
          <p>
            <Lead>Improving the admin experience for enterprises</Lead>
            <br />
            First step towards providing customers with contextual insight
          </p>
          <div>
            <Lead>Success metrics</Lead>
            <Bullets
              items={[
                'Increase heatmap CSAT from baseline of 47%',
                '% of users view the drawer (activation)',
                'Avg number of views of the drawer (adoption)',
              ]}
            />
          </div>
        </div>
      </Split>
    ),
  },
  {
    id: 'discovery-process',
    label: 'Discovery process',
    notes: [
      'Desk + gen research',
      '• Reviewed previous discovery on the heatmap from as far back on 2021 that surfaced the type of questions customers are looking to answer',
      '• Reviewed customer feedback (airtable at the time) to identify opportunities',
      '• Interviewed customers to understand how/where heatmap fits into their workflow and unmet needs',
      '',
      'PSX interviews',
      '• Understand how they use the platform for results calls and gaps in reporting',
    ],
    render: () => (
      <Split title={<>Discovery<br />process</>}>
        <Bullets
          items={['Desk + generative research', 'PSX interviews', 'Competitor analysis', 'Engineering feasibility', 'UX pattern exploration', 'User testing']}
        />
      </Split>
    ),
  },
  {
    id: 'current-state',
    label: 'Current state',
    notes: [
      'Customers need to manually look across all of our reports to understand what’s happening in the organisation',
      '',
      '– Reports are disparate with little to no connectivity between the data',
      '– Customers need to manually look through reports to identify hotspots, opportunities and understand why the results are the way they are',
      '– Customer people science have a playbook template that they fill out for customer results calls to provide a narrative to the data',
      '– To achieve this they need to look across all of our reports and manually identify hotspots in the heatmap, dig into comments to understand why, look for any trends across factors (e.g all leadership questions have low favorability)',
    ],
    render: () => (
      <>
        <DiagramText title="Current state">
          <p>Customers manually look through favorability scores and comments across multiple reports to understand results.</p>
          <p>Admins are trying to identify the narrative in the data to communicate the survey results across the org.</p>
        </DiagramText>
        <Diagram nodes={CURRENT_NODES} edges={CURRENT_EDGES} />
      </>
    ),
  },
  {
    id: 'future-state',
    label: 'Future state',
    notes: [
      '– Our goal: How can we start to move towards a vision where we surface contextual and personalised insights? Our current reports are tailored towards admins looking for different insights vs HR admin vs leader of leaders vs leader of a team',
      '',
      '– Move away from disparate reporting, to a guided experience to surface insights, and provide tools to enable customers to dig deeper into the data to understand the why',
      '',
      '– Surface the insights, and contextual data, that customers need to understand survey results',
      '',
      '– Embed coaching, AI and data from across the platform. Examples;',
      '• Teams scoring low on the L&D factor – are they creating development plans? Do they have goals?',
    ],
    render: () => (
      <>
        <DiagramText title="Future state">
          <p>Provide contextual insights tailored to different roles through a guided experience.</p>
          <p>Integrate coaching, AI, and cross-platform data to surface new insights.</p>
        </DiagramText>
        <Diagram
          nodes={FUTURE_NODES}
          edges={[
            ['leader', 'engage', 'yellow'],
            ['coach', 'engage', 'green'],
            ['engage', 'third', 'purple'],
          ]}
          extra={
            <g fill="none" strokeWidth="2">
              {/* The summary fans out to each report */}
              <path d="M907,432 V464 M680,464 H1131 M680,464 V466 M793,464 V465 M907,464 V465 M1020,464 V464 M1131,464 V464" stroke="var(--tertiary)" />
              {/* Coach and third party data reach the reports from either side */}
              <path d="M590,437 V517 H629" stroke="#1F9D55" />
              <path d="M1213,436 V515 H1182" stroke="#6C47F0" />
            </g>
          }
        />
      </>
    ),
  },
  {
    id: 'first-step',
    label: 'First step: Heatmap',
    notes: [
      '– The heatmap is the 3rd most viewed report besides the insight report (landing page) and comments.',
      '',
      '– The heatmap is where customers go to identify hotspots & areas of concern across the organisation, but they’re looking for more context to understand the data',
      '',
      '• This score might be low, or high, but is the participation rate representative of the whole group?',
      '• If this team has a very low score, how many of them are neutral? We know that it is easier to make neutral employees favorable, so that’s a possible area of opportunity',
      '• This score might be low, but is it trending upward compared to last survey?',
      '• We know that customers, and our customer people scientists, use comments data to help understand the why behind the quantitative results. Bring in comment summaries and comment comparisons',
    ],
    render: () => (
      <>
        <DiagramText title="First step: Heatmap">
          <p>We’re in the process of rebuilding the frontends of all of our reports in Engage, and eventually we’ll need to rebuild the backend to unlock all of this data.</p>
          <p>
            We’re meeting customers where they are, and starting with the Heatmap, to provide contextual data to help build a picture of <Lead>what</Lead> is happening and <Lead>why</Lead>
          </p>
        </DiagramText>
        <Diagram
          nodes={FIRST_NODES}
          edges={[
            ['heatmap', 'insight'],
            ['heatmap', 'questions'],
            ['heatmap', 'comments'],
            ['heatmap', 'ai1', 'green'],
            ['heatmap', 'ai2', 'green'],
          ]}
        />
      </>
    ),
  },
  {
    id: 'inspector-rfc',
    label: 'Design RFC: Inspector',
    notes: [],
    render: () => (
      <div className="flex h-full flex-col items-center justify-between pb-9 pt-10">
        <div className="w-full px-[100px]">
          <h2 className="text-[26px] font-medium tracking-[-0.01em]" style={{ color: 'var(--link)' }}>
            Design RFC: Inspector
          </h2>
          <ul className="mt-3 space-y-1 text-[19px] leading-7 text-secondary">
            {['Contextual click', 'Global layout shifting', 'Dedicated visual affordance that triggers the inspector to open and/or close'].map((t) => (
              <li key={t} className="flex gap-3">
                <span className="mt-[11px] h-[5px] w-[5px] shrink-0 rounded-full bg-secondary" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <InspectorWireframe />
        <SectionNav sections={INSPECTOR} active="Design system" />
      </div>
    ),
  },
  {
    id: 'inspector-users',
    label: 'Inspector: Users',
    notes: [],
    render: () => (
      <Product sections={INSPECTOR} active="Users">
        <div className="pt-16">
          <TableDrawerMock
            title="Account settings"
            arrowY={82}
            columns={['Employee', 'Email']}
            rows={[
              { name: 'Alberto Coleman', extra: 'albertocoleman+21183@piedpiper4315.com' },
              { name: 'Anne May', extra: 'annemay+57701@piedpiper4315.com' },
              { name: 'Ann Estrada', extra: 'annestrada+67104@piedpiper4315.com' },
              { name: 'Anselm Hoffmann', extra: 'brian.durand+anselm@cultureamp.com' },
              { name: 'Antoinette Johnston', extra: 'antoinettejohnston+10010@piedpiper4315.com' },
              { name: 'Benny Ortega', extra: 'bennyortega+48936@piedpiper4315.com' },
            ]}
            drawerName="Alberto Coleman"
            drawerLines={['Name', 'Preferred name', 'Preferred language', 'Employee ID', 'Email']}
          />
        </div>
      </Product>
    ),
  },
  {
    id: 'inspector-calibrations',
    label: 'Inspector: Calibrations',
    notes: [],
    render: () => (
      <Product sections={INSPECTOR} active="Calibrations">
        <div className="pt-16">
          <TableDrawerMock
            title="Org wide"
            headerPurple
            arrowY={118}
            columns={['Employee', 'Manager']}
            rows={[
              { name: 'Abel Blake', extra: 'Sara Eichel' },
              { name: 'Adala Kunze', extra: 'Ben Rosenbauer' },
              { name: 'Adrian Wise', extra: 'Peter Evans' },
              { name: 'Alberto Coleman', extra: 'Kelli Chandler' },
              { name: 'Alex Burns', extra: 'Sara Eichel' },
              { name: 'Alice Kim', extra: 'Peter Evans' },
            ]}
            drawerName="Abel Blake"
            drawerLines={['Overall, how would you evaluate this person’s performance?', 'How has this person progressed over this review period?', 'What was this person’s impact on team, department and organizational goals?']}
          />
        </div>
      </Product>
    ),
  },
]

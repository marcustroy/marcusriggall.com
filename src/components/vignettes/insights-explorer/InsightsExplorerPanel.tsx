'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Button, Heading, Icon, LoadingParagraph, Select, Tab, TabList, Tabs, Tag, Text } from '@kaizen/components';
import '@/styles/kaizen.css';
import { Legend, TrendChart, buildSeries } from './EngagementDrawerPanel';
import { REPORT_DATA, REPORT_OPTIONS, participationRate, questionTrend, type FocusArea, type ReportData, type Split } from './reports';

// The Culture Amp Summary report, with the Insights drawer that opens from the Engagement key factor.
// Built from Kaizen components and tokens at the product's real size (a 1140 x 860 page), then scaled to
// fill the column. It is a picture of real (light) software, so it uses Kaizen's light tokens, not the site theme.

const WIDTH = 1140;
const DRAWER_WIDTH = 354;

const INK = 'var(--color-purple-800)';
const RULE = 'var(--color-gray-300)';
const BORDER = 'var(--color-gray-400)';
const FAVORABLE = 'var(--color-green-300)';
const NEUTRAL = 'var(--color-gray-300)';
const UNFAVORABLE = 'var(--color-red-300)';
const POSITIVE = 'var(--color-green-500)';
const NEGATIVE = 'var(--color-red-500)';
const LINK = 'var(--color-blue-500)';
const RADIUS = 'var(--border-solid-border-radius)';
// Culture Amp's page titles are set in Tiempos Headline
const SERIF = '"Tiempos Headline", Georgia, "Times New Roman", serif';
const EASE = 'cubic-bezier(0.25, 0.1, 0.25, 1)';

type DrawerView = 'closed' | 'overview' | 'focus' | 'spread';

// What the drawer is about: the Engagement key factor, or one of the question tiles
type Subject = { id: string; title: string; factor?: string; split: Split; delta: number };

function subjectFor(id: string, report: ReportData): Subject | null {
  if (id === 'engagement') return { id, title: 'Engagement', split: report.split, delta: report.delta };
  const [group, index] = id.split(':');
  const item = (group === 'well' ? report.doingWell : report.opportunities)[Number(index)];
  return item ? { id, title: item.title, factor: item.factor, split: item.split, delta: item.delta } : null;
}

/* ----------------------------- Small parts ----------------------------- */

// Favorable / neutral / unfavorable bar. Segment widths ease, so a bar can grow from its loading state.
function Bar({ split, labels = 'favorable', height = 20 }: { split: Split; labels?: 'favorable' | 'all'; height?: number }) {
  const [fav, neu, unf] = split;
  const segment = (value: number, background: string, show: boolean, align: 'end' | 'center') => (
    <span
      className={`flex items-center overflow-hidden ${align === 'end' ? 'justify-end pr-2' : 'justify-center'}`}
      style={{ width: `${value}%`, background, transition: `width 600ms ${EASE}` }}
    >
      {show && value >= 6 ? value : null}
    </span>
  );
  return (
    <div className="flex w-full overflow-hidden text-[13px] font-semibold leading-none" style={{ height, color: INK, borderRadius: 2 }}>
      {segment(fav, FAVORABLE, true, 'end')}
      {segment(neu, NEUTRAL, labels === 'all', 'center')}
      {segment(unf, UNFAVORABLE, labels === 'all', 'center')}
    </div>
  );
}

// "↓ 18% Company overall"
function Delta({ value, label = 'Company overall' }: { value: number; label?: string }) {
  const up = value > 0;
  return (
    <div className="flex items-center gap-1" style={{ color: INK }}>
      <span className="flex" style={{ color: up ? POSITIVE : NEGATIVE }}>
        <Icon name={up ? 'arrow_upward' : 'arrow_downward'} isPresentational />
      </span>
      <Text variant="extra-small" tag="span">
        <span className="font-semibold" style={{ color: up ? POSITIVE : NEGATIVE }}>
          {Math.abs(value)}%
        </span>{' '}
        {label}
      </Text>
    </div>
  );
}

// The small comparison marker beside a drawer bar: the difference, over a short unfavorable bar
function DeltaMarker({ value }: { value: number }) {
  const up = value > 0;
  return (
    <div className="flex w-[22px] shrink-0 flex-col items-center gap-1 text-[10px] leading-none" style={{ color: up ? POSITIVE : NEGATIVE }}>
      {up ? `+${value}` : value}
      <span className="block h-[7px] w-[14px]" style={{ background: up ? FAVORABLE : UNFAVORABLE }} />
    </div>
  );
}

// A selectable tile (the Engagement key factor, or a question). Hover, press and selected states follow the
// product: blue-100 when hovered or selected, blue-200 while pressed, and all three scores show on the bar.
function Tile({ selected, onSelect, className = '', children }: { selected: boolean; onSelect: () => void; className?: string; children: (active: boolean) => ReactNode }) {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const active = hovered || pressed;
  return (
    <button
      type="button"
      onClick={onSelect}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => {
        setPressed(false);
        setHovered(false);
      }}
      aria-pressed={selected}
      className={`flex cursor-pointer flex-col p-[11px] text-left transition-colors duration-150 ${className}`}
      style={{
        color: INK,
        borderRadius: RADIUS,
        border: `1px solid ${selected || pressed ? 'var(--color-blue-400)' : hovered ? 'var(--color-blue-300)' : BORDER}`,
        background: pressed ? 'var(--color-blue-200)' : selected || hovered ? 'var(--color-blue-100)' : '#fff',
        boxShadow: selected || pressed ? 'inset 0 0 0 1px var(--color-blue-400)' : undefined,
      }}
    >
      {children(active)}
    </button>
  );
}

function QuestionCard({ title, factor, split, delta, selected, onSelect }: { title: string; factor: string; split: Split; delta: number; selected: boolean; onSelect: () => void }) {
  return (
    <Tile selected={selected} onSelect={onSelect}>
      {(active) => (
        <>
          <Text variant="small" tag="div">
            <span className="font-semibold">{title}</span>
          </Text>
          <div className="mb-auto mt-1">
            <Text variant="extra-small">{factor}</Text>
          </div>
          <div className="mt-3 w-full">
            <Bar split={split} labels={active ? 'all' : 'favorable'} height={17} />
          </div>
          <div className="mt-1.5">
            <Delta value={delta} />
          </div>
        </>
      )}
    </Tile>
  );
}

// A read-only stand-in for a Kaizen Select field
function SelectField({ label, value, width }: { label: string; value: string; width: number }) {
  return (
    <div style={{ width, color: INK }}>
      <Text variant="extra-small" tag="div">
        <span className="font-semibold">{label}</span>
      </Text>
      <div
        className="mt-1.5 flex h-[36px] items-center justify-between gap-1 whitespace-nowrap bg-white px-3"
        style={{ border: '1px solid var(--color-gray-500)', borderRadius: RADIUS }}
      >
        <span className="min-w-0 truncate">
          <Text variant="small" tag="span">
            {value}
          </Text>
        </span>
        <span className="flex shrink-0">
          <Icon name="expand_more" isPresentational />
        </span>
      </div>
    </div>
  );
}

/* ------------------------------- The page ------------------------------ */

function ReportPage({
  report,
  onReportChange,
  open,
  selectedId,
  onSelect,
}: {
  report: ReportData;
  onReportChange: (name: string) => void;
  open: boolean;
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  // The whole page shifts left and narrows while the drawer is open, rather than sitting underneath it
  const gutters = { '--pl': open ? '16px' : '59px', '--pr': open ? '24px' : '108px' } as CSSProperties;
  const row = 'pl-[var(--pl)] pr-[var(--pr)] transition-[padding] duration-300 ease-out';

  return (
    <div className="min-w-0 flex-1 overflow-clip" style={{ ...gutters, color: INK }}>
      {/* Title bar */}
      <div className={`flex h-[63px] items-center justify-between ${row}`} style={{ borderBottom: `1px solid ${RULE}` }}>
        <div className="flex min-w-0 items-center gap-3 transition-[margin] duration-300 ease-out" style={{ marginLeft: open ? -43 : 0 }}>
          <span
            className="flex h-[31px] w-[31px] shrink-0 items-center justify-center rounded-full transition-opacity duration-200"
            style={{ border: '2px solid var(--color-blue-300)', color: LINK, opacity: open ? 0 : 1 }}
          >
            <Icon name="arrow_back" isPresentational />
          </span>
          <span className="whitespace-nowrap text-[24px] font-medium tracking-tight" style={{ fontFamily: SERIF }}>
            Report: 2025 Engagement Survey
          </span>
          <Tag variant="statusLive" size="small">
            Live
          </Tag>
        </div>
        <div className="flex shrink-0 items-center gap-2 pl-4">
          <Button variant="secondary" size="small">
            Take action
          </Button>
          <Button variant="primary" size="small" icon={<Icon name="auto_awesome" isPresentational />}>
            Coach
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className={`flex items-center justify-between ${row}`}>
        {/* Kaizen Tabs, at the smaller size the reporting pages use */}
        <div className="-ml-3 [&_[role=tab]]:!px-3 [&_[role=tab]]:!py-[14px] [&_[role=tab]]:!text-[14px] [&_[role=tablist]]:!border-b-0">
          <Tabs defaultSelectedKey="summary">
            <TabList aria-label="Report">
              <Tab id="summary">Summary</Tab>
              <Tab id="insight">Insight</Tab>
              <Tab id="participation">Participation</Tab>
              <Tab id="questions">Questions</Tab>
              <Tab id="heatmap">Heatmap</Tab>
            </TabList>
          </Tabs>
        </div>
        {/* Pulled right by the tertiary button's padding, so Export's chevron lines up with the content's right edge */}
        <div className="-mr-4 flex shrink-0 items-center gap-1">
          <Button variant="tertiary" size="small" icon={<Icon name="build" isPresentational />}>
            Configure
          </Button>
          <Button variant="tertiary" size="small" icon={<Icon name="expand_more" isPresentational />} iconPosition="end">
            Export
          </Button>
        </div>
      </div>

      <div className={`flex gap-[24px] pt-[24px] ${row}`}>
        {/* Report filters */}
        <div className="w-[168px] shrink-0">
          {/* Kaizen Select. The report is named by its demographic (here, the department) */}
          {/* Sized to match the "Compared to" field: 146 x 36, 14px text, a 1px gray-500 border */}
          <div className="mb-4 w-[146px] [&_[class*=control]]:!min-h-[36px] [&_[class*=control]]:!h-[36px] [&_[class*=control]]:!border [&_[class*=control]]:!border-[var(--color-gray-500)] [&_[class*=control]]:!text-[14px] [&_[class*=singleValue]]:!text-[14px] [&_[class*=menu]]:!w-[200px] [&_label]:!text-[12px] [&_label]:!font-semibold [&_label]:!text-[var(--color-purple-800)]">
            <Select
              label="Select report"
              instanceId="insights-explorer-report"
              fullWidth
              isSearchable={false}
              menuPosition="absolute"
              options={REPORT_OPTIONS}
              value={REPORT_OPTIONS.find((o) => o.value === report.name)}
              onChange={(option: { value: string } | null) => option && onReportChange(option.value)}
              aria-label="Select report"
            />
          </div>
          <div className="flex justify-between">
            <Text variant="small" tag="span">
              Participation rate
            </Text>
            <Text variant="small" tag="span">
              <span className="font-semibold">{participationRate(report)}%</span>
            </Text>
          </div>
          <div className="mt-1 flex justify-between">
            <Text variant="small" tag="span">
              Responses
            </Text>
            <Text variant="small" tag="span">
              <span className="font-semibold">
                {report.responses} of {report.invited}
              </span>
            </Text>
          </div>
          <div className="mt-4">
            <Button variant="secondary" size="small" icon={<Icon name="add" isPresentational />}>
              Add filter
            </Button>
          </div>
          <div className="mt-1">
            <Button variant="tertiary" size="small">
              Clear all
            </Button>
          </div>
        </div>

        {/* The report */}
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between">
            <div className="pt-5">
              <Heading variant="heading-3" tag="h2">
                Summary
              </Heading>
            </div>
            <SelectField label="Compared to" value="Company overall ..." width={146} />
          </div>

          <div className="mt-3">
            <Heading variant="heading-4" tag="h3">
              Key factors
            </Heading>
          </div>
          <Tile selected={selectedId === 'engagement'} onSelect={() => onSelect('engagement')} className="mt-3 w-full">
            {(active) => (
              <>
                <Text variant="small" tag="div">
                  <span className="font-semibold">Engagement</span>
                </Text>
                <div className="mt-2 w-full">
                  <Bar split={report.split} labels={active ? 'all' : 'favorable'} height={17} />
                </div>
                <div className="mt-1.5">
                  <Delta value={report.delta} />
                </div>
              </>
            )}
          </Tile>

          <div className="mt-7">
            <Heading variant="heading-4" tag="h3">
              What you’re doing well
            </Heading>
          </div>
          <div className="mt-1">
            <Text variant="small">Celebrate success with your highest favorable scoring questions.</Text>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-[10px]">
            {report.doingWell.map((item, i) => (
              <QuestionCard key={i} {...item} selected={selectedId === `well:${i}`} onSelect={() => onSelect(`well:${i}`)} />
            ))}
          </div>

          <div className="mt-7">
            <Heading variant="heading-4" tag="h3">
              Your top opportunities
            </Heading>
          </div>
          <div className="mt-1">
            <Text variant="small">Based on your results, Culture Amp’s Focus Agent recommends these areas with the most potential for positive change.</Text>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-[10px]">
            {report.opportunities.map((item, i) => (
              <QuestionCard key={i} {...item} selected={selectedId === `opp:${i}`} onSelect={() => onSelect(`opp:${i}`)} />
            ))}
          </div>

          <div className="pb-6" />
        </div>
      </div>
    </div>
  );
}

/* ------------------------------- The drawer ------------------------------ */

// `subtitle` is the factor a question belongs to. A factor has none.
function DrawerShell({ title, subtitle, onBack, onClose, children }: { title: string; subtitle?: string; onBack?: () => void; onClose: () => void; children: ReactNode }) {
  return (
    <aside className="flex shrink-0 flex-col overflow-clip bg-white" style={{ contain: 'size', width: DRAWER_WIDTH, borderLeft: `1px solid ${RULE}`, color: INK }}>
      <div className="px-4 pb-3 pt-2" style={{ borderBottom: `1px solid ${RULE}` }}>
        <div className="flex items-center justify-between">
          {onBack ? (
            <div className="-ml-2">
              <Button variant="tertiary" size="small" icon={<Icon name="arrow_back" isPresentational />} onPress={onBack}>
                Back
              </Button>
            </div>
          ) : (
            <div className="pt-1">
              <Heading variant="heading-4" tag="h4">
                {title}
              </Heading>
            </div>
          )}
          <div className="-mr-2 flex items-center">
            <Button variant="tertiary" size="small" hasHiddenLabel icon={<Icon name="cloud_download" isPresentational />}>
              Download
            </Button>
            <Button variant="tertiary" size="small" hasHiddenLabel icon={<Icon name="close" isPresentational />} onPress={onClose}>
              Close
            </Button>
          </div>
        </div>
        {onBack && (
          <Heading variant="heading-4" tag="h4">
            {title}
          </Heading>
        )}
        {subtitle && (
          <div className="mt-0.5">
            <Text variant="extra-small">{subtitle}</Text>
          </div>
        )}
      </div>
      <div className="min-h-0 flex-1 overflow-clip">{children}</div>
    </aside>
  );
}

function Section({ children, rule = true }: { children: ReactNode; rule?: boolean }) {
  return (
    <div className="px-4 py-4" style={rule ? { borderBottom: `1px solid ${RULE}` } : undefined}>
      {children}
    </div>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <Text variant="small" tag="div">
      <span className="font-semibold">{children}</span>
    </Text>
  );
}

// `joinBelow` / `joinAbove` drop the 8px inset on that edge, so two links stack with no space between them
function DrawerLink({
  title,
  children,
  onClick,
  divider = true,
  joinBelow = false,
  joinAbove = false,
}: {
  title: string;
  children: ReactNode;
  onClick: () => void;
  divider?: boolean;
  joinBelow?: boolean;
  joinAbove?: boolean;
}) {
  return (
    // The hover fill (Kaizen gray-200, 8px radius) sits 8px inside the row's dividers
    <div className={`px-2 ${joinAbove ? 'pt-0' : 'pt-2'} ${joinBelow ? 'pb-0' : 'pb-2'}`} style={divider ? { borderBottom: `1px solid ${RULE}` } : undefined}>
    <button
      type="button"
      onClick={onClick}
      className="flex w-full items-center justify-between gap-4 rounded-[8px] px-2 py-2 text-left transition-colors duration-150 hover:bg-[var(--color-gray-200)]"
      style={{ color: INK }}
    >
      <span>
        <SectionTitle>{title}</SectionTitle>
        <span className="mt-1 block">
          <Text variant="extra-small">{children}</Text>
        </span>
      </span>
      <span className="flex shrink-0">
        <Icon name="arrow_forward" isPresentational />
      </span>
    </button>
    </div>
  );
}

function Overview({ report, subject, loading, onNavigate }: { report: ReportData; subject: Subject; loading: boolean; onNavigate: (v: 'focus' | 'spread') => void }) {
  const isFactor = subject.id === 'engagement';
  const data = isFactor ? report.trend : questionTrend(subject.split);
  const trend = buildSeries(data.favorable, data.neutral);
  return (
    <div>
      <Section>
        <SectionTitle>{isFactor ? 'Participation rate and favorable score' : 'Favorable score'}</SectionTitle>
        {loading ? (
          <div className="mt-3">
            <LoadingParagraph isAnimated width={45} />
            <LoadingParagraph isAnimated width={90} noBottomMargin />
          </div>
        ) : (
          <>
            {isFactor && (
              <div className="mt-1">
                <Text variant="extra-small">
                  Participation rate: {participationRate(report)}% ({report.responses} of {report.invited})
                </Text>
              </div>
            )}
            <div className={isFactor ? 'mt-2' : 'mt-3'}>
              <Bar split={subject.split} labels="all" height={17} />
            </div>
            <div className="mt-1.5">
              <Delta value={subject.delta} />
            </div>
          </>
        )}
      </Section>
      <Section rule={!loading}>
        <SectionTitle>Trend</SectionTitle>
        <div className="mt-3">
          <TrendChart fluid series={trend} />
        </div>
        <div className="mt-2">
          <Legend small />
        </div>
      </Section>
      {!loading && (
        <>
          {isFactor && (
            <DrawerLink title="Recommended focus areas" onClick={() => onNavigate('focus')} divider={false} joinBelow>
              Focus areas are recommended to prioritize actions for improvement. They are based on the questions impact on the outcome measure, favorable score and comparison to benchmarks
            </DrawerLink>
          )}
          <DrawerLink title="Spread of scores by demographic" onClick={() => onNavigate('spread')} joinAbove={isFactor}>
            Demographics with the largest spread of favorable scores
          </DrawerLink>
        </>
      )}
    </div>
  );
}

// Impact rating: a pill that fills further for a higher impact
function ImpactIcon({ impact }: { impact: FocusArea['impact'] }) {
  return (
    <span className="relative block h-[11px] w-[20px] rounded-full" style={{ background: 'var(--color-gray-300)' }}>
      <span
        className="absolute inset-y-0 left-0 rounded-full"
        style={{ width: impact === 'High' ? '70%' : '50%', background: 'var(--color-gray-500)' }}
      />
    </span>
  );
}

function FocusAreas({ report }: { report: ReportData }) {
  // The bars load as a grey placeholder, then grow into the results
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      <Section>
        <Text variant="extra-small">Focus areas are based on the question’s impact on the outcome measure, favorable score and comparison to benchmarks</Text>
      </Section>
      <div className="px-4 pt-4">
        <SectionTitle>Showing impact on Engagement for company overall</SectionTitle>
        <div className="mt-1">
          <Text variant="extra-small">
            Impact is calculated for groups with 25 or more responses as{' '}
            <span className="underline" style={{ color: LINK }}>
              fewer responses provides an unreliable impact rating
            </span>
            . The impact rating displayed here is based on the company overall, but the other results are based on the applied filters.
          </Text>
        </div>
        <div className="mt-2">
          {report.focusAreas.map((f, i) => (
            <div key={i} className="flex gap-3 py-3" style={i ? { borderTop: `1px solid ${RULE}` } : undefined}>
              <div className="flex w-[34px] shrink-0 flex-col items-center gap-1 pt-1 text-[10px]">
                <ImpactIcon impact={f.impact} />
                {f.impact}
              </div>
              <div className="min-w-0 flex-1">
                <Text variant="extra-small">{f.title}</Text>
                <div className="mt-0.5 text-[10px]">{f.factor}</div>
                <div className="mt-2 flex items-end gap-2">
                  <div className="flex-1">
                    <Bar split={ready ? f.split : [0, 100, 0]} labels="all" height={17} />
                  </div>
                  <DeltaMarker value={f.delta} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Spread({ report }: { report: ReportData }) {
  const rows = report.spread;
  return (
    <div>
      <Section rule={false}>
        <Text variant="extra-small">Demographics with the largest spread of favorable scores</Text>
      </Section>
      {rows.map(([name, value]) => (
        <div key={name} className="mx-4 py-3" style={{ borderBottom: `1px solid ${RULE}` }}>
          <SectionTitle>{name}</SectionTitle>
          <div className="mt-1">
            <Text variant="extra-small">{value}</Text>
          </div>
        </div>
      ))}
    </div>
  );
}

/* --------------------------------- Panel --------------------------------- */

export default function InsightsExplorerPanel() {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.6);
  // The page is as tall as its content (24px below the last tiles), so measure it rather than fix it
  const canvasRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(900);
  const [view, setView] = useState<DrawerView>('closed');
  const [loading, setLoading] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [reportName, setReportName] = useState(REPORT_DATA[0].name);
  const report = REPORT_DATA.find((r) => r.name === reportName) ?? REPORT_DATA[0];
  const loadTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / WIDTH);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    const canvas = canvasRef.current;
    const measure = () => canvas && setHeight(canvas.offsetHeight);
    measure();
    const heightObserver = new ResizeObserver(measure);
    if (canvas) heightObserver.observe(canvas);
    return () => {
      observer.disconnect();
      heightObserver.disconnect();
    };
  }, []);

  useEffect(() => () => clearTimeout(loadTimer.current), []);

  const close = () => {
    clearTimeout(loadTimer.current);
    setLoading(false);
    setView('closed');
    setSelectedId(null);
  };

  // Selecting a tile opens the drawer for it, or switches it to that tile. Selecting the open tile closes it.
  // The drawer shows its loading state first, as the product does.
  const select = (id: string) => {
    if (selectedId === id && view !== 'closed') return close();
    clearTimeout(loadTimer.current);
    setSelectedId(id);
    setView('overview');
    setLoading(true);
    loadTimer.current = setTimeout(() => setLoading(false), 700);
  };

  const open = view !== 'closed';
  const subject = selectedId ? subjectFor(selectedId, report) : null;

  return (
    <div ref={ref} className="kaizen-scope relative w-full overflow-clip rounded-lg bg-white" style={{ height: height * scale }}>
      {/* As wide as the card at this scale (not a fixed 1140), so the bars and rules always reach its edges */}
      <div ref={canvasRef} className="flex bg-white" style={{ width: `${100 / scale}%`, transform: `scale(${scale})`, transformOrigin: 'top left' }}>
        <ReportPage report={report} onReportChange={setReportName} open={open} selectedId={selectedId} onSelect={select} />
        {view === 'overview' && subject && (
          <DrawerShell title={subject.title} subtitle={subject.factor} onClose={close}>
            <Overview report={report} subject={subject} loading={loading} onNavigate={setView} />
          </DrawerShell>
        )}
        {view === 'focus' && (
          <DrawerShell title="Recommended focus areas" subtitle={subject?.factor} onBack={() => setView('overview')} onClose={close}>
            <FocusAreas report={report} />
          </DrawerShell>
        )}
        {view === 'spread' && (
          <DrawerShell title="Spread of scores by demographic" subtitle={subject?.factor} onBack={() => setView('overview')} onClose={close}>
            <Spread report={report} />
          </DrawerShell>
        )}
      </div>
    </div>
  );
}

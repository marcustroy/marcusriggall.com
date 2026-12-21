'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Button, Heading, Icon, LoadingHeading, LoadingParagraph, Select, Tab, TabList, Tabs, Tag, Text } from '@kaizen/components';
import '@/styles/kaizen.css';
import { Legend, TrendChart, buildSeries } from './EngagementDrawerPanel';
import { Bar, Delta, INK, NEGATIVE, POSITIVE, QuestionTile, RADIUS } from './QuestionTile';
import { REPORT_DATA, REPORT_OPTIONS, participationRate, questionTrend, commentSummaryFor, type Sentiment, type ReportData, type Split } from './reports';

// The Culture Amp Summary report, with the Insights drawer that opens from the Engagement key factor.
// Built from Kaizen components and tokens at the product's real size (a 1140 x 860 page), then scaled to
// fill the column. It is a picture of real (light) software, so it uses Kaizen's light tokens, not the site theme.

const WIDTH = 1140;
const DRAWER_WIDTH = 354;

const RULE = 'var(--color-gray-300)';
const LINK = 'var(--color-blue-500)';
// Culture Amp's page titles are set in Tiempos Headline
const SERIF = '"Tiempos Headline", Georgia, "Times New Roman", serif';

type DrawerView = 'closed' | 'overview' | 'focus' | 'spread' | 'comments';

// What the drawer is about: the Engagement key factor, or one of the question tiles
type Subject = { id: string; title: string; factor?: string; split: Split; delta: number };

// The sub heading of a drawer sub-view: the factor ("Engagement"), or the question and its factor
function crumb(subject: Subject | null) {
  if (!subject) return undefined;
  return subject.factor ? `${subject.title} / ${subject.factor}` : subject.title;
}

function subjectFor(id: string, report: ReportData): Subject | null {
  if (id === 'engagement') return { id, title: 'Engagement', split: report.split, delta: report.delta };
  const [group, index] = id.split(':');
  const item = (group === 'well' ? report.doingWell : report.opportunities)[Number(index)];
  return item ? { id, title: item.title, factor: item.factor, split: item.split, delta: item.delta } : null;
}

/* ----------------------------- Small parts ----------------------------- */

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
          <QuestionTile title="Engagement" split={report.split} delta={report.delta} selected={selectedId === 'engagement'} onSelect={() => onSelect('engagement')} className="mt-3 w-full" />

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
              <QuestionTile key={i} title={item.title} meta={item.factor} split={item.split} delta={item.delta} selected={selectedId === `well:${i}`} onSelect={() => onSelect(`well:${i}`)} />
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
              <QuestionTile key={i} title={item.title} meta={item.factor} split={item.split} delta={item.delta} selected={selectedId === `opp:${i}`} onSelect={() => onSelect(`opp:${i}`)} />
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
function DrawerShell({ title, icon, subtitle, onBack, onClose, children }: { title: string; icon?: ReactNode; subtitle?: string; onBack?: () => void; onClose: () => void; children: ReactNode }) {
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
          <div className="flex items-center gap-2">
            {icon}
            <Heading variant="heading-4" tag="h4">
              {title}
            </Heading>
          </div>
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
  icon,
  children,
  onClick,
  divider = false,
  joinBelow = false,
  joinAbove = false,
}: {
  title: string;
  icon?: ReactNode;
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
        <span className="flex items-center gap-2">
          {icon}
          <SectionTitle>{title}</SectionTitle>
        </span>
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

function Overview({ report, subject, loading, onNavigate }: { report: ReportData; subject: Subject; loading: boolean; onNavigate: (v: 'focus' | 'spread' | 'comments') => void }) {
  const isFactor = subject.id === 'engagement';
  const data = isFactor ? report.trend : questionTrend(subject.split);
  const trend = buildSeries(data.favorable, data.neutral);
  return (
    <div>
      <Section>
        <SectionTitle>Participation rate and favorable score</SectionTitle>
        {loading ? (
          <div className="mt-3">
            <LoadingParagraph isAnimated width={45} />
            <LoadingParagraph isAnimated width={90} noBottomMargin />
          </div>
        ) : (
          <>
            <div className="mt-1">
              <Text variant="extra-small">
                Participation rate: {participationRate(report)}% ({report.responses} of {report.invited})
              </Text>
            </div>
            <div className="mt-2">
              <Bar split={subject.split} labels="all" height={17} />
            </div>
            <div className="mt-1.5">
              <Delta value={subject.delta} />
            </div>
          </>
        )}
      </Section>
      <Section rule={false}>
        <SectionTitle>Trend</SectionTitle>
        <div className="mt-3">
          <TrendChart fluid series={trend} />
        </div>
        <div className="mt-2">
          <Legend small />
        </div>
      </Section>
      {loading ? (
        // Skeletons for the two links, until the insights have loaded
        <div className="px-4 py-3">
          {Array.from({ length: isFactor ? 2 : 3 }, (_, i) => (
            <div key={i} className="py-2">
              <LoadingHeading variant="heading-6" isAnimated width={55} />
              <LoadingParagraph isAnimated width={95} />
              <LoadingParagraph isAnimated width={70} noBottomMargin />
            </div>
          ))}
        </div>
      ) : (
        <>
          {isFactor && (
            <DrawerLink title="Recommended focus areas" onClick={() => onNavigate('focus')} divider={false} joinBelow>
              Focus areas are recommended to prioritize actions for improvement. They are based on the questions impact on the outcome measure, favorable score and comparison to benchmarks
            </DrawerLink>
          )}
          <DrawerLink title="Spread of scores by demographic" onClick={() => onNavigate('spread')} joinAbove={isFactor} joinBelow={!isFactor}>
            Demographics with the largest spread of favorable scores
          </DrawerLink>
          {!isFactor && (
            <DrawerLink title="AI comment summaries" icon={<Icon name="auto_awesome" isPresentational />} onClick={() => onNavigate('comments')} joinAbove>
              Summarize employee feedback across survey comments to uncover insights and areas of focus
            </DrawerLink>
          )}
        </>
      )}
    </div>
  );
}

function FocusAreas({ report, loading }: { report: ReportData; loading: boolean }) {
  // Once loaded, the bars start as a grey placeholder, then grow into the results
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (loading) return;
    const timer = setTimeout(() => setReady(true), 60);
    return () => clearTimeout(timer);
  }, [loading]);

  return (
    <div>
      <Section>
        <Text variant="extra-small">Focus areas are based on the question’s impact on the outcome measure, favorable score and comparison to benchmarks</Text>
      </Section>
      <div className="px-4 py-4">
        <div className="flex flex-col gap-5">
          {loading
            ? report.focusAreas.map((f, i) => (
                // A Kaizen loading skeleton in the shape of a tile: title, meta, bar and comparison
                <div key={i}>
                  <LoadingParagraph isAnimated width={90} />
                  <LoadingParagraph isAnimated width={55} />
                  <LoadingParagraph isAnimated width={100} noBottomMargin />
                </div>
              ))
            : report.focusAreas.map((f, i) => (
                <QuestionTile key={i} bordered={false} title={f.title} meta={f.factor} impact={f.impact} split={ready ? f.split : [0, 100, 0]} delta={f.delta} />
              ))}
        </div>
      </div>
    </div>
  );
}

function Spread({ report, loading }: { report: ReportData; loading: boolean }) {
  const rows = report.spread;
  return (
    <div>
      <Section rule={false}>
        <Text variant="extra-small">Demographics with the largest spread of favorable scores</Text>
      </Section>
      {loading
        ? rows.map(([name]) => (
            <div key={name} className="mx-4 py-3" style={{ borderBottom: `1px solid ${RULE}` }}>
              <LoadingHeading variant="heading-6" isAnimated width={40} />
              <LoadingParagraph isAnimated width={70} noBottomMargin />
            </div>
          ))
        : rows.map(([name, value]) => (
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

const SENTIMENT_ICON: Record<Sentiment, string> = { Positive: 'sentiment_satisfied', Neutral: 'sentiment_neutral', Negative: 'sentiment_dissatisfied' };
const SENTIMENT_COLOR: Record<Sentiment, string> = { Positive: POSITIVE, Neutral: INK, Negative: NEGATIVE };

// AI comment summaries for a question: the sentiment split, then a summary of each sentiment
function Comments({ report, subject, loading }: { report: ReportData; subject: Subject; loading: boolean }) {
  const data = commentSummaryFor(report, subject);
  const [expanded, setExpanded] = useState<Sentiment | null>(null);

  return (
    <div>
      <Section>
        <Text variant="small">Summarize employee feedback across survey comments to uncover insights and areas of focus</Text>
      </Section>
      {loading ? (
        <div className="px-4 py-4">
          <LoadingHeading variant="heading-6" isAnimated width={35} />
          <LoadingParagraph isAnimated width={80} />
          {[0, 1, 2].map((i) => (
            <div key={i} className="mt-4">
              <LoadingHeading variant="heading-6" isAnimated width={25} />
              <LoadingParagraph isAnimated width={100} />
              <LoadingParagraph isAnimated width={90} noBottomMargin />
            </div>
          ))}
        </div>
      ) : (
        <div className="px-4 py-4">
          <div className="mb-4 flex items-center gap-3 whitespace-nowrap text-[11px]">
            <span className="flex items-center gap-1">
              <Icon name="chat_bubble" isPresentational /> {data.total} comments
            </span>
            <span className="flex items-center gap-1">
              <Icon name="group" isPresentational /> {data.commentedPercent}% of participants commented
            </span>
          </div>
          <SectionTitle>Sentiment analysis</SectionTitle>
          <div className="mt-2 flex items-center gap-4 text-[12px] font-semibold">
            {data.sentiments.map((s) => (
              <span key={s.sentiment} className="flex items-center gap-1" style={{ color: SENTIMENT_COLOR[s.sentiment] }}>
                <Icon name={SENTIMENT_ICON[s.sentiment]} isPresentational /> {s.percent}% ({s.count})
              </span>
            ))}
          </div>
          <div className="mt-1">
            <Text variant="extra-small">
              {data.total} of {data.total} comments have sentiment tags
            </Text>
          </div>
          {data.sentiments.map((s) => (
            <div key={s.sentiment} className="mt-5">
              <SectionTitle>{s.sentiment}</SectionTitle>
              <div className="mt-1">
                <Text variant="extra-small">{s.summary}</Text>
              </div>
              <div className="mt-1 flex items-center justify-between">
                {/* 8px side padding, pulled left by 8px plus its 2px border so the label lines up with the text above */}
                <div className="-ml-[10px] [&_button]:!px-2">
                <Button
                  variant="tertiary"
                  size="small"
                  icon={<Icon name={expanded === s.sentiment ? 'expand_less' : 'expand_more'} isPresentational />}
                  iconPosition="end"
                  onPress={() => setExpanded(expanded === s.sentiment ? null : s.sentiment)}
                >
                  Show {s.comments.length} representative {s.comments.length === 1 ? 'comment' : 'comments'}
                </Button>
                </div>
                <span className="-mr-2 flex items-center">
                  <Button variant="tertiary" size="small" hasHiddenLabel icon={<Icon name="thumb_up" isPresentational />}>
                    Helpful
                  </Button>
                  <Button variant="tertiary" size="small" hasHiddenLabel icon={<Icon name="thumb_down" isPresentational />}>
                    Not helpful
                  </Button>
                  <Button
                    variant="tertiary"
                    size="small"
                    hasHiddenLabel
                    icon={<Icon name="content_copy" isPresentational />}
                    onPress={() => navigator.clipboard?.writeText(s.summary).catch(() => {})}
                  >
                    Copy summary
                  </Button>
                </span>
              </div>
              {expanded === s.sentiment && (
                <ul className="mt-2 flex flex-col gap-2">
                  {s.comments.map((c) => (
                    <li key={c}>
                      <Text variant="extra-small">“{c}”</Text>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}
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

  // Going from the overview into a focus areas or spread view loads it first. Going back does not.
  const navigate = (next: DrawerView) => {
    clearTimeout(loadTimer.current);
    setView(next);
    const needsLoad = next === 'focus' || next === 'spread' || next === 'comments';
    setLoading(needsLoad);
    if (needsLoad) loadTimer.current = setTimeout(() => setLoading(false), 700);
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
            <Overview report={report} subject={subject} loading={loading} onNavigate={navigate} />
          </DrawerShell>
        )}
        {view === 'focus' && (
          <DrawerShell title="Recommended focus areas" subtitle={crumb(subject)} onBack={() => navigate('overview')} onClose={close}>
            <FocusAreas report={report} loading={loading} />
          </DrawerShell>
        )}
        {view === 'comments' && subject && (
          <DrawerShell title="AI comment summaries" icon={<Icon name="auto_awesome" isPresentational />} subtitle={crumb(subject)} onBack={() => navigate('overview')} onClose={close}>
            <Comments report={report} subject={subject} loading={loading} />
          </DrawerShell>
        )}
        {view === 'spread' && (
          <DrawerShell title="Spread of scores by demographic" subtitle={crumb(subject)} onBack={() => navigate('overview')} onClose={close}>
            <Spread report={report} loading={loading} />
          </DrawerShell>
        )}
      </div>
    </div>
  );
}

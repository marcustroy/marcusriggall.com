'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ChevronDown,
  CloudDownload,
  ExternalLink,
  Info,
  Plus,
  Radio,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';

// The Culture Amp Summary report, with the Insights drawer that opens from the Engagement key factor.
// It is drawn on a fixed 814 x 614 canvas and scaled to fill the column. The product UI is a picture of real
// (light) software, so its colours are fixed rather than taken from the site's theme tokens.

const WIDTH = 814;
const HEIGHT = 614;
const DRAWER_WIDTH = 253;

const INK = '#2F2438';
const BLUE = '#0168B3';
const GREEN = '#7FD6BE';
const RED = '#E8949C';
const GREY = '#E9E9EC';
const DOWN = '#C13550';
const UP = '#1F7A55';
const SERIF = 'Georgia, "Times New Roman", serif';

type DrawerView = 'closed' | 'overview' | 'focus' | 'spread';

/* ----------------------------- Small parts ----------------------------- */

function Bar({ fav, neu, unf, all = false, height = 14 }: { fav: number; neu: number; unf: number; all?: boolean; height?: number }) {
  const label = (n: number, show: boolean) => (show ? n : null);
  return (
    <div className="flex w-full overflow-hidden rounded-[2px] text-[9px] font-semibold" style={{ height, color: INK }}>
      <span className="flex items-center justify-end pr-1.5" style={{ width: `${fav}%`, background: GREEN }}>
        {fav}
      </span>
      <span className="flex items-center justify-center" style={{ width: `${neu}%`, background: GREY }}>
        {label(neu, all)}
      </span>
      <span className="flex items-center justify-center" style={{ width: `${unf}%`, background: RED }}>
        {label(unf, all)}
      </span>
    </div>
  );
}

function Delta({ value, label = 'Company overall' }: { value: number; label?: string }) {
  const up = value > 0;
  const Icon = up ? ArrowUp : ArrowDown;
  return (
    <div className="flex items-center gap-0.5 text-[8px]" style={{ color: INK }}>
      <Icon size={9} strokeWidth={2.4} style={{ color: up ? UP : DOWN }} />
      <span className="font-semibold" style={{ color: up ? UP : DOWN }}>
        {Math.abs(value)}%
      </span>
      <span>{label}</span>
    </div>
  );
}

function QuestionCard({ title, factor, bar, delta }: { title: string; factor: string; bar: [number, number, number]; delta: number }) {
  return (
    <div className="flex flex-col rounded-[4px] border border-[#CFD0D8] bg-white p-2" style={{ color: INK }}>
      <div className="text-[9.5px] font-semibold leading-[12px]">{title}</div>
      <div className="mb-auto mt-1 text-[8px]">{factor}</div>
      <div className="mt-1.5">
        <Bar fav={bar[0]} neu={bar[1]} unf={bar[2]} height={11} />
      </div>
      <div className="mt-1.5">
        <Delta value={delta} />
      </div>
    </div>
  );
}

function OutlineButton({ children, onClick, className = '' }: { children: ReactNode; onClick?: () => void; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-1.5 rounded-[5px] border border-[#6B6F7A] bg-white px-2.5 py-1.5 text-[9.5px] text-[#2F2438] transition-colors hover:bg-[#F4F4F5] ${className}`}
    >
      {children}
    </button>
  );
}

function SelectBox({ label, value, width }: { label: string; value: string; width: number }) {
  return (
    <div style={{ width }}>
      <div className="mb-1 text-[8px] font-semibold" style={{ color: INK }}>
        {label}
      </div>
      <div className="flex items-center justify-between gap-1 whitespace-nowrap rounded-[5px] border border-[#6B6F7A] bg-white px-2 py-[7px] text-[9px]" style={{ color: INK }}>
        {value}
        <ChevronDown size={11} />
      </div>
    </div>
  );
}

/* ------------------------------- The page ------------------------------ */

function ReportPage({ open, pressed, selected, onToggle, onPressChange }: { open: boolean; pressed: boolean; selected: boolean; onToggle: () => void; onPressChange: (v: boolean) => void }) {
  const tabs = ['Summary', 'Insight', 'Participation', 'Questions', 'Heatmap'];
  return (
    // The whole page shifts left and narrows when the drawer opens, rather than sitting underneath it
    <div
      className="min-w-0 flex-1 overflow-hidden"
      style={{ color: INK }}
    >
      <div
        className="h-full transition-[margin,padding] duration-300 ease-out"
        style={{ marginLeft: open ? -40 : 0, paddingLeft: 41, paddingRight: open ? 38 : 76 }}
      >
        {/* Header */}
        <div className="-ml-[41px] flex items-center justify-between border-b border-[#E4E4E7] py-[10px] pl-[41px]">
          <div className="flex items-center gap-2.5">
            <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full border-2" style={{ borderColor: '#7DB7E8', color: BLUE }}>
              <ArrowLeft size={11} strokeWidth={2.4} />
            </span>
            <span className="whitespace-nowrap text-[17px] font-medium tracking-tight" style={{ fontFamily: SERIF }}>
              Report: 2025 Engagement Survey
            </span>
            <span className="flex items-center gap-1 rounded-full bg-[#DDF2E8] px-1.5 py-0.5 text-[7.5px]" style={{ color: '#1c4a3a' }}>
              Live <Radio size={8} />
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2 pl-3" style={{ marginRight: open ? 8 : 76 }}>
            <OutlineButton className="!border-[#2F2438] !text-[10px] !px-3 !py-[7px] font-medium">Take action</OutlineButton>
            <span className="flex items-center gap-1.5 rounded-[5px] px-3 py-[8px] text-[10px] font-medium text-white" style={{ background: BLUE }}>
              <Sparkles size={10} /> Coach
            </span>
          </div>
        </div>
        <div className="-ml-[41px] flex items-center justify-between border-b border-[#E4E4E7] pl-[41px]">
          <div className="flex gap-5 text-[9.5px]">
            {tabs.map((t, i) => (
              <span key={t} className={`border-t-2 px-1.5 py-[11px] font-medium ${i === 0 ? '' : 'border-transparent'}`} style={i === 0 ? { borderColor: BLUE, color: BLUE } : undefined}>
                {t}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-3 whitespace-nowrap text-[8.5px]" style={{ color: BLUE, marginRight: open ? 8 : 76 }}>
            <span className="flex items-center gap-1">
              <Wrench size={9} /> Configure
            </span>
            <span className="flex items-center gap-0.5">
              Export <ChevronDown size={10} />
            </span>
          </div>
        </div>

        <div className="flex gap-6 pt-[34px]">
          {/* Filters */}
          <div className="w-[120px] shrink-0 text-[8px] leading-[11px]">
            <div className="mb-1 font-semibold">Select report</div>
            <div className="mb-3 pl-2.5">Department Report: Customer Support</div>
            <div className="mb-1.5 flex justify-between">
              <span>Participation rate</span>
              <b>100%</b>
            </div>
            <div className="flex justify-between">
              <span>Responses</span>
              <b>14 of 14</b>
            </div>
            <OutlineButton className="mt-4 w-full justify-center !border-[#6B6F7A] !py-[6px]">
              <Plus size={10} /> Add filter
            </OutlineButton>
            <div className="mt-3 pl-3">Clear all</div>
          </div>

          {/* Report */}
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between">
              <h2 className="text-[17px] font-semibold tracking-tight">Summary</h2>
              <SelectBox label="Compared to" value="Company overall ..." width={112} />
            </div>

            <h3 className="mt-[14px] text-[12px] font-semibold">Key factors</h3>
            <button
              type="button"
              onClick={onToggle}
              onPointerDown={() => onPressChange(true)}
              onPointerUp={() => onPressChange(false)}
              onPointerLeave={() => onPressChange(false)}
              aria-pressed={selected}
              className="mt-2 block w-full cursor-pointer rounded-[4px] border p-2 text-left transition-colors duration-150 hover:bg-[#F2FAFF]"
              style={{
                background: pressed ? '#BDE2F5' : selected ? '#E6F6FF' : '#fff',
                borderColor: selected || pressed ? '#7DB7E8' : '#CFD0D8',
              }}
            >
              <div className="text-[9.5px] font-semibold">Engagement</div>
              <div className="mt-1.5">
                <Bar fav={51} neu={12} unf={37} all={pressed} height={11} />
              </div>
              <div className="mt-1.5">
                <Delta value={-18} />
              </div>
            </button>

            <h3 className="mt-[22px] text-[12px] font-semibold">What you’re doing well</h3>
            <p className="mt-1 text-[8.5px]">Celebrate success with your highest favorable scoring questions.</p>
            <div className="mt-2 grid grid-cols-3 gap-[9px]">
              <QuestionCard title="I am able to arrange time out from work when I need to" factor="Work & Life Blend" bar={[93, 0, 7]} delta={5} />
              <QuestionCard title="My job performance is evaluated fairly" factor="Feedback & Recognition" bar={[93, 0, 7]} delta={14} />
              <QuestionCard title="Our physical workspace is enjoyable to work in" factor="Enablement" bar={[93, 0, 7]} delta={1} />
            </div>

            <h3 className="mt-[22px] text-[12px] font-semibold">Your top opportunities</h3>
            <p className="mt-1 text-[8.5px]">Based on your results, Culture Amp’s Focus Agent recommends these areas with the most potential for positive change.</p>
            <div className="mt-2 grid grid-cols-3 gap-[9px]">
              <QuestionCard title="Automated Support Environment is a great company for me to make a contribution to my development" factor="Learning & Development" bar={[50, 14, 36]} delta={-26} />
              <QuestionCard title="The leaders at Automated Support Environment have communicated a vision that motivates me" factor="Leadership" bar={[43, 28, 29]} delta={-27} />
              <QuestionCard title="The leaders at Automated Support Environment keep people informed about what is happening" factor="Leadership" bar={[43, 28, 29]} delta={-29} />
            </div>

            <div className="mt-5 flex items-end justify-between pb-3">
              <div className="flex items-center gap-1.5 text-[8.5px] font-medium" style={{ color: BLUE }}>
                Color setting:
                <span className="inline-block h-2.5 w-2.5 rounded-[2px]" style={{ background: GREEN }} />
                <span className="inline-block h-2.5 w-2.5 rounded-[2px]" style={{ background: RED }} />
                <span style={{ color: INK }}>Green/Red</span>
                <ChevronDown size={10} style={{ color: INK }} />
              </div>
              <SelectBox label="Language" value="English (US Language)" width={112} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------- The drawer ------------------------------ */

function DrawerShell({ title, onBack, onClose, children }: { title: string; onBack?: () => void; onClose: () => void; children: ReactNode }) {
  return (
    <aside className="flex h-full shrink-0 flex-col overflow-hidden border-l border-[#E4E4E7] bg-white text-[8.5px] leading-[12px]" style={{ width: DRAWER_WIDTH, color: INK }}>
      <div className="border-b border-[#E4E4E7] px-3 pb-2.5 pt-2.5">
        <div className="flex items-center justify-between">
          {onBack ? (
            <button type="button" onClick={onBack} className="-ml-1 flex items-center gap-1 rounded px-1 py-0.5 text-[9px] transition-colors hover:bg-[#BDE2F5]">
              <ArrowLeft size={10} /> Back
            </button>
          ) : (
            <span className="text-[12.5px] font-semibold leading-[16px]">{title}</span>
          )}
          <div className="flex items-center gap-3">
            <CloudDownload size={12} strokeWidth={2.2} />
            <button type="button" onClick={onClose} aria-label="Close" className="-m-1 rounded p-1 transition-colors hover:bg-[#F4F4F5]">
              <X size={12} strokeWidth={2.2} />
            </button>
          </div>
        </div>
        {onBack && <div className="mt-1 text-[12.5px] font-semibold leading-[16px]">{title}</div>}
        <div className="mt-0.5 text-[8px]">Engagement / Department Report: Customer Support</div>
      </div>
      <div className="min-h-0 flex-1 overflow-hidden">{children}</div>
    </aside>
  );
}

function Skeleton({ width }: { width: string }) {
  return <div className="h-[10px] animate-pulse rounded-full bg-[#E4E4E7]" style={{ width }} />;
}

function DrawerLink({ title, children, onClick }: { title: string; children: ReactNode; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="flex w-full items-start justify-between gap-3 border-b border-[#E4E4E7] px-3 py-2.5 text-left transition-colors hover:bg-[#F2FAFF]">
      <span>
        <span className="block text-[9.5px] font-semibold">{title}</span>
        <span className="mt-1 block">{children}</span>
      </span>
      <ArrowRight size={12} className="mt-2 shrink-0" />
    </button>
  );
}

function Overview({ loading, onNavigate }: { loading: boolean; onNavigate: (v: 'focus' | 'spread') => void }) {
  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-[#E4E4E7] px-3 py-2.5">
        <div className="text-[9.5px] font-semibold">Participation rate and favorable score</div>
        {loading ? (
          <div className="mt-2.5 space-y-3">
            <Skeleton width="62%" />
            <Skeleton width="96%" />
          </div>
        ) : (
          <>
            <div className="mt-1.5">Participation rate: 100% (14 of 14)</div>
            <div className="mt-2 flex items-end gap-2">
              <div className="flex-1">
                <Bar fav={51} neu={12} unf={37} all height={11} />
              </div>
              <div className="flex flex-col items-center gap-0.5 text-[7px]" style={{ color: DOWN }}>
                -18
                <span className="block h-[5px] w-2.5" style={{ background: RED }} />
              </div>
            </div>
          </>
        )}
      </div>
      <div className="border-b border-[#E4E4E7] px-3 py-2.5">
        <div className="text-[9.5px] font-semibold">Trend</div>
        <div className="mt-2 flex gap-1.5">
          <Info size={10} className="mt-px shrink-0" style={{ color: BLUE }} />
          <div>
            <div className="font-semibold">Trend unavailable for live surveys</div>
            <div className="mt-1">Trend will be available once the survey is closed</div>
          </div>
        </div>
      </div>
      {!loading && (
        <div>
          <DrawerLink title="Recommended focus areas" onClick={() => onNavigate('focus')}>
            Focus areas are recommended to prioritize actions for improvement. They are based on the questions impact on the outcome measure, favorable score and comparison to benchmarks
          </DrawerLink>
          <DrawerLink title="Spread of scores by demographic" onClick={() => onNavigate('spread')}>
            Demographics with the largest spread of favorable scores
          </DrawerLink>
        </div>
      )}
      <div className="flex justify-end px-3 pt-3">
        <OutlineButton>
          View factor insight <ExternalLink size={10} />
        </OutlineButton>
      </div>
    </div>
  );
}

const FOCUS_AREAS: { impact: string; question: string; factor: string; bar: [number, number, number]; delta: number }[] = [
  { impact: 'High', question: 'Automated Support Environment is a great company for me to make a contribution to my development', factor: 'Learning & Development', bar: [50, 14, 36], delta: -26 },
  { impact: 'High', question: 'The leaders at Automated Support Environment have communicated a vision that motivates me', factor: 'Leadership', bar: [43, 28, 29], delta: -27 },
  { impact: 'Medium', question: 'The leaders at Automated Support Environment keep people informed about what is happening', factor: 'Leadership', bar: [43, 28, 29], delta: -29 },
];

function FocusAreas() {
  return (
    <div>
      <p className="border-b border-[#E4E4E7] px-3 py-2.5">
        Focus areas are based on the question’s impact on the outcome measure, favorable score and comparison to benchmarks
      </p>
      <div className="px-3 py-2.5">
        <div className="text-[9px] font-semibold">Showing impact on Engagement for company overall</div>
        <p className="mt-1">
          Impact is calculated for groups with 25 or more responses.{' '}
          <span className="underline" style={{ color: BLUE }}>
            fewer responses provides an unreliable impact rating <ExternalLink size={8} className="inline" />
          </span>
          . The impact rating displayed here is based on the company overall, but the other results are based on the applied filters.
        </p>
        <div className="mt-2 divide-y divide-[#E4E4E7]">
          {FOCUS_AREAS.map((f) => (
            <div key={f.question} className="flex gap-2.5 py-2.5">
              <div className="flex w-[24px] shrink-0 flex-col items-center gap-0.5 text-[7px]">
                <span className="mt-1 block h-[7px] w-[15px] rounded-full bg-[#BDBDC5]" />
                {f.impact}
              </div>
              <div className="min-w-0 flex-1">
                <div className="text-[8.5px] leading-[11px]">{f.question}</div>
                <div className="mt-0.5 text-[7.5px]">{f.factor}</div>
                <div className="mt-1.5 flex items-center gap-2">
                  <div className="flex-1">
                    <Bar fav={f.bar[0]} neu={f.bar[1]} unf={f.bar[2]} all height={11} />
                  </div>
                  <div className="flex flex-col items-center gap-0.5 text-[7px]" style={{ color: DOWN }}>
                    {f.delta}
                    <span className="block h-[5px] w-2.5" style={{ background: RED }} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Spread() {
  const rows = [
    ['Gender', '51% (Group: Woman)'],
    ['Manager Name', '51% (Group: All Results)'],
    ['Remote Status', '49% (Group: Hybrid)'],
  ];
  return (
    <div className="px-3 py-2.5">
      <p className="mb-3">Demographics with the largest spread of favorable scores</p>
      <div className="divide-y divide-[#E4E4E7]">
        {rows.map(([name, value]) => (
          <div key={name} className="py-2.5 first:pt-0">
            <div className="text-[9.5px] font-semibold">{name}</div>
            <div className="mt-1">{value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* --------------------------------- Panel --------------------------------- */

export default function InsightsExplorerPanel() {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.8);
  const [view, setView] = useState<DrawerView>('closed');
  const [loading, setLoading] = useState(false);
  const [pressed, setPressed] = useState(false);
  const loadTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / WIDTH);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => () => clearTimeout(loadTimer.current), []);

  const close = () => {
    clearTimeout(loadTimer.current);
    setLoading(false);
    setView('closed');
  };

  // Opening the drawer shows its loading state first, as the product does
  const toggle = () => {
    if (view !== 'closed') return close();
    setView('overview');
    setLoading(true);
    loadTimer.current = setTimeout(() => setLoading(false), 700);
  };

  const open = view !== 'closed';

  return (
    <div ref={ref} className="relative w-full overflow-hidden rounded-lg bg-white" style={{ height: HEIGHT * scale }}>
      <div className="flex" style={{ width: WIDTH, height: HEIGHT, transform: `scale(${scale})`, transformOrigin: 'top left' }}>
        <ReportPage open={open} pressed={pressed} selected={open} onToggle={toggle} onPressChange={setPressed} />
        {view === 'overview' && (
          <DrawerShell title="Insights overview" onClose={close}>
            <Overview loading={loading} onNavigate={setView} />
          </DrawerShell>
        )}
        {view === 'focus' && (
          <DrawerShell title="Recommended focus areas" onBack={() => setView('overview')} onClose={close}>
            <FocusAreas />
          </DrawerShell>
        )}
        {view === 'spread' && (
          <DrawerShell title="Spread of scores by demographic" onBack={() => setView('overview')} onClose={close}>
            <Spread />
          </DrawerShell>
        )}
      </div>
    </div>
  );
}

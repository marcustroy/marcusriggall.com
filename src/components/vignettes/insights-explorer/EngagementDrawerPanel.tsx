"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUp, CloudDownload, X } from "lucide-react";

// The "Engagement" insights drawer from the Culture Amp Summary report, shown on the home page.
// Drawn at its natural 487px width and scaled to fit the column. Like the other product UI on the site it
// is a picture of real (light) software, so its colours are fixed rather than taken from the theme tokens.

const WIDTH = 487;
const MAX_DISPLAY_WIDTH = 310;

const INK = "#2F2438";
const MUTED = "#5C5766";
const RULE = "#E4E4E7";
const GREEN = "#7FD6BE";
const RED = "#E8949C";
const POSITIVE = "#1F7A55";

const FAVORABLE = "#69D0B2";
const NEUTRAL = "#7B7A86";
const UNFAVORABLE = "#E5626F";

// Trend data, as percentages, one point per survey
const SERIES = [
  {
    key: "Favorable",
    color: FAVORABLE,
    values: [52, 47, 50, 55, 58, 50, 57, 63, 60, 65, 72],
  },
  {
    key: "Neutral",
    color: NEUTRAL,
    values: [23, 23, 19, 20, 15, 20, 20, 11, 16, 10, 12],
  },
  {
    key: "Unfavorable",
    color: UNFAVORABLE,
    values: [25, 30, 31, 25, 27, 30, 23, 26, 24, 25, 16],
  },
] as const;

type Series = readonly { key: string; color: string; values: readonly number[] }[];

// Series for a report: favorable and neutral are given, unfavorable is what is left
export function buildSeries(favorable: number[], neutral: number[]): Series {
  return [
    { key: "Favorable", color: FAVORABLE, values: favorable },
    { key: "Neutral", color: NEUTRAL, values: neutral },
    { key: "Unfavorable", color: UNFAVORABLE, values: favorable.map((f, i) => 100 - f - neutral[i]) },
  ];
}

const CHART = {
  top: 12,
  bottom: 220,
  lineLeft: 38,
  lineRight: 445,
  plotLeft: 56,
  plotRight: 428,
};
const xAt = (i: number) =>
  CHART.plotLeft +
  ((CHART.plotRight - CHART.plotLeft) * i) / (SERIES[0].values.length - 1);
const yAt = (v: number) =>
  CHART.bottom - ((CHART.bottom - CHART.top) * v) / 100;

const X_LABELS: { index: number; text: string }[] = [
  { index: 0, text: "May 2017" },
  { index: 5, text: "Aug 2018" },
  { index: 9, text: "Oct 2019" },
];

// Shared with the Insights Explorer page's drawer. `fluid` stretches it to the width of its column.
export function TrendChart({ fluid = false, series = SERIES }: { fluid?: boolean; series?: Series }) {
  const [hover, setHover] = useState<number | null>(null);
  const count = series[0].values.length;

  return (
    <div className="relative">
      <svg
        viewBox="0 0 445 262"
        width={fluid ? "100%" : 445}
        height={fluid ? undefined : 262}
        className="block h-auto overflow-visible"
        role="img"
        aria-label="Trend of favorable, neutral and unfavorable scores"
      >
        {[0, 25, 50, 75, 100].map((tick) => (
          <g key={tick}>
            <line
              x1={CHART.lineLeft}
              x2={CHART.lineRight}
              y1={yAt(tick)}
              y2={yAt(tick)}
              stroke={tick === 0 ? "#D4D4D8" : "#ECECEF"}
              strokeWidth={1.5}
            />
            <text
              x={0}
              y={yAt(tick) + 5}
              textAnchor="start"
              fontSize={14}
              fill={MUTED}
            >
              {tick}%
            </text>
          </g>
        ))}

        {hover !== null && (
          <line
            x1={xAt(hover)}
            x2={xAt(hover)}
            y1={CHART.top}
            y2={CHART.bottom}
            stroke="#D4D4D8"
            strokeWidth={1.5}
            strokeDasharray="3 3"
          />
        )}

        {series.map((s) => (
          <g key={s.key}>
            <polyline
              fill="none"
              stroke={s.color}
              strokeWidth={2.5}
              strokeLinejoin="round"
              points={s.values.map((v, i) => `${xAt(i)},${yAt(v)}`).join(" ")}
            />
            {s.values.map((v, i) => (
              <circle
                key={i}
                cx={xAt(i)}
                cy={yAt(v)}
                r={hover === i ? 6.5 : 5}
                fill="#fff"
                stroke={s.color}
                strokeWidth={3}
                style={{ transition: "r 120ms" }}
              />
            ))}
          </g>
        ))}

        {X_LABELS.map((l) => (
          <text
            key={l.text}
            x={xAt(l.index)}
            y={CHART.bottom + 28}
            textAnchor="middle"
            fontSize={14}
            fill={MUTED}
          >
            {l.text}
          </text>
        ))}

        {/* One invisible band per survey, so the whole column is hoverable */}
        {Array.from({ length: count }, (_, i) => (
          <rect
            key={i}
            x={xAt(i) - (CHART.plotRight - CHART.plotLeft) / (count - 1) / 2}
            y={0}
            width={(CHART.plotRight - CHART.plotLeft) / (count - 1)}
            height={CHART.bottom + 8}
            fill="transparent"
            onPointerEnter={() => setHover(i)}
            onPointerLeave={() => setHover(null)}
          />
        ))}
      </svg>

      {hover !== null && (
        <div
          className="pointer-events-none absolute z-10 rounded-md border bg-white px-2.5 py-1.5 text-[12px] shadow-md"
          style={{
            left: fluid
              ? `${(Math.min(xAt(hover) + 14, 270) / 445) * 100}%`
              : Math.min(xAt(hover) + 14, 270),
            top: 0,
            borderColor: RULE,
            color: INK,
          }}
        >
          {series.map((s) => (
            <div
              key={s.key}
              className="flex items-center gap-1.5 whitespace-nowrap"
            >
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ background: s.color }}
              />
              {s.key} <b>{s.values[hover]}%</b>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function Legend({ small = false }: { small?: boolean }) {
  return (
    <div
      className={`flex items-center justify-center ${small ? "gap-4 text-[12px]" : "gap-5 text-[14px]"}`}
      style={{ color: MUTED }}
    >
      {SERIES.map((s) => (
        <span key={s.key} className="flex items-center gap-1.5">
          <span
            className="inline-block h-[11px] w-[11px] rounded-full border-[2.5px] bg-white"
            style={{ borderColor: s.color }}
          />
          {s.key}
        </span>
      ))}
    </div>
  );
}

function DrawerLink({ title, children }: { title: string; children: string }) {
  return (
    <div className="group flex cursor-default items-start justify-between gap-6 transition-colors">
      <div>
        <div className="text-[18px] font-semibold leading-[24px]">{title}</div>
        <p className="mt-1.5 text-[15px] leading-[22px]">{children}</p>
      </div>
      <ArrowRight
        size={20}
        strokeWidth={2}
        className="mt-3 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
      />
    </div>
  );
}

// In `preview` (the home list) only the top of the drawer shows, flush with the bottom edge of its row, with no links.
export default function EngagementDrawerPanel({
  preview = false,
}: {
  preview?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(MAX_DISPLAY_WIDTH / WIDTH);
  const [height, setHeight] = useState<number>();
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const inner = innerRef.current;
    if (!el || !inner) return;
    const update = () => {
      const next = Math.min(el.clientWidth, MAX_DISPLAY_WIDTH) / WIDTH;
      setScale(next);
      setHeight(inner.offsetHeight * next);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    observer.observe(inner);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`flex w-full justify-center ${preview ? "" : "py-6"}`}
    >
      <div
        className={`overflow-hidden bg-white ${preview ? "box-content rounded-t-xl border border-b-0 border-[var(--color-gray-400)]" : "rounded-lg shadow-[0_8px_30px_rgba(47,36,56,0.12)] ring-1 ring-black/5"}`}
        style={{ width: WIDTH * scale, height }}
      >
        <div
          ref={innerRef}
          className="text-left"
          style={{
            width: WIDTH,
            color: INK,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between border-b px-[21px] py-[28px]"
            style={{ borderColor: RULE }}
          >
            <h3 className="text-[24px] font-semibold leading-[28px] tracking-tight">
              Engagement
            </h3>
            <div className="flex items-center gap-6">
              <CloudDownload size={24} strokeWidth={2} />
              <X size={24} strokeWidth={2} />
            </div>
          </div>

          {/* Participation */}
          <div
            className="border-b px-[21px] pb-[22px] pt-[22px]"
            style={{ borderColor: RULE }}
          >
            <h4 className="text-[18px] font-semibold leading-[24px]">
              Participation rate and favorable score
            </h4>
            <p className="mt-[14px] text-[16px] leading-[22px]">
              Participation rate: 100% (11 of 11)
            </p>
            <div className="mt-[14px] flex h-[24px] w-full text-[16px] font-bold">
              <span
                className="flex items-center justify-end rounded-l-[2px] pr-2"
                style={{ width: "91%", background: GREEN }}
              >
                95
              </span>
              <span className="w-[2%] bg-white" />
              <span
                className="flex flex-1 items-center justify-end rounded-r-[2px] pr-1.5"
                style={{ background: RED }}
              >
                3
              </span>
            </div>
            <div className="mt-[14px] flex items-center gap-1 text-[15px]">
              <ArrowUp
                size={16}
                strokeWidth={2.4}
                style={{ color: POSITIVE }}
              />
              <span className="font-semibold" style={{ color: POSITIVE }}>
                25%
              </span>
              Retail July 2025
            </div>
          </div>

          {/* Trend */}
          <div className="px-[21px] pt-[30px]">
            <h4 className="text-[18px] font-semibold leading-[24px]">Trend</h4>
            <div className="mt-[22px]">
              <TrendChart />
            </div>
            <div className={`mt-[18px] ${preview ? "pb-[24px]" : ""}`}>
              <Legend />
            </div>
          </div>

          {/* Links */}
          {!preview && (
            <div className="space-y-[30px] px-[21px] pb-[34px] pt-[48px]">
              <DrawerLink title="Questions">
                Impact, favorable score and comparison for the Engagement
                questions
              </DrawerLink>
              <DrawerLink title="Recommended focus areas">
                Focus areas are recommended to prioritize actions for
                improvement. They are based on the questions impact on the
                outcome measure, favorable score and comparison to benchmarks
              </DrawerLink>
              <DrawerLink title="Spread of scores by demographic">
                Demographics with the largest spread of favorable scores
              </DrawerLink>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

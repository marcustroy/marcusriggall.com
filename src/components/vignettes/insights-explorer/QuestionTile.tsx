'use client';

import { useState } from 'react';
import { Icon, Text } from '@kaizen/components';
import type { Split } from './reports';

// The question tile: a question (or key factor), its favorable / neutral / unfavorable bar, and how it compares
// to the company overall. It is used under "What you're doing well" and "Your top opportunities" on the report
// page, and for the questions in the drawer's "Recommended focus areas", where it also shows the impact rating.
//
// States follow the design: default, hover (the bar shows all three scores), selected (blue-100), selected
// hover (blue-200) and keyboard focus (a 2px blue border). There is no pressed state.

export const INK = 'var(--color-purple-800)';
export const BORDER = 'var(--color-gray-400)';
export const FAVORABLE = 'var(--color-green-300)';
export const NEUTRAL = 'var(--color-gray-300)';
export const UNFAVORABLE = 'var(--color-red-300)';
export const POSITIVE = 'var(--color-green-500)';
export const NEGATIVE = 'var(--color-red-500)';
export const RADIUS = 'var(--border-solid-border-radius)';
const EASE = 'cubic-bezier(0.25, 0.1, 0.25, 1)';

// Favorable / neutral / unfavorable bar. Segment widths ease, so a bar can grow from its loading state.
export function Bar({ split, labels = 'favorable', height = 20 }: { split: Split; labels?: 'favorable' | 'all'; height?: number }) {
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
export function Delta({ value, label = 'Company overall' }: { value: number; label?: string }) {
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

export type Impact = 'High' | 'Medium';

// Impact rating: a pill that fills further for a higher impact, with its label under it
function ImpactRating({ impact }: { impact: Impact }) {
  return (
    <div className="flex shrink-0 flex-col items-center gap-1 text-[10px] leading-none">
      <span className="relative block h-[11px] w-[20px] rounded-full" style={{ background: 'var(--color-gray-300)' }}>
        <span className="absolute inset-y-0 left-0 rounded-full" style={{ width: impact === 'High' ? '70%' : '50%', background: 'var(--color-gray-500)' }} />
      </span>
      {impact}
    </div>
  );
}

export interface QuestionTileProps {
  title: string;
  /** A line under the title, such as the factor the question belongs to */
  meta?: string;
  split: Split;
  /** Difference from the company overall, in percentage points. Leave out for "No comparison". */
  delta?: number;
  /** Show the impact rating at the top right (the drawer's focus areas) */
  impact?: Impact;
  /** Draw the tile's border and padding. Turn off for a tile that sits flat on a panel. Default true. */
  bordered?: boolean;
  selected?: boolean;
  /** Without this the tile is a read-only display: no hover, no selection */
  onSelect?: () => void;
  className?: string;
}

export function QuestionTile({ title, meta, split, delta, impact, bordered = true, selected = false, onSelect, className = '' }: QuestionTileProps) {
  const [hovered, setHovered] = useState(false);
  const interactive = !!onSelect;
  const active = interactive && hovered;

  const style = {
    color: INK,
    borderRadius: RADIUS,
    border: bordered ? `1px solid ${selected ? 'var(--color-blue-400)' : active ? 'var(--color-gray-500)' : BORDER}` : 'none',
    background: selected && active ? 'var(--color-blue-200)' : selected ? 'var(--color-blue-100)' : active ? 'var(--color-gray-200)' : '#fff',
    boxShadow: selected ? 'inset 0 0 0 1px var(--color-blue-400)' : undefined,
  };

  const content = (
    <>
      <div className="flex items-start justify-between gap-2">
        <Text variant="small" tag="div">
          <span className="font-semibold">{title}</span>
        </Text>
        {impact && <ImpactRating impact={impact} />}
      </div>
      <div className="mb-auto mt-1">{meta && <Text variant="extra-small">{meta}</Text>}</div>
      <div className="mt-3 w-full">
        <Bar split={split} labels={active ? 'all' : 'favorable'} height={17} />
      </div>
      <div className="mt-1.5">
        {delta === undefined ? (
          <Text variant="extra-small">No comparison</Text>
        ) : (
          <Delta value={delta} />
        )}
      </div>
    </>
  );

  const base = `flex flex-col ${bordered ? 'p-[11px]' : 'p-0'} text-left transition-colors duration-150 ${className}`;

  if (!interactive) {
    return (
      <div className={base} style={style}>
        {content}
      </div>
    );
  }
  return (
    <button
      type="button"
      onClick={onSelect}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      aria-pressed={selected}
      className={`${base} cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-[var(--color-blue-400)]`}
      style={style}
    >
      {content}
    </button>
  );
}

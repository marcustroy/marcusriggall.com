'use client';

import { useState } from 'react';
import { Heading, Icon, Text } from '@kaizen/components';
import '@/styles/kaizen.css';
import PcqPanel from './PcqPanel';

const INK = 'var(--color-purple-800)';

// The product's left navigation: the logo, the main areas, and help and the signed-in user at the bottom.
const NAV_ITEMS = [
  { icon: 'home', label: 'Home' },
  { icon: 'group', label: 'People' },
  { icon: 'forum', label: '1-on-1s' },
  { icon: 'assignment', label: 'Surveys' },
  { icon: 'speed', label: 'Performance' },
  { icon: 'track_changes', label: 'Goals & actions' },
  { icon: 'rate_review', label: 'Feedback' },
  { icon: 'workspace_premium', label: 'Development' },
  { icon: 'auto_awesome', label: 'Coach' },
];
// The PCQ is a survey report.
const ACTIVE_ITEM = 'Surveys';

// The same 16px icons as the Demographic select.
const smallIcon = { fontSize: 16, width: 16, height: 16 } as const;

// The product's logo with the account name and its switcher.
function AccountSwitcher() {
  return (
    <div className="mb-4 flex items-center gap-2 px-1.5" style={{ color: INK }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logos/culture-amp-app.png" alt="" width={32} height={32} className="h-8 w-8 shrink-0 rounded-lg" />
      <span className="min-w-0 flex-1 truncate text-[12px] font-semibold leading-4">Culture Amp</span>
      <span className="flex shrink-0">
        <Icon name="unfold_more" isPresentational style={smallIcon} />
      </span>
    </div>
  );
}

function NavRail() {
  return (
    <nav aria-hidden="true" className="hidden w-[176px] shrink-0 flex-col justify-between border-r border-[var(--color-gray-300)] px-3 pb-4 pt-5 lg:flex">
      <div>
        <AccountSwitcher />
        <div className="flex flex-col gap-0.5">
          {NAV_ITEMS.map(({ icon, label }) => {
            const active = label === ACTIVE_ITEM;
            return (
              <div
                key={label}
                className={`flex h-8 items-center gap-2 rounded-[8px] px-3 ${active ? 'bg-[var(--color-purple-100)]' : ''}`}
                style={{ color: INK }}
              >
                <Icon name={icon} isPresentational style={smallIcon} />
                <span className="text-[12px] font-medium leading-4">{label}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{ color: INK }}>
        <div className="flex h-8 items-center gap-2 px-3">
          <Icon name="help" isPresentational style={smallIcon} />
          <span className="text-[12px] font-medium leading-4">Help</span>
        </div>
        <div className="mx-0 my-3 border-t border-[var(--color-gray-300)]" />
        <div className="flex items-start gap-2 px-2">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--color-gray-300)] bg-[var(--color-orange-100)] text-[12px] font-semibold">
            AR
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[12px] font-semibold leading-4">Alex Rivera</p>
            <p className="text-[12px] leading-4">Example Co</p>
          </div>
          <span className="flex pt-1.5">
            <Icon name="unfold_more" isPresentational style={smallIcon} />
          </span>
        </div>
      </div>
    </nav>
  );
}

// A read-only stand-in for a Kaizen Select field.
function SelectField({ label, value, width }: { label: string; value: string; width?: number }) {
  return (
    <div style={{ width, color: INK }}>
      <Text variant="extra-small" tag="div">
        <span className="font-semibold">{label}</span>
      </Text>
      <div
        className="mt-1.5 flex h-8 items-center justify-between gap-3 whitespace-nowrap bg-white px-3"
        style={{ border: '1px solid var(--color-gray-500)', borderRadius: 7 }}
      >
        <span className="text-[12px] font-medium leading-4">{value}</span>
        <span className="flex shrink-0">
          <Icon name="expand_more" isPresentational style={smallIcon} />
        </span>
      </div>
    </div>
  );
}

function FiltersButton() {
  return (
    <div
      className="flex h-8 items-center gap-2 whitespace-nowrap bg-white px-3"
      style={{ border: '1px solid var(--color-gray-500)', borderRadius: 7, color: INK }}
    >
      <Icon name="filter_list" isPresentational style={smallIcon} />
      <span className="text-[12px] font-medium leading-4">Filters</span>
    </div>
  );
}

/** The Performance Culture Quadrant inside its page in the product: navigation, report title and report controls. */
export default function PcqReportPage() {
  // The side panel opens beside the whole page, not inside the PCQ card, so the page makes room for it.
  const [sideEl, setSideEl] = useState<HTMLDivElement | null>(null);
  const [sideWidth, setSideWidth] = useState(0);

  return (
    <div className="kaizen-scope relative flex w-full overflow-hidden rounded-xl border border-[var(--color-gray-300)] bg-[var(--color-white)]" style={{ color: INK }}>
      <NavRail />
      <div className="min-w-0 flex-1 px-4 pb-6 pt-6 sm:px-6">
        <Heading tag="h2" variant="heading-2">
          Summary
        </Heading>

        <div className="mt-6 flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
          <div className="flex items-end gap-3">
            <SelectField label="Report" value="Administrator report" width={180} />
            <FiltersButton />
          </div>
          <SelectField label="Compared to" value="Company overall (This survey)" width={240} />
        </div>

        <p className="mt-4 flex flex-wrap gap-x-4 text-[12px] leading-4">
          <span>
            <span className="font-semibold">Participation:</span> 90%
          </span>
          <span>
            <span className="font-semibold">Responses:</span> 296 of 329
          </span>
        </p>
        <div className="mb-6 mt-4 border-t border-[var(--color-gray-300)]" />

        <PcqPanel sideBySide flush sidePortal={sideEl} onSideChange={setSideWidth} />
      </div>
      <div
        className="shrink-0 overflow-hidden transition-[width] duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)] motion-reduce:transition-none max-lg:pointer-events-none max-lg:absolute max-lg:inset-y-0 max-lg:right-0 max-lg:z-30 max-lg:!w-full"
        style={{ width: sideWidth }}
      >
        <div ref={setSideEl} className="h-full w-max max-lg:ml-auto max-sm:w-full" />
      </div>
    </div>
  );
}

'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { fadeInUp } from '@/lib/animations';
import { Stage, STAGE_PADDING } from './Stage';
import { WorkPanel, ScaledPreview } from './work/Preview';
import { projects } from './work/projects';
import { useProjectTransition } from './work/ProjectTransition';
import { useWorkLayout } from './work/WorkLayout';
import WorkGrid from './work/WorkGrid';
import WorkBands from './work/WorkBands';
import WorkIndex from './work/WorkIndex';
import WorkBlend from './work/WorkBlend';
import { WorkStack, WorkZigzag, WorkCards, WorkFeature, WorkScroll } from './work/WorkOptions';

interface WorkItem {
  id: string;
  title: string;
  description: string;
  href?: string;
}

const isExternal = (href: string) => /^https?:\/\//.test(href);

// Only off-site links open a new tab; /notebook and /states stay in place.
const linkTargetProps = (href: string) =>
  isExternal(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {};

// The Tools group is hidden while this list is empty. Add items here (and a panel in WorkPanel) to bring it back.
const toolItems: WorkItem[] = [];

const projectItems: WorkItem[] = projects;

const workItemOrder = [...toolItems, ...projectItems].map((item) => item.id);

const panelTransition = {
  type: 'spring' as const,
  stiffness: 260,
  damping: 30,
  mass: 0.8,
};

const panelVariants = {
  enter: (direction: number) => ({
    opacity: 0,
    y: direction * 14,
  }),
  center: {
    opacity: 1,
    y: 0,
  },
  exit: (direction: number) => ({
    opacity: 0,
    y: direction * -14,
  }),
};

function PanelRenderer({ activeId, activeIndex }: { activeId: string; activeIndex: number }) {
  const previousIndexRef = useRef(activeIndex);

  const direction =
    activeIndex === previousIndexRef.current
      ? 0
      : activeIndex > previousIndexRef.current
        ? 1
        : -1;

  useEffect(() => {
    previousIndexRef.current = activeIndex;
  }, [activeIndex]);

  return (
    <div className="relative w-full overflow-visible">
      <AnimatePresence mode="popLayout" initial={false} custom={direction}>
        <motion.div
          key={activeId}
          custom={direction}
          variants={panelVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            ...panelTransition,
            opacity: { duration: 0.14, ease: 'easeOut' },
          }}
          className="w-full transform-gpu"
        >
          <WorkPanel id={activeId} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function GroupLabel({ children }: { children: string }) {
  return (
    <div className="type-label">
      {children}
    </div>
  );
}

// Mobile stand-in for the desktop hover: the item crossing the middle of the
// screen becomes active and its preview comes into focus.

function MobileItem({
  item,
  isActive,
  onActivate,
}: {
  item: WorkItem;
  isActive: boolean;
  onActivate: (id: string) => void;
}) {
  const { go } = useProjectTransition();
  const project = projects.find((p) => p.id === item.id);
  const itemRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const isCentered = useInView(itemRef, { margin: '-45% 0px -45% 0px' });
  // Mount each panel shortly before it scrolls into view, then keep it.
  const isNear = useInView(previewRef, { margin: '400px 0px', once: true });

  useEffect(() => {
    if (isCentered) onActivate(item.id);
  }, [isCentered, item.id, onActivate]);

  const text = (
    <div className="flex flex-col gap-1">
      <div className="flex items-baseline gap-2">
        <h3 className="type-h3">{item.title}</h3>
        {item.href && isExternal(item.href) && (
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" className="text-secondary" aria-hidden="true">
            <path d="M5 3l8 0 0 8M13 3L3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
      <p className="type-small">{item.description}</p>
    </div>
  );

  return (
    <div ref={itemRef} className="flex flex-col gap-4">
      {item.href ? (
        <Link href={item.href} {...linkTargetProps(item.href)} onClick={project ? (event) => go(event, project) : undefined}>
          {text}
        </Link>
      ) : (
        text
      )}
      <motion.div
        ref={previewRef}
        className="rounded-lg"
        animate={{ opacity: isActive ? 1 : 0.4, scale: isActive ? 1 : 0.97 }}
        transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
      >
        {isNear ? (
          <Stage id={item.id} className="p-4">
            <ScaledPreview>
              <WorkPanel id={item.id} />
            </ScaledPreview>
          </Stage>
        ) : (
          <div className="aspect-[4/3] rounded-lg bg-muted" />
        )}
      </motion.div>
    </div>
  );
}

function MobileGroup({
  label,
  items,
  activeId,
  onActivate,
}: {
  label: string;
  items: WorkItem[];
  activeId: string | null;
  onActivate: (id: string) => void;
}) {
  return (
    <div className="flex flex-col gap-4">
      <GroupLabel>{label}</GroupLabel>
      <div className="flex flex-col gap-12">
        {items.map((item) => (
          <MobileItem
            key={item.id}
            item={item}
            isActive={activeId === item.id}
            onActivate={onActivate}
          />
        ))}
      </div>
    </div>
  );
}

function DesktopGroup({
  label,
  items,
  activeId,
  onActivate,
}: {
  label: string;
  items: WorkItem[];
  activeId: string | null;
  onActivate: (id: string) => void;
}) {
  const { go } = useProjectTransition();
  return (
    <div className="flex flex-col">
      <div className="px-3 pb-2">
        <GroupLabel>{label}</GroupLabel>
      </div>
      {items.map((item) => {
        const isActive = activeId === item.id;
        const className = 'group text-left py-3 px-3 rounded-lg cursor-pointer transition-colors duration-200 relative block';
        const inner = (
          <>
            {/* One highlight that slides between items. It never fades, so it can't disappear mid-move. */}
            {isActive && (
              <motion.div
                layoutId="work-active-highlight"
                className="absolute inset-0 rounded-lg bg-hover"
                transition={panelTransition}
                aria-hidden="true"
              />
            )}
            <div className="relative z-10 flex items-baseline gap-2">
              <h3 className="type-h3 !m-0">{item.title}</h3>
              {item.href && isExternal(item.href) && (
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 16 16"
                  fill="none"
                  className={`text-secondary transition-all duration-200 ${
                    isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-1 group-hover:opacity-60 group-hover:translate-x-0'
                  }`}
                  aria-hidden="true"
                >
                  <path d="M5 3l8 0 0 8M13 3L3 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </div>
            <p className="relative z-10 type-small mt-1">{item.description}</p>
          </>
        );
        return item.href ? (
          <Link
            key={item.id}
            href={item.href}
            {...linkTargetProps(item.href)}
            className={className}
            onMouseEnter={() => onActivate(item.id)}
            onFocus={() => onActivate(item.id)}
            onClick={(event) => {
              const project = projects.find((p) => p.id === item.id);
              if (project) go(event, project);
            }}
          >
            {inner}
          </Link>
        ) : (
          <button
            key={item.id}
            type="button"
            className={className}
            onMouseEnter={() => onActivate(item.id)}
            onFocus={() => onActivate(item.id)}
            onClick={() => onActivate(item.id)}
          >
            {inner}
          </button>
        );
      })}
    </div>
  );
}

// Every preview frame is the same height, so the page is the same height whichever project is active and the footer
// never moves. 772px is enough for the tallest preview (the Performance Culture Quadrant and Insights Explorer).
const FRAME_HEIGHT = 772;

export default function WorkSection() {
  const [activeId, setActiveId] = useState<string | null>((toolItems[0] ?? projectItems[0])?.id ?? null);
  const activeIndex = activeId ? workItemOrder.indexOf(activeId) : 0;
  const [mobileActiveId, setMobileActiveId] = useState<string | null>((toolItems[0] ?? projectItems[0])?.id ?? null);
  const [layout] = useWorkLayout();
  return (
    <section id="work" className="w-full overflow-x-clip pb-4 lg:pb-4 px-6 lg:px-10 2xl:px-16 scroll-mt-20">
      {/* The Work heading and the layout switcher (see WorkLayout.tsx) are switched off for now. */}
      {/* <TransitionSwitcher /> is switched off: Expand is the transition. See ProjectTransition.tsx */}
      <motion.div className="max-w-[1200px] mx-auto pt-8" {...fadeInUp}>
        {layout === 'grid' && <WorkGrid />}
        {layout === 'bands' && <WorkBands />}
        {layout === 'index' && <WorkIndex />}
        {layout === 'blend' && <WorkBlend />}
        {layout === 'stack' && <WorkStack />}
        {layout === 'zigzag' && <WorkZigzag />}
        {layout === 'cards' && <WorkCards />}
        {layout === 'feature' && <WorkFeature />}
        {layout === 'scroll' && <WorkScroll />}

        {/* List: mobile is a stacked list */}
        {layout === 'list' && (
        <>
        <div className="lg:hidden flex flex-col gap-16">
          {toolItems.length > 0 && (
            <MobileGroup label="Tools" items={toolItems} activeId={mobileActiveId} onActivate={setMobileActiveId} />
          )}
          <MobileGroup label="Culture Amp" items={projectItems} activeId={mobileActiveId} onActivate={setMobileActiveId} />
        </div>

        {/* Desktop: text left, panel right */}
        <div
          className="hidden lg:grid lg:grid-cols-[340px_minmax(0,1fr)] xl:grid-cols-[360px_minmax(0,1fr)] gap-12 items-start"
          style={{ height: FRAME_HEIGHT }}
        >
          {/* Left: text list */}
          <div className="flex flex-col gap-10 -mx-3">
            {toolItems.length > 0 && (
              <DesktopGroup
                label="Tools"
                items={toolItems}
                activeId={activeId}
                onActivate={setActiveId}
              />
            )}
            <DesktopGroup
              label="Culture Amp"
              items={projectItems}
              activeId={activeId}
              onActivate={setActiveId}
            />
          </div>

          {/* Right: interactive panel */}
          <div className="sticky top-24" style={{ height: FRAME_HEIGHT }}>
            {activeId && (
              <Stage id={activeId} className={STAGE_PADDING} fill>
                <PanelRenderer activeId={activeId} activeIndex={activeIndex} />
              </Stage>
            )}
          </div>
        </div>
        </>
        )}
      </motion.div>
    </section>
  );
}

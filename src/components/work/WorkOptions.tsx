'use client';

import Link from 'next/link';
import { projects, type Project } from './projects';
import { ProjectPreview } from './Preview';
import { useProjectTransition } from './ProjectTransition';

// Home page layout options where every project's description and UI are visible by default (nothing
// opens on hover). Some keep each project's colour across the whole card, others only as an accent.
// View one with ?work=stack, zigzag, cards, feature or scroll.

const num = (i: number) => String(i + 1).padStart(2, '0');
const titleColor = (p: Project) => p.titleColor ?? p.accent;

// The top of a project's UI, in the same bordered frame as the other layouts (the Insights Explorer drawer has no frame of its own)
function Shot({ project, flush = true }: { project: Project; flush?: boolean }) {
  const frame =
    project.id === 'insights-explorer'
      ? 'overflow-hidden theme-light'
      : `aspect-[660/395] overflow-hidden theme-light border border-[var(--color-gray-400)] bg-white ${
          flush ? 'rounded-t-xl border-b-0' : 'rounded-xl'
        }`;
  return (
    <div className={frame}>
      <ProjectPreview id={project.id} />
    </div>
  );
}

function Heading({ project, index, size = 'lg' }: { project: Project; index: number; size?: 'lg' | 'md' }) {
  return (
    <>
      <div className="flex items-baseline gap-4">
        <span className="type-small w-7 shrink-0 text-secondary">{num(index)}</span>
        <span className="type-small text-secondary">{project.period}</span>
      </div>
      <h3
        className={`mt-3 font-medium leading-[1.04] tracking-tight ${
          size === 'lg' ? 'text-[clamp(30px,4vw,56px)]' : 'text-[clamp(24px,2.6vw,36px)]'
        }`}
        style={{ color: titleColor(project) }}
      >
        {project.title}
      </h3>
      <p className="type-small mt-4 max-w-[420px]">{project.description}</p>
    </>
  );
}

// 1. Stack: full-width colour bands, one after another. Text left, UI rising from the bottom edge on the right.
export function WorkStack() {
  const { go } = useProjectTransition();
  return (
    <div className="flex flex-col">
      {projects.map((project, i) => (
        <div key={project.id} className="relative -mx-3 md:-mx-8">
          <span aria-hidden="true" className="absolute inset-y-0 left-1/2 w-screen -translate-x-1/2" style={{ backgroundColor: project.tint }} />
          <Link
            href={project.href}
            onClick={(e) => go(e, project)}
            className="relative z-10 grid gap-8 px-3 pt-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] md:gap-12 md:px-8 md:pt-14"
          >
            <div className="pb-8 md:pb-14">
              <Heading project={project} index={i} />
            </div>
            <div className="self-end">
              <Shot project={project} />
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
}

// 2. Zigzag: rounded colour cards with the UI alternating sides.
export function WorkZigzag() {
  const { go } = useProjectTransition();
  return (
    <div className="flex flex-col gap-6">
      {projects.map((project, i) => (
        <Link
          key={project.id}
          href={project.href}
          onClick={(e) => go(e, project)}
          className="grid gap-8 overflow-hidden rounded-3xl px-6 pt-8 md:grid-cols-2 md:gap-12 md:px-10 md:pt-12"
          style={{ backgroundColor: project.tint }}
        >
          <div className={`pb-8 md:pb-12 ${i % 2 ? 'md:order-2' : ''}`}>
            <Heading project={project} index={i} size="md" />
          </div>
          <div className={`self-end ${i % 2 ? 'md:order-1' : ''}`}>
            <Shot project={project} />
          </div>
        </Link>
      ))}
    </div>
  );
}

// 3. Cards: a plain two-column grid. Colour is only in the title and a thin accent bar, the page stays white.
export function WorkCards() {
  const { go } = useProjectTransition();
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {projects.map((project, i) => (
        <Link
          key={project.id}
          href={project.href}
          onClick={(e) => go(e, project)}
          className="group flex flex-col overflow-hidden rounded-3xl border border-[var(--color-gray-400)] bg-background-elevated transition-colors duration-200 hover:border-[var(--color-gray-500,#8a8a93)]"
        >
          <span aria-hidden="true" className="h-1.5 w-full" style={{ backgroundColor: project.accent }} />
          <div className="px-7 pt-7">
            <Heading project={project} index={i} size="md" />
          </div>
          <div className="mt-8 px-7 pb-0">
            <Shot project={project} />
          </div>
        </Link>
      ))}
    </div>
  );
}

// 4. Feature: the page stays white. Each project's colour sits only behind its UI, with the text beside it.
export function WorkFeature() {
  const { go } = useProjectTransition();
  return (
    <div className="flex flex-col gap-16 md:gap-24">
      {projects.map((project, i) => (
        <Link
          key={project.id}
          href={project.href}
          onClick={(e) => go(e, project)}
          className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-14"
        >
          <div className={i % 2 ? 'md:order-2' : ''}>
            <Heading project={project} index={i} size="md" />
          </div>
          <div
            className={`rounded-3xl px-6 pt-6 md:px-10 md:pt-10 ${i % 2 ? 'md:order-1' : ''}`}
            style={{ backgroundColor: project.tint }}
          >
            <Shot project={project} />
          </div>
        </Link>
      ))}
    </div>
  );
}

// 5. Scroll: a row of colour cards you swipe or scroll sideways, the next one peeking in.
export function WorkScroll() {
  const { go } = useProjectTransition();
  return (
    <div className="-mx-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 lg:-mx-10 lg:px-10 2xl:-mx-16 2xl:px-16 [scrollbar-width:none]">
      {projects.map((project, i) => (
        <Link
          key={project.id}
          href={project.href}
          onClick={(e) => go(e, project)}
          className="flex w-[min(86vw,560px)] shrink-0 snap-start flex-col overflow-hidden rounded-3xl px-7 pt-8"
          style={{ backgroundColor: project.tint }}
        >
          <Heading project={project} index={i} size="md" />
          <div className="mt-auto pt-8">
            <Shot project={project} />
          </div>
        </Link>
      ))}
    </div>
  );
}

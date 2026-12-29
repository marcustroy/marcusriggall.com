"use client";

import { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import SiteHeaderBar from "@/components/SiteHeaderBar";
import LinkedText from "@/components/vignettes/shared/LinkedText";
import type { CaseStudyTemplateContent } from "./types";

// Text that can carry [label](url) links.
const T = ({ text }: { text: string }) => <LinkedText text={text} />;

const LABEL = "type-small font-medium text-secondary uppercase tracking-wide";

// A heading with a rule above it, the repeating start of each deep dive section.
function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-24 border-t border-border-strong pt-8"
    >
      <h2 className="type-h3 text-primary">{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-1.5 pl-5 marker:text-secondary">
      {items.map((item, i) => (
        <li key={i}>
          <T text={item} />
        </li>
      ))}
    </ul>
  );
}

// Styled like the light / dark switch: a grey pill with a white knob that slides under the active option.
function ModeToggle({
  deep,
  onChange,
}: {
  deep: boolean;
  onChange: (deep: boolean) => void;
}) {
  const option = (label: string, active: boolean, value: boolean) => (
    <button
      type="button"
      aria-pressed={active}
      onClick={() => onChange(value)}
      className={`type-small relative z-10 cursor-pointer whitespace-nowrap rounded-full px-4 font-medium transition-colors duration-300 ${
        active ? "text-primary" : "text-secondary"
      }`}
    >
      {label}
    </button>
  );
  return (
    <div
      role="group"
      aria-label="Reading mode"
      className="relative inline-grid h-8 grid-cols-2 rounded-full bg-hover p-0.5"
    >
      <span
        aria-hidden="true"
        className={`absolute bottom-0.5 left-0.5 top-0.5 w-[calc(50%-2px)] rounded-full bg-background shadow-[0_1px_3px_rgba(0,0,0,0.2)] transition-transform duration-500 ease-[cubic-bezier(0.34,1.3,0.64,1)] motion-reduce:transition-none ${
          deep ? "translate-x-full" : "translate-x-0"
        }`}
      />
      {option("Summary", !deep, false)}
      {option("Deep dive", deep, true)}
    </div>
  );
}

/** The write-up on its own (overview, summary and deep dive), for embedding in an existing page. */
export function CaseStudyTemplateBody({
  content,
}: {
  content: CaseStudyTemplateContent;
}) {
  const [deep, setDeep] = useState(false);
  const { overview, shortVersion } = content;

  return (
    <div className="px-6 pb-16 pt-10 lg:px-10 lg:pb-24 2xl:px-16">
      <div className="mx-auto max-w-[760px] space-y-12">
        {/* Role, ownership, partners, timing */}
        <div>
          <dl className="divide-y divide-border-strong border-y border-border-strong">
            {[
              ["Role", overview.role],
              ["Owned", overview.owned],
              ["Partners", overview.partners.join(", ")],
              ["When", overview.when],
            ].map(([term, detail]) => (
              <div
                key={term}
                className="grid grid-cols-[110px_1fr] gap-4 py-3 sm:grid-cols-[160px_1fr]"
              >
                <dt className={LABEL}>{term}</dt>
                <dd className="type-body text-primary">
                  <T text={detail} />
                </dd>
              </div>
            ))}
          </dl>
          {content.confidentialityNote && (
            <p className="type-small mt-4 rounded-lg border border-border-strong px-4 py-3 text-secondary">
              <strong className="font-medium text-primary">
                Confidential.
              </strong>{" "}
              {content.confidentialityNote}
            </p>
          )}
        </div>

        {/* The summary, always visible, under the toggle that opens the deep dive */}
        <div>
          <ModeToggle deep={deep} onChange={setDeep} />
          <div className="mt-4 rounded-lg border border-border-strong p-5 sm:p-6">
            <p className={LABEL}>Summary</p>
            <dl className="mt-4 divide-y divide-border-strong">
              <div className="grid gap-1 pb-4 sm:grid-cols-[140px_1fr] sm:gap-4">
                <dt className="type-small font-medium text-primary">
                  The problem
                </dt>
                <dd className="type-body text-primary">
                  <T text={shortVersion.problem} />
                </dd>
              </div>
              <div className="grid gap-1 py-4 sm:grid-cols-[140px_1fr] sm:gap-4">
                <dt className="type-small font-medium text-primary">
                  What I did
                </dt>
                <dd className="type-body text-primary">
                  <Bullets items={shortVersion.didThis} />
                </dd>
              </div>
              <div className="grid gap-1 pt-4 sm:grid-cols-[140px_1fr] sm:gap-4">
                <dt className="type-small font-medium text-primary">
                  What I learnt
                </dt>
                <dd className="type-body text-primary">
                  <T text={shortVersion.learnt} />
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {deep && (
          <div className="type-body space-y-12 text-primary">
            <Section id="context" title={content.context.title}>
              <p className="whitespace-pre-line">
                <T text={content.context.body} />
              </p>
            </Section>

            {content.process && (
              <ol
                className="grid grid-cols-2 gap-4 sm:grid-cols-5"
                aria-label="How the work unfolded"
              >
                {content.process.map((step, i) => (
                  <li
                    key={i}
                    className="border-t-2 border-[var(--primary)] pt-2"
                  >
                    <p className={LABEL}>{step.label}</p>
                    <p className="type-small mt-1 font-medium text-primary">
                      {step.title}
                    </p>
                  </li>
                ))}
              </ol>
            )}

            <Section
              id="research"
              title={content.research.title ?? "Research behind the work"}
            >
              <p className={LABEL}>Methods</p>
              <div className="mt-2">
                <Bullets items={content.research.methods} />
              </div>
              <div className="mt-6 space-y-5">
                {content.research.findings.map((finding, i) => (
                  <div key={i}>
                    <h3 className="type-body font-medium text-primary">
                      {finding.title}
                    </h3>
                    <p className="mt-1 text-secondary">
                      <T text={finding.body} />
                    </p>
                  </div>
                ))}
              </div>
            </Section>

            <Section id="decisions" title="Key decisions">
              <div className="space-y-4">
                {content.decisions.map((decision, i) => (
                  <article
                    key={i}
                    className="rounded-lg border border-border-strong"
                  >
                    <h3 className="type-body border-b border-border-strong px-4 py-3 font-medium text-primary">
                      {i + 1}. {decision.title}
                    </h3>
                    <div className="grid gap-4 p-4 sm:grid-cols-3">
                      {[
                        ["The call", decision.call],
                        ["The tension", decision.tension],
                        ["Why", decision.why],
                      ].map(([label, text]) => (
                        <div key={label}>
                          <p className={LABEL}>{label}</p>
                          <p className="type-small mt-1 text-primary">
                            <T text={text} />
                          </p>
                        </div>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </Section>

            {content.tradeOffs && content.tradeOffs.length > 0 && (
              <Section id="trade-offs" title="Trade-offs">
                <div className="space-y-4">
                  {content.tradeOffs.map((t, i) => (
                    <article
                      key={i}
                      className="rounded-lg border border-border-strong p-4"
                    >
                      <h3 className="type-body font-medium text-primary">
                        {t.title}
                      </h3>
                      <div className="mt-3 grid gap-4 sm:grid-cols-3">
                        {[
                          ["We chose", t.chose],
                          ["We gave up", t.gaveUp],
                          ["Why", t.why],
                        ].map(([label, text]) => (
                          <div key={label}>
                            <p className={LABEL}>{label}</p>
                            <p className="type-small mt-1 text-primary">
                              <T text={text} />
                            </p>
                          </div>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
              </Section>
            )}

            {content.uiComponents && content.uiComponents.length > 0 && (
              <Section id="ui-components" title="UI components">
                <div className="space-y-8">
                  {content.uiComponents.map((c, i) => (
                    <div key={i}>
                      <h3 className="type-body font-medium text-primary">
                        {c.name}
                      </h3>
                      <p className="mt-1 text-secondary">{c.description}</p>
                      {c.visual && (
                        <div className="mt-4 overflow-x-auto rounded-lg border border-border-strong bg-[var(--neutral-100)] p-4">
                          {c.visual}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </Section>
            )}

            <Section id="challenges" title="Challenges">
              <div className="space-y-5">
                {content.challenges.map((challenge, i) => (
                  <div key={i}>
                    <h3 className="type-body font-medium text-primary">
                      {challenge.title}
                    </h3>
                    <p className="mt-1 text-secondary">
                      <T text={challenge.body} />
                    </p>
                  </div>
                ))}
              </div>
            </Section>

            <Section id="outcome" title="Outcome">
              <p className="whitespace-pre-line">
                <T text={content.outcome.summary} />
              </p>
              {content.outcome.metrics &&
                content.outcome.metrics.length > 0 && (
                  <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                    {content.outcome.metrics.map((m, i) => (
                      <div
                        key={i}
                        className="rounded-lg border border-border-strong p-4"
                      >
                        <dt className="type-small order-2 mt-1 text-secondary">
                          {m.label}
                        </dt>
                        <dd className="type-h3 text-primary">{m.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}
            </Section>

            <Section
              id="reflection"
              title="Reflection and what I'd do differently"
            >
              <p className="whitespace-pre-line">
                <T text={content.reflection.body} />
              </p>
              <ul className="mt-6 divide-y divide-border-strong border-y border-border-strong">
                {content.reflection.differently.map((item, i) => (
                  <li key={i} className="py-4">
                    <h3 className="type-body font-medium text-primary">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-secondary">
                      <T text={item.body} />
                    </p>
                  </li>
                ))}
              </ul>
            </Section>

            {content.artefacts && content.artefacts.length > 0 && (
              <Section id="artefacts" title="Artefacts">
                <div className="grid gap-4 sm:grid-cols-2">
                  {content.artefacts.map((a, i) => (
                    <Link
                      key={i}
                      href={a.href}
                      className="rounded-lg border border-border-strong p-4 transition-colors hover:bg-hover"
                    >
                      <p className={LABEL}>{a.type}</p>
                      <p className="type-body mt-1 font-medium text-primary">
                        {a.title}
                      </p>
                      <p className="type-small mt-1 text-secondary">
                        {a.description}
                      </p>
                    </Link>
                  ))}
                </div>
              </Section>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function CaseStudyTemplate({
  content,
  children,
}: {
  content: CaseStudyTemplateContent;
  /** The hero: an interactive UI, prototype or image. */
  children?: React.ReactNode;
}) {
  return (
    <div className="min-h-screen overflow-x-hidden bg-background">
      <Header
        targetId="case-study-header"
        rootMargin="0px"
        homeHref="/"
        bandId="case-study-band"
        bandColor={content.tint}
      />
      <div
        id="case-study-band"
        style={content.tint ? { backgroundColor: content.tint } : undefined}
      >
        <header id="case-study-header" className="px-6 lg:px-10 2xl:px-16">
          <SiteHeaderBar onTint={!!content.tint} />
        </header>
        <section className="px-6 pb-8 pt-8 lg:px-10 lg:pb-10 2xl:px-16">
          <div className="mx-auto max-w-[1200px]">
            <nav aria-label="Breadcrumb" className="mb-8 lg:mb-12">
              <ol className="type-small flex items-center gap-2">
                <li>
                  <Link
                    href="/"
                    className="text-secondary transition-colors hover:text-primary"
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden="true" className="text-secondary">
                  /
                </li>
                <li aria-current="page" className="text-primary">
                  {content.projectName}
                </li>
              </ol>
            </nav>
            <h1 className="type-h2 max-w-[760px] text-primary">
              {content.headline}
            </h1>
            {content.meta && (
              <p className="type-small mt-3 text-secondary">{content.meta}</p>
            )}
            {children && <div className="mt-8">{children}</div>}
          </div>
        </section>
      </div>
      <CaseStudyTemplateBody content={content} />
    </div>
  );
}

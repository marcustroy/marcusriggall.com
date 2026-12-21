'use client';

import { useState } from 'react';
import { Button, Heading, Icon, LoadingHeading, LoadingParagraph, Text, Well } from '@kaizen/components';
import '@/styles/kaizen.css';

// The "AI comment summaries" side panel, used by the Insights Explorer drawer and the PCQ score detail panel.
// A header (Back, Download, Close, then the title and where it came from), the number of comments, the sentiment
// analysis, and a Kaizen Well in the AI moment style holding a summary for each of Positive, Neutral and Negative.

export type Sentiment = 'Positive' | 'Neutral' | 'Negative';

export interface SentimentSummary {
  sentiment: Sentiment;
  count: number;
  percent: number;
  summary: string;
  /** Representative comments. Without any, the "Show N representative comments" button is left out. */
  comments?: string[];
}

export const SAMPLE_COMMENTS: Record<Sentiment, string[]> = {
  Positive: [
    'My team is great and I always feel supported.',
    'I can rely on my manager when something comes up.',
    'There is a real sense of trust here.',
    'People genuinely care about doing good work together.',
    'I feel listened to when I raise ideas.',
  ],
  Neutral: [
    'It is fine most of the time, but it depends on the week.',
    'Some things work well and others could be clearer.',
    'I do not have strong feelings either way.',
    'It varies a lot between teams.',
    'Okay for now, though I would like to see more consistency.',
  ],
  Negative: [
    'I would like to see more action on the feedback we give.',
    'Communication from leadership is not clear enough.',
    'It is hard to know what is happening across the company.',
    'There is little time to focus on growth.',
    'We raise the same issues every survey with no change.',
  ],
};

const INK = 'var(--color-purple-800)';
const ICONS: Record<Sentiment, string> = { Positive: 'sentiment_satisfied', Neutral: 'sentiment_neutral', Negative: 'sentiment_dissatisfied' };
const COLORS: Record<Sentiment, string> = { Positive: 'var(--color-green-500)', Neutral: INK, Negative: 'var(--color-red-500)' };

export interface CommentSummariesPanelProps {
  /** Where the summaries came from, shown under the title */
  subtitle: string;
  total: number;
  /** Share of participants who commented */
  commentedPercent: number;
  sentiments: SentimentSummary[];
  loading?: boolean;
  onBack: () => void;
  onClose: () => void;
}

export default function CommentSummariesPanel({ subtitle, total, commentedPercent, sentiments, loading = false, onBack, onClose }: CommentSummariesPanelProps) {
  const [expanded, setExpanded] = useState<Sentiment | null>(null);

  return (
    <div style={{ color: INK }}>
      <div className="px-4 pb-3 pt-2" style={{ borderBottom: '1px solid var(--color-gray-300)' }}>
        <div className="flex items-center justify-between">
          <div className="-ml-2">
            <Button variant="tertiary" size="small" icon={<Icon name="arrow_back" isPresentational />} onPress={onBack}>
              Back
            </Button>
          </div>
          <div className="-mr-2 flex items-center">
            <Button variant="tertiary" size="small" hasHiddenLabel icon={<Icon name="cloud_download" isPresentational />}>
              Download
            </Button>
            <Button variant="tertiary" size="small" hasHiddenLabel icon={<Icon name="close" isPresentational />} onPress={onClose}>
              Close
            </Button>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Icon name="auto_awesome" isPresentational />
          <Heading variant="heading-4" tag="h4">
            AI comment summaries
          </Heading>
        </div>
        <div className="mt-0.5">
          <Text variant="extra-small">{subtitle}</Text>
        </div>
      </div>

      <div className="px-4 py-4" style={{ borderBottom: '1px solid var(--color-gray-300)' }}>
        <Text variant="small">Summarize employee feedback across survey comments to uncover insights and areas of focus</Text>
      </div>

      <div className="px-4 py-4">
        {loading ? (
          <>
            <LoadingHeading variant="heading-6" isAnimated width={35} />
            <LoadingParagraph isAnimated width={80} />
          </>
        ) : (
          <>
            <div className="mb-4 flex items-center gap-3 whitespace-nowrap text-[11px]">
              <span className="flex items-center gap-1">
                <Icon name="chat_bubble" isPresentational /> {total} comments
              </span>
              <span className="flex items-center gap-1">
                <Icon name="group" isPresentational /> {commentedPercent}% of participants commented
              </span>
            </div>
            <Text variant="small" tag="div">
              <span className="font-semibold">Sentiment analysis</span>
            </Text>
            <div className="mt-2 flex items-center gap-4 text-[12px] font-semibold">
              {sentiments.map((s) => (
                <span key={s.sentiment} className="flex items-center gap-1" style={{ color: COLORS[s.sentiment] }}>
                  <Icon name={ICONS[s.sentiment]} isPresentational /> {s.percent}% ({s.count})
                </span>
              ))}
            </div>
            <div className="mt-1">
              <Text variant="extra-small">
                {total} of {total} comments have sentiment tags
              </Text>
            </div>
          </>
        )}

        {/* A Kaizen Well in the AI moment style: it animates while loading, then settles into its gradient border */}
        <div className="mt-5">
          <Well isAiLoading={loading} noMargin classNameOverride="!p-[2px]">
            {loading
              ? [0, 1, 2].map((i) => (
                  <div key={i} className="px-4 py-4" style={i ? { borderTop: '1px solid var(--color-gray-300)' } : undefined}>
                    <LoadingHeading variant="heading-6" isAnimated width={25} />
                    <LoadingParagraph isAnimated width={100} />
                    <LoadingParagraph isAnimated width={90} noBottomMargin />
                  </div>
                ))
              : sentiments.map((s, i) => {
                  const comments = s.comments ?? [];
                  const open = expanded === s.sentiment;
                  return (
                    <section key={s.sentiment} className="px-4 py-4" style={i ? { borderTop: '1px solid var(--color-gray-300)' } : undefined}>
                      <Text variant="small" tag="div">
                        <span className="font-semibold">{s.sentiment}</span>
                      </Text>
                      <div className="mt-1">
                        <Text variant="extra-small">{s.summary}</Text>
                      </div>
                      {comments.length > 0 && (
                        // 8px side padding, pulled left by 8px plus its 2px border so the label lines up with the text above
                        <div className="-ml-[10px] mt-1 w-fit [&_button]:!px-2">
                          <Button
                            variant="tertiary"
                            size="small"
                            icon={<Icon name={open ? 'expand_less' : 'expand_more'} isPresentational />}
                            iconPosition="end"
                            onPress={() => setExpanded(open ? null : s.sentiment)}
                          >
                            Show {comments.length} representative {comments.length === 1 ? 'comment' : 'comments'}
                          </Button>
                        </div>
                      )}
                      {open && (
                        <ul className="mt-2 flex flex-col gap-2">
                          {comments.map((c) => (
                            <li key={c}>
                              <Text variant="extra-small">“{c}”</Text>
                            </li>
                          ))}
                        </ul>
                      )}
                    </section>
                  );
                })}
          </Well>
        </div>
      </div>
    </div>
  );
}

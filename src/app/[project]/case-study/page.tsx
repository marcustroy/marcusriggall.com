import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import SlideDeck from '@/components/slides/SlideDeck'
import { decks } from '@/components/slides/decks'

// Each project's case study slides live at /<project>/case-study.
export const dynamicParams = false

export function generateStaticParams() {
  return Object.keys(decks).map((project) => ({ project }))
}

export async function generateMetadata({ params }: { params: Promise<{ project: string }> }): Promise<Metadata> {
  const deck = decks[(await params).project]
  if (!deck) return {}
  const title = `${deck.title} — Marcus Riggall`
  return { title, openGraph: { title, type: 'website' } }
}

export default async function Page({ params }: { params: Promise<{ project: string }> }) {
  const { project } = await params
  if (!decks[project]) notFound()
  return <SlideDeck deck={project} />
}

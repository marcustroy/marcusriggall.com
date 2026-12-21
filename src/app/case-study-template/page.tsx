import type { Metadata } from 'next'
import CaseStudyTemplate from '@/components/case-study-template/CaseStudyTemplate'
import { exampleCaseStudy } from '@/components/case-study-template/example'

// A working preview of the template with placeholder content. Not for search engines.
export const metadata: Metadata = {
  title: 'Case study template — Marcus Riggall',
  robots: { index: false, follow: false },
}

export default function Page() {
  return (
    <CaseStudyTemplate content={exampleCaseStudy}>
      <div className="flex h-64 items-center justify-center rounded-lg border border-dashed border-border-strong">
        <p className="type-small text-secondary">[Hero: interactive UI, prototype or image]</p>
      </div>
    </CaseStudyTemplate>
  )
}

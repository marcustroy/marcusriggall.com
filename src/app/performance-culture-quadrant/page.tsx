import type { Metadata } from 'next'
import CaseStudyPage from '@/components/case-study/CaseStudyPage'
import { caseStudies } from '@/components/case-study/content'
import PcqReportPage from '@/components/vignettes/pcq/PcqReportPage'

const content = caseStudies['performance-culture-quadrant']

export const metadata: Metadata = {
  title: `${content.projectName} — Marcus Riggall`,
  description: content.headline,
  openGraph: {
    title: `${content.projectName} — Marcus Riggall`,
    description: content.headline,
    type: 'website',
  },
}

export default function Page() {
  return (
    <CaseStudyPage content={content}>
      <div className="theme-light">
        <PcqReportPage />
      </div>
    </CaseStudyPage>
  )
}

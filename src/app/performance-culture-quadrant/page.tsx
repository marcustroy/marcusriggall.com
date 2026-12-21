import type { Metadata } from 'next'
import CaseStudyPage from '@/components/case-study/CaseStudyPage'
import { caseStudies } from '@/components/case-study/content'
import { CaseStudyTemplateBody } from '@/components/case-study-template/CaseStudyTemplate'
import { pcqCaseStudy } from '@/components/case-study-template/pcq'
import PcqPanel from '@/components/vignettes/pcq/PcqPanel'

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
    <CaseStudyPage content={content} after={<CaseStudyTemplateBody content={pcqCaseStudy} />}>
      <div className="max-w-[1000px]">
        <div className="theme-light">
          <PcqPanel sideBySide />
        </div>
      </div>
    </CaseStudyPage>
  )
}

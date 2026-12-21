import type { Metadata } from 'next'
import { CaseStudyTemplateBody } from '@/components/case-study-template/CaseStudyTemplate'
import { insightsCaseStudy } from '@/components/case-study-template/insights'
import CaseStudyPage from '@/components/case-study/CaseStudyPage'
import { caseStudies } from '@/components/case-study/content'
import InsightsExplorerPanel from '@/components/vignettes/insights-explorer/InsightsExplorerPanel'

const content = caseStudies['insights-explorer']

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
    <CaseStudyPage content={content} after={<CaseStudyTemplateBody content={insightsCaseStudy} />}>
      <InsightsExplorerPanel />
    </CaseStudyPage>
  )
}

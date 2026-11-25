import { lazy, Suspense } from "react"
import { useParams } from "react-router"
import { getEntry } from "@/data/catalog"
import type { ContentKind } from "@/types/content"
import SolutionPage from "@/pages/solutions/SolutionPage"
import MethodologyPage from "@/pages/methodologies/MethodologyPage"

const StartupMarketResearchPage = lazy(
  () => import("@/pages/solutions/StartupMarketResearchPage")
)
const AcademicResearchPage = lazy(
  () => import("@/pages/solutions/AcademicResearchPage")
)
import AcademicPage from "@/pages/academic/AcademicPage"
import NotFoundPage from "@/pages/NotFoundPage"
import ResearchDetailPage from "@/pages/ResearchDetailPage"
import { getResearchDocument } from "@/data/research-content"
import { industryPageRegistry } from "@/pages/industries"
import { dataFieldworkPageRegistry } from "@/pages/data-and-fieldwork"

function useEntry(kind: ContentKind) {
  const { slug = "" } = useParams()
  return getEntry(kind, slug)
}

export function SolutionRoute() {
  const entry = useEntry("solution")
  if (entry?.slug === "startup-market-research") {
    return (
      <Suspense fallback={null}>
        <StartupMarketResearchPage />
      </Suspense>
    )
  }
  if (entry?.slug === "academic-research") {
    return (
      <Suspense fallback={null}>
        <AcademicResearchPage />
      </Suspense>
    )
  }
  const document = entry && getResearchDocument(entry.path)
  if (entry && document)
    return <ResearchDetailPage entry={entry} document={document} />
  return entry ? <SolutionPage entry={entry} /> : <NotFoundPage />
}
export function MethodologyRoute() {
  const entry = useEntry("methodology")
  const document = entry && getResearchDocument(entry.path)
  if (entry && document)
    return <ResearchDetailPage entry={entry} document={document} />
  return entry ? <MethodologyPage entry={entry} /> : <NotFoundPage />
}
export function IndustryRoute() {
  const { slug = "" } = useParams()
  const InternalIndustryPage = industryPageRegistry[slug]
  return InternalIndustryPage ? <InternalIndustryPage /> : <NotFoundPage />
}
export function FieldworkRoute() {
  const { slug = "" } = useParams()
  const InternalFieldworkPage = dataFieldworkPageRegistry[slug]
  return InternalFieldworkPage ? <InternalFieldworkPage /> : <NotFoundPage />
}
export function AcademicRoute() {
  if (typeof window !== "undefined") {
    window.location.replace("https://nexgenacademicresearch.com/")
  }
  return null
}

import { lazy, Suspense } from "react"
import { useLocation } from "react-router"
import { getEntryByPath } from "@/data/catalog"
import NotFoundPage from "@/pages/NotFoundPage"
import ResearchDetailPage from "@/pages/ResearchDetailPage"
import { getResearchDocument } from "@/data/research-content"
import { industryPageRegistry } from "@/pages/industries"
import { dataFieldworkPageRegistry } from "@/pages/data-and-fieldwork"
import MethodologyPage from "@/pages/methodologies/MethodologyPage"
import SolutionPage from "@/pages/solutions/SolutionPage"

const StartupMarketResearchPage = lazy(
  () => import("@/pages/solutions/StartupMarketResearchPage")
)
const AcademicResearchPage = lazy(
  () => import("@/pages/solutions/AcademicResearchPage")
)

const industryPageKeys: Record<string, string> = {
  fmcg: "fmcg-market-research",
  healthcare: "healthcare-market-research",
  automotive: "automobile-market-research",
  automobile: "automobile-market-research",
  bfsi: "bfsi-market-research",
  "retail-ecommerce": "retail-ecommerce-market-research",
  technology: "technology-market-research",
  "consumer-durables": "consumer-durables-research",
  education: "education-research",
  "manufacturing-b2b": "manufacturing-research",
  agriculture: "agriculture-research",
  "real-estate": "real-estate-research",
  hospitality: "hospitality-research",
  "public-sector": "public-sector-research",
}

const fieldworkPageKeys: Record<string, string> = {
  "data-collection": "data-collection-services",
  recruitment: "respondent-recruitment",
  "survey-programming": "survey-programming",
  translation: "translation-services",
  transcription: "transcription-services",
  "data-processing": "data-processing-services",
}

export default function CanonicalContentRoute() {
  const pathname = useLocation().pathname
  const path = pathname === "/academic-research" ? "/solutions/academic-research" : pathname
  const entry = getEntryByPath(path)
  if (!entry) return <NotFoundPage />

  if (entry.kind === "industry") {
    const InternalPage = industryPageRegistry[industryPageKeys[entry.slug]]
    return InternalPage ? <InternalPage /> : <NotFoundPage />
  }
  if (entry.kind === "fieldwork") {
    const InternalPage = dataFieldworkPageRegistry[fieldworkPageKeys[entry.slug]]
    return InternalPage ? <InternalPage /> : <NotFoundPage />
  }

  if (entry.kind === "solution" || entry.kind === "methodology") {
    if (entry.slug === "startup-market-research") {
      return (
        <Suspense fallback={null}>
          <StartupMarketResearchPage />
        </Suspense>
      )
    }
    if (entry.slug === "academic-research") {
      return (
        <Suspense fallback={null}>
          <AcademicResearchPage />
        </Suspense>
      )
    }
    const document = getResearchDocument(entry.path)
    if (document) {
      return <ResearchDetailPage entry={entry} document={document} />
    }
    if (entry.kind === "methodology") {
      return <MethodologyPage entry={entry} />
    }
    return <SolutionPage entry={entry} />
  }
  return <NotFoundPage />
}

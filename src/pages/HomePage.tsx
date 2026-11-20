import { useEffect } from "react"
import HomeHero from "@/components/home/HomeHero"
import {
  EditorialStatement,
  IndiaQuality,
  KnowledgePreview,
  MethodologyPreview,
  ResearchInAction,
  ResearchSupport,
  SolutionsPreview,
  TrustStrip,
} from "@/components/home/HomeSections"
import PageCTA from "@/components/content/PageCTA"
import ClientLogoRail from "@/components/content/ClientLogoRail"
import { setPageMetadata } from "@/lib/seo"
import ResearchQuestions from "@/components/home/ResearchQuestions"

export default function HomePage() {
  useEffect(
    () =>
      setPageMetadata(
        "Market Research Company in Delhi, India | Customer Research",
        "NexGen is a leading market research company delivering consumer insights and data-driven strategies for B2B/B2C growth, feasibility studies, and surveys.",
        "/",
        "market research company in Delhi, India, customer research, consumer insights, B2B market research, B2C market research, feasibility studies, market research surveys, NexGen Market Research"
      ),
    [],
  )
  return (
    <main>
      <HomeHero />
      <TrustStrip />
      <ClientLogoRail />
      <EditorialStatement />
      <SolutionsPreview />
      <MethodologyPreview />
      <ResearchInAction />
      <ResearchSupport />
      <IndiaQuality />
      <KnowledgePreview />
      <ResearchQuestions />
      <PageCTA />
    </main>
  )
}

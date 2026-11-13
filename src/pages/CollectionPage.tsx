import { useEffect } from "react"
import { Link } from "react-router"
import type { ContentEntry } from "@/types/content"
import { ArrowIcon } from "@/components/ui/Icons"
import PageCTA from "@/components/content/PageCTA"
import { setPageMetadata } from "@/lib/seo"
import researchSummaries from "@/data/research-summaries.json"
import "@/styles/solutions-cards.css"

const summaries: Record<string, {
  title: string
  headline: string
}> = researchSummaries

interface CollectionPageProps {
  title: string
  eyebrow: string
  description: string
  entries: ContentEntry[]
  path: string
}

export default function CollectionPage({
  title,
  eyebrow,
  description,
  entries,
  path,
}: CollectionPageProps) {
  useEffect(
    () => setPageMetadata(title, description, path),
    [title, description, path],
  )

  const isCardGrid =
    entries[0]?.kind === "solution" ||
    entries[0]?.kind === "methodology" ||
    entries[0]?.kind === "industry" ||
    entries[0]?.kind === "fieldwork" ||
    entries[0]?.kind === "case-study" ||
    path === "/market-research-solutions-provider" ||
    path === "/research-methodologies" ||
    path === "/industries" ||
    path === "/field-data-work-services" ||
    path === "/resources"

  const getActionText = (entryKind?: string, entrySlug?: string) => {
    if (path === "/resources") {
      switch (entrySlug) {
        case "success-stories":
          return "Explore Stories"
        case "insights":
          return "Explore Insights"
        case "reports":
          return "Explore Reports"
        case "research-guides":
          return "Explore Guides"
        default:
          return "Explore Resource"
      }
    }

    switch (entryKind) {
      case "methodology":
        return "Explore Methodology"
      case "industry":
        return "Explore Industry"
      case "fieldwork":
        return "Explore Service"
      case "case-study":
        return "Read Case Study"
      case "insight":
        return "Read Perspective"
      case "report":
        return "View Report"
      case "guide":
        return "Read Guide"
      case "solution":
      default:
        return "Explore Solution"
    }
  }

  return (
    <main
      className={`collection-page collection-page--${entries[0]?.kind || "general"}${path === "/resources" ? " collection-page--resources" : ""}`}
    >
      <section className="collection-hero">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </section>
      <section className="collection-index">
        {entries.map((original, index) => {
          const document =
            summaries[original.path] ??
            summaries[`/solutions/${original.slug}`] ??
            summaries[`/methodologies/${original.slug}`] ??
            summaries[`/data-fieldwork/${original.slug}`]
          const entry = document
            ? {
                ...original,
                title: document.title,
                description: document.headline,
              }
            : original

          if (isCardGrid) {
            return (
              <Link
                to={entry.path}
                key={entry.path}
                className="solution-card"
                title={entry.title}
              >
                <div className="solution-card__media">
                  <img
                    src={entry.image}
                    alt={`${entry.title} overview`}
                    loading="lazy"
                  />
                </div>
                <div className="solution-card__body">
                  <h2 className="solution-card__title">{entry.title}</h2>
                  <p className="solution-card__desc">{entry.description}</p>
                  <div className="solution-card__footer">
                    <span className="solution-card__action">{getActionText(entry.kind, entry.slug)}</span>
                    <span className="solution-card__arrow">
                      <ArrowIcon />
                    </span>
                  </div>
                </div>
              </Link>
            )
          }

          return (
            <Link
              to={entry.path}
              key={entry.path}
              className={index % 5 === 0 ? "featured" : ""}
            >
              <img src={entry.image} alt="" loading="lazy" />
              <span>
                {entry.theme}
              </span>
              <h2>{entry.title}</h2>
              <p>{entry.description}</p>
              <ArrowIcon />
            </Link>
          )
        })}
      </section>
      <PageCTA />
    </main>
  )
}

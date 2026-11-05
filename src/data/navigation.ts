import { fieldwork, industries, methodologies, solutions } from "@/data/catalog"
import type { NavigationGroup } from "@/types/content"
import type { ContentEntry } from "@/types/content"

const dedupeNavItems = (
  itemsList: Array<{ label: string; path: string }>,
) => {
  const seen = new Set<string>()
  return itemsList.filter(({ label }) => {
    const key = label.trim().toLowerCase()
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

const items = (entries: Array<Pick<ContentEntry, "title" | "path">>) =>
  dedupeNavItems(entries.map(({ title: label, path }) => ({ label, path })))

export const navigation: NavigationGroup[] = [
  {
    label: "Solutions",
    path: "/market-research-solutions-provider",
    description: "Evidence designed around the decisions you need to make.",
    items: items(solutions),
  },
  {
    label: "Methodologies",
    path: "/research-methodologies",
    description:
      "Research methods selected for the question, audience and evidence required.",
    items: items(methodologies),
  },
  {
    label: "Industries",
    path: "/industries",
    description:
      "Sector fluency across complex consumer and professional markets.",
    items: items(industries),
  },
  {
    label: "Data & Fieldwork",
    path: "/field-data-work-services",
    description: "Reliable execution from recruitment to final dataset.",
    items: items(fieldwork),
  },
  {
    label: "Resources",
    path: "/resources",
    description:
      "Case studies, ideas, sample reports and educational research guides.",
    items: [
      { label: "Success Stories", path: "/resources/success-stories" },
      { label: "Insights", path: "/resources/insights" },
      { label: "Reports", path: "/resources/reports" },
      { label: "Research Guides", path: "/resources/research-guides" },
    ],
  },
  {
    label: "Company",
    path: "/company/about",
    description:
      "A senior-led research partner with more than two decades of experience.",
    items: [
      { label: "About", path: "/company/about" },
      { label: "Leadership", path: "/company/leadership" },
      { label: "Why NexGen", path: "/company/why-nexgen" },
      { label: "PAN-India Network", path: "/company/pan-india-network" },
      { label: "Quality", path: "/company/quality" },
      { label: "Careers", path: "/company/careers" },
    ],
  },
]

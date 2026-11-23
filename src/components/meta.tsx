import { useEffect } from "react"
import { setPageMetadata } from "@/lib/seo"

interface MetaProps {
  page?: "privacy" | "terms" | "confidential" | string
  title?: string
  description?: string
  path?: string
}

const pageConfigs: Record<
  string,
  { title: string; description: string; path: string; keywords?: string }
> = {
  privacy: {
    title: "Privacy Policy | DPDP Act 2023 & GDPR Compliance – NexGen",
    description:
      "NexGen's data protection and privacy policy. Learn how we safeguard participant identities, respondent personal data, and client confidentiality.",
    path: "/privacy-policy",
    keywords:
      "NexGen privacy policy, DPDP Act 2023 compliance, market research data protection, respondent confidentiality",
  },
  terms: {
    title: "Terms and Conditions | NexGen Market Research",
    description:
      "Read the terms of service, engagement standards, intellectual property rules, and project delivery terms governing NexGen Market Research.",
    path: "/terms-and-conditions",
    keywords:
      "terms and conditions, NexGen engagement terms, market research terms of service",
  },
  confidential: {
    title: "Confidentiality & Non-Disclosure Commitments | NexGen",
    description:
      "Our strict commitments to client confidentiality, NDA compliance, trade secret protection, and secure data handling across all research projects.",
    path: "/confidentiality-policy",
    keywords:
      "confidentiality commitments, research NDA India, data protection agreement, proprietary market intelligence",
  },
}

export default function Meta({ page, title, description, path }: MetaProps) {
  useEffect(() => {
    const config = page ? pageConfigs[page] : null
    const finalTitle = title ?? config?.title ?? "NexGen Market Research"
    const finalDesc = description ?? config?.description ?? ""
    const finalPath = path ?? config?.path ?? window.location.pathname
    setPageMetadata(finalTitle, finalDesc, finalPath, config?.keywords)
  }, [page, title, description, path])

  return null
}

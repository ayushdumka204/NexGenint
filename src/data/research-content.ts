import suppliedContent from "./research-content.json"

export interface ResearchBlock {
  type: string
  text: string
}

export interface ResearchSection {
  title: string
  blocks: ResearchBlock[]
}

export interface ResearchDocument {
  title: string
  headline: string
  intro: string[]
  sections: ResearchSection[]
  sourcePages: number[]
}

// Compiled Sheet.pdf is the source for these interior pages only.
// Keep the homepage's approved catalog and previews independent of this copy.
const documents: Record<string, ResearchDocument> = suppliedContent

export function getResearchDocument(path: string) {
  return documents[path] ?? documents[legacyDocumentPath(path)]
}

const legacyDocumentPath = (path: string) =>
  ({
    "/consumer-insights-research": "/solutions/consumer-insights",
    "/brand-research": "/solutions/brand-research",
    "/communication-research": "/solutions/communication-research",
    "/product-and-innovation-research": "/solutions/product-innovation",
    "/feasibility-study-and-market-assessment": "/solutions/market-assessment",
    "/customer-experience": "/solutions/customer-experience",
    "/pricing-research": "/solutions/pricing",
    "/b2b-market-research-company": "/solutions/b2b",
    "/retail-shopper": "/solutions/retail-shopper",
    "/census-mapping-services": "/solutions/census",
    "/social-research": "/solutions/social-research",
    "/quantitative-research": "/methodologies/quantitative",
    "/qualitative-research": "/methodologies/qualitative",
    "/mixed-methods-research": "/methodologies/mixed-methods",
    "/capi-f2f": "/methodologies/capi-f2f",
    "/cati": "/methodologies/cati",
    "/cawi": "/methodologies/cawi",
    "/focus-group-discussion": "/methodologies/fgd",
    "/in-depth-interview": "/methodologies/idi",
    "/ethnography-research": "/methodologies/ethnography",
    "/central-location-test": "/methodologies/clt",
    "/ihut": "/methodologies/ihut",
    "/mystery-shopping": "/methodologies/mystery-shopping",
    "/secondary-market-research": "/methodologies/secondary",
  }[path] ?? path)

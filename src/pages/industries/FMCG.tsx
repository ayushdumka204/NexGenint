import ResearchPageLayout, { type ResearchPageData } from "../shared/ResearchPageLayout";
import { navigation } from "./navigation";

export const page: ResearchPageData = {
  slug: "fmcg-market-research",
  title: "FMCG & Consumer Goods",
  serviceTitle: "FMCG Market Research Services in India",
  tagline: "Understand Consumers, Products and Buying Behaviour.",
  image: "consumer.png",
  supportingImages: ["shopper.png", "solutions/brand-research.png"],
  intro: [
    "FMCG (Fast-Moving Consumer Goods) include everyday products such as food, beverages, personal care and home care items. Consumers often have many brands and product options to choose from, so understanding their needs and buying habits is important for businesses.",
    "FMCG market research helps companies understand what people buy, why they choose certain brands, how they use products and what influences their purchase decisions.",
  ],
  sections: [
    {
      title: "Why FMCG Market Research Is Important",
      items: [
        "Market research helps FMCG businesses make better decisions about their products, pricing, packaging and marketing. It can help companies:",
        "Understand consumer needs and changing preferences",
        "Identify buying habits and product usage patterns",
        "Measure brand awareness and customer loyalty",
        "Test new products, concepts and packaging",
        "Understand price and pack-size preferences",
        "Study competitors and market opportunities",
        "Improve retail presence and shopper experience",
      ],
    },
    {
      title: "How NexGen Conducts FMCG Research",
      items: [
        "NexGen works with FMCG companies to understand consumers, shoppers, brands and market opportunities. Based on the research objectives, we use suitable research methods such as surveys, interviews, group discussions, product testing and secondary research.",
        "Our key research areas include:",
        "Consumer Research: Usage and attitude studies, consumer profiling, and [consumer insights research](/consumer-insights-research).",
        "Brand Research: Brand awareness, preference, positioning, and continuous [brand health tracking](/brand-research).",
        "Product Research: Concept testing, product feedback, packaging and sensory testing.",
        "Pricing Research: Price preferences, pack-size choices and promotional response.",
        "Shopper Research: Shopping habits, purchase decisions, and [retail census mapping services](/census-mapping-services).",
        "Market Research: Category trends, competitor analysis and market opportunities.",
        "We review the collected information and share key findings to help businesses understand their market and plan their next steps.",
      ],
    },
    {
      title: "FMCG Businesses We Support",
      items: [
        "We support food and beverage companies, personal care and home care brands, FMCG manufacturers, packaging businesses, distributors and retail partners.",
      ],
    },
    {
      title: "Planning Your Next FMCG Research Project?",
      items: ["Contact NexGen to discuss your consumer, product or market research requirements."],
    },
  ],
};

export default function FMCGPage() {
  return (
    <ResearchPageLayout
      page={page}
      navigation={navigation}
      label="Industry expertise"
      basePath="/industries"
    />
  );
}

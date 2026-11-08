import ResearchPageLayout, { type ResearchPageData } from "../shared/ResearchPageLayout";
import { navigation } from "./navigation";

export const page: ResearchPageData = {
  slug: "retail-ecommerce-market-research",
  title: "Retail & E-commerce",
  serviceTitle: "Retail and E-commerce Market Research Services in India",
  tagline: "Understand How Customers Shop Online and Offline.",
  image: "shopper.png",
  supportingImages: ["solutions/brand-research.png", "research/payment.jpg"],
  intro: [
    "Retail and e-commerce research helps businesses understand how customers find, compare and buy products. It covers shopping behaviour across physical stores, e-commerce websites, mobile apps, marketplaces and quick-commerce platforms.",
    "It also helps businesses understand what influences buying decisions across web, app, and store channels via our agile [online market research firm](/cawi) platform.",
  ],
  sections: [
    {
      title: "Why Retail & E-commerce Research Is Important",
      items: [
        "Shopping habits and customer expectations continue to change. Research helps retailers and brands:",
        "Understand customer shopping habits and channel preferences",
        "Identify factors that influence purchase decisions",
        "Check product availability and store performance",
        "Evaluate pricing, offers and promotional activities",
        "Improve product display and shelf placement",
        "Identify issues in online shopping journeys",
        "Understand delivery, returns and after-sales experience",
        "Find new market and business opportunities",
      ],
    },
    {
      title: "How NexGen Conducts Retail & E-commerce Research",
      items: [
        "NexGen studies shoppers, retail outlets and online buying experiences to help businesses understand their customers and markets. Depending on the project, we use surveys, interviews, store visits, retail audits, mystery shopping and online research.",
        "Our key research areas include:",
        "Shopper Research: Shopping habits, brand choices, and path-to-purchase journeys mapped with [retail shopper research](/retail-shopper).",
        "Retail Audits: Outlet mapping, product availability and store-level information.",
        "Mystery Shopping: Physical store merchandising and shelf compliance audited with [mystery shopping services](/mystery-shopping).",
        "Pricing Research: Product prices, discounts and promotional offers.",
        "Merchandising Research: Shelf placement, product display and visibility.",
        "E-commerce Research: Website and app experience, product search and online purchase journeys.",
        "Customer Experience Research: Delivery, returns, complaints and after-sales service.",
        "We define the research objectives, select suitable respondents or outlets, collect information and analyse the findings. The results help businesses identify gaps and improve their retail and online customer experience.",
      ],
    },
    {
      title: "Who We Work With",
      items: [
        "Retail chains and supermarkets",
        "E-commerce platforms and marketplaces",
        "Direct-to-consumer (D2C) brands",
        "FMCG companies",
        "Fashion and lifestyle brands",
        "Electronics businesses",
        "Distributors and retail partners",
      ],
    },
    {
      title: "Need Retail & E-commerce Research Support?",
      items: [
        "Contact NexGen to discuss your retail, shopper or e-commerce research requirements.",
      ],
    },
  ],
};

export default function RetailEcommercePage() {
  return (
    <ResearchPageLayout
      page={page}
      navigation={navigation}
      label="Industry expertise"
      basePath="/industries"
    />
  );
}

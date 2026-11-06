import ResearchPageLayout, { type ResearchPageData } from "../shared/ResearchPageLayout";
import { navigation } from "./navigation";

export const page: ResearchPageData = {
  slug: "bfsi-market-research",
  title: "BFSI: Banking, Financial Services & Insurance",
  serviceTitle: "BFSI Market Research Services in India",
  tagline: "Understand Financial Customers and Their Changing Needs.",
  image: "bfsi.jpg",
  supportingImages: ["bfsi-fintech.jpg", "research/payment.jpg"],
  intro: [
    "BFSI research helps banks, insurance companies, NBFCs and fintech businesses understand how people choose, use and experience financial products and services.",
    "It covers customer needs, banking habits, and retention evaluated through standardized [customer satisfaction survey](/customer-experience) metrics.",
  ],
  sections: [
    {
      title: "Why BFSI Market Research Is Important",
      items: [
        "Customer expectations and the way people use financial services are changing. Research helps financial organisations:",
        "Understand customer needs and financial behaviour",
        "Study awareness and use of banking and insurance products",
        "Identify issues in digital banking and payment services",
        "Understand loan and credit decision journeys",
        "Measure customer satisfaction and trust",
        "Identify reasons for customer complaints and switching",
        "Explore opportunities for new products and services",
        "Improve customer experience and service accessibility",
      ],
    },
    {
      title: "How NexGen Conducts BFSI Research",
      items: [
        "NexGen studies financial customers and policyholders via multi-channel surveys, group discussions and centralized [CATI research services](/cati).",
        "Our key research areas include:",
        "Banking Research: Account usage, banking preferences and branch or digital banking experience.",
        "Insurance Research: Product awareness, purchase decisions, policy experience and claims feedback.",
        "NBFC & Lending Research: Loan awareness, borrowing decisions and customer experience.",
        "Fintech Research: Digital payment usage, app experience and adoption of financial technology.",
        "Customer Experience Research: Satisfaction, trust, service quality and customer retention.",
        "Brand Research: Brand awareness, perception, preference and loyalty.",
        "Market Research: Competitor analysis, [pricing research services](/pricing-research), market trends and new financial opportunities.",
        "We define the target audience, prepare the research approach, collect information and analyse the findings. The results help businesses understand customer expectations and identify areas for improvement.",
      ],
    },
    {
      title: "Who We Work With",
      items: [
        "Banks and NBFCs",
        "Insurance companies",
        "Fintech businesses",
        "Digital payment providers",
        "Lending platforms",
        "Wealth and investment organisations",
        "Other financial service providers",
      ],
    },
    {
      title: "Need BFSI Research Support?",
      items: [
        "Contact NexGen to discuss your banking, financial services or insurance research requirements.",
      ],
    },
  ],
};

export default function BFSIPage() {
  return (
    <ResearchPageLayout
      page={page}
      navigation={navigation}
      label="Industry expertise"
      basePath="/industries"
    />
  );
}

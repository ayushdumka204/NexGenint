import ResearchPageLayout, { type ResearchPageData } from "../shared/ResearchPageLayout";
import { navigation } from "./navigation";

export const page: ResearchPageData = {
  slug: "manufacturing-research",
  title: "Manufacturing & B2B Market Research",
  serviceTitle: "Manufacturing Market Research Services in India",
  tagline: "Understand Industrial Buyers, Markets and Business Needs.",
  image: "automotive.png",
  supportingImages: ["solutions/brand-research.png", "research/workshop.jpg"],
  intro: [
    "Manufacturing and industrial research helps businesses understand their markets, customers, suppliers and competitors. It covers areas such as product demand, buying decisions, procurement needs, distribution channels and industry trends.",
    "Unlike everyday consumer purchases, industrial buying involves technical requirements and complex buying centers navigated with a trusted [B2B market research company](/b2b-market-research-company) partner.",
  ],
  sections: [
    {
      title: "Why Is Manufacturing & Industrial Research Important?",
      items: [
        "Manufacturers and industrial suppliers need to understand market demand and the needs of businesses they serve. Research provides useful information about buyers, competitors, suppliers and market opportunities.",
        "It helps businesses:",
        "Understand demand for products and industrial services.",
        "Identify potential customers and business opportunities.",
        "Study industrial buyers and procurement decisions.",
        "Understand dealer, distributor and supplier networks.",
        "Compare competitor products, pricing and market presence.",
        "Understand product specifications and brand preferences.",
        "Measure customer satisfaction and service experience.",
        "Assess market opportunities across regions and industries.",
      ],
    },
    {
      title: "How NexGen Conducts Manufacturing & Industrial Research",
      items: [
        "NexGen conducts research across manufacturing and industrial sectors, including electricals and electronics, agriculture, automobiles and other business markets.",
        "The research approach depends on the industry, business objectives and type of respondents required. We use suitable research methods to collect information from business owners, buyers, dealers, distributors, suppliers and other relevant stakeholders.",
        "Our research methods include:",
        "B2B Surveys: To collect information about business needs, product demand, buying preferences and customer satisfaction.",
        "In-Depth Interviews: To understand the views and experiences of business owners, procurement teams, technical users and industry experts.",
        "Dealer & Distributor Research: To study distribution networks, product availability, market reach and channel feedback.",
        "Supplier & Vendor Research: To understand supplier relationships, product offerings and business requirements.",
        "Market Assessment: To study market demand, competitors, regional opportunities and industry trends.",
        "Secondary Research: To synthesize industry data, competitor benchmarks and policy intelligence via desk-based [secondary market research](/desk-research).",
        "Our team defines the research objectives, identifies suitable respondents, plans data collection and analyses the findings. NexGen also follows its FactCheck quality process, which includes interviewer training, field pilots and data validation.",
      ],
    },
    {
      title: "Key Research Areas",
      items: [
        "Industrial market sizing and opportunity assessment",
        "Buyer, procurement, and technical stakeholder research via senior [in-depth interviews IDI](/in-depth-interview)",
        "Dealer, distributor and stockist studies",
        "Supplier and vendor research",
        "Product specifications and brand preferences",
        "Pricing and channel research",
        "Customer satisfaction and service evaluation",
        "Regional market mapping and demand assessment",
      ],
    },
    {
      title: "Who We Work With",
      items: [
        "Manufacturing companies",
        "Industrial equipment and machinery manufacturers",
        "Electrical and electronics companies",
        "Chemical and building material companies",
        "Engineering and component manufacturers",
        "Agriculture and automobile businesses",
        "Industrial suppliers and distributors",
        "Institutional and business buyers",
      ],
    },
    {
      title: "Need Manufacturing & Industrial Market Research?",
      items: [
        "Talk to NexGen about your B2B or industrial research requirements. We can help you understand business buyers, market demand, distribution channels and industry opportunities.",
      ],
    },
  ],
};

export default function ManufacturingB2BPage() {
  return (
    <ResearchPageLayout
      page={page}
      navigation={navigation}
      label="Industry expertise"
      basePath="/industries"
    />
  );
}

import ResearchPageLayout, { type ResearchPageData } from "../shared/ResearchPageLayout";
import { navigation } from "./navigation";

export const page: ResearchPageData = {
  slug: "agriculture-research",
  title: "Agriculture & Agribusiness",
  serviceTitle: "Agriculture Market Research Services in India",
  tagline: "Understand the Farmer. Understand the Market.",
  image: "agriculture.png",
  supportingImages: ["farmer.png", "fieldwork-context.jpg"],
  intro: [
    "Agriculture market research helps businesses understand farmers, their needs, crop practices and buying decisions. It also covers agricultural products, rural markets and distribution channels.",
    "NexGen conducts farmer and rural stakeholder research across the agricultural value chain supported by our nationwide [PAN-India fieldwork network](/company/pan-india-network).",
  ],
  sections: [
    {
      title: "Why Is Agriculture Research Important?",
      items: [
        "Agricultural markets vary by crop, region, season and farming practices. Research helps businesses:",
        "Understand farmer needs and crop practices.",
        "Study the use of seeds, fertilisers and crop protection products.",
        "Measure brand awareness and product adoption.",
        "Understand price sensitivity and affordability.",
        "Identify the role of dealers and distributors.",
        "Study irrigation, mechanisation and technology adoption.",
        "Identify rural market and agribusiness opportunities.",
      ],
    },
    {
      title: "How NexGen Conducts Agriculture Research",
      items: [
        "NexGen conducts rigorous [field survey execution India](/data-collection-services) through farmer surveys, in-depth interviews, focus group discussions and secondary research. Depending on the study, we collect information from farmers, agri-input retailers, distributors and other rural stakeholders.",
        "Our team defines the research objectives, identifies suitable respondents, plans fieldwork, collects information and analyses the findings. We also follow our FactCheck quality process, which includes interviewer training, field pilots and data validation.",
      ],
    },
    {
      title: "Research Areas",
      items: [
        "Farmer profiling and segmentation through [CAPI survey services](/capi-f2f)",
        "Crop practices and input usage",
        "Seed, fertiliser and crop protection research",
        "Brand awareness and product adoption",
        "Price sensitivity and affordability",
        "Dealer, distributor and rural channel studies",
        "Irrigation and technology adoption",
        "Agribusiness feasibility and rural market assessment",
      ],
    },
    {
      title: "Who We Work With",
      items: [
        "Farmers, agricultural input companies, seed and fertiliser manufacturers, agri-tech businesses, FPOs, cooperatives, distributors, food processors and agricultural service providers.",
      ],
    },
  ],
};

export default function AgriculturePage() {
  return (
    <ResearchPageLayout
      page={page}
      navigation={navigation}
      label="Industry expertise"
      basePath="/industries"
    />
  );
}

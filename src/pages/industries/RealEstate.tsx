import ResearchPageLayout, { type ResearchPageData } from "../shared/ResearchPageLayout";
import { navigation } from "./navigation";

export const page: ResearchPageData = {
  slug: "real-estate-research",
  title: "Real Estate & Property",
  serviceTitle: "Real Estate Market Research Services in India",
  tagline: "Understand the People and Market Behind Every Property Decision.",
  image: "research/property.jpg",
  supportingImages: ["conversation.png", "research-document.jpg"],
  intro: [
    "Real estate market research helps businesses understand property demand, buyer preferences, location choices and market trends. It covers residential and commercial properties, pricing, competition and customer expectations.",
    "NexGen helps developers and investors evaluate commercial potential and project demand through comprehensive [feasibility study services India](/feasibility-study-and-market-assessment).",
  ],
  sections: [
    {
      title: "Why Is Real Estate Research Important?",
      items: [
        "Property decisions involve factors such as location, price, connectivity, amenities and future requirements. Research helps businesses:",
        "Understand buyer preferences and purchase intent.",
        "Assess demand for residential and commercial properties.",
        "Study location attractiveness and catchment areas.",
        "Compare competing projects and property offerings.",
        "Understand pricing, affordability and payment preferences.",
        "Identify tenant needs and broker feedback.",
        "Measure customer satisfaction and post-occupancy experience.",
        "Assess market opportunities and project feasibility.",
      ],
    },
    {
      title: "How NexGen Conducts Real Estate Research",
      items: [
        "NexGen uncovers homebuyer motivations and locality preferences through specialized [consumer insights research](/consumer-insights-research) and depth interviews.",
        "Our team defines the research objectives, identifies suitable respondents, collects information and analyses the findings to help businesses make informed property and investment decisions.",
      ],
    },
    {
      title: "Research Areas",
      items: [
        "Residential buyer preferences and purchase intent",
        "Commercial property demand and tenant requirements",
        "Location and catchment assessment",
        "Competitor project benchmarking",
        "Pricing and affordability research",
        "Broker and channel partner interviews",
        "Customer satisfaction and post-occupancy feedback",
        "Market opportunity, feasibility studies, and actionable [market share reports](/resources/reports)",
      ],
    },
    {
      title: "Who We Work With",
      items: [
        "Real estate developers, investors, property consultants, commercial landlords, housing businesses, infrastructure organisations and allied service providers.",
      ],
    },
  ],
};

export default function RealEstatePage() {
  return (
    <ResearchPageLayout
      page={page}
      navigation={navigation}
      label="Industry expertise"
      basePath="/industries"
    />
  );
}

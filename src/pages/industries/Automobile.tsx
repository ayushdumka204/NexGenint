import ResearchPageLayout, { type ResearchPageData } from "../shared/ResearchPageLayout";
import { navigation } from "./navigation";

export const page: ResearchPageData = {
  slug: "automobile-market-research",
  title: "Automobile & Mobility",
  serviceTitle: "Automobile Market Research Services in India",
  tagline: "Understand Vehicle Buyers, Owners and Changing Mobility Needs.",
  image: "automobile.png",
  supportingImages: ["research/workshop.jpg", "conversation.png"],
  intro: [
    "Automobile and mobility research helps businesses understand what people look for when buying or using vehicles. It covers customer preferences, vehicle performance, ownership experience, after-sales service and the growing use of electric vehicles (EVs).",
    "The research also helps companies evaluate market viability through commercial [feasibility study services](/feasibility-study-and-market-assessment) and structured industry benchmarking.",
  ],
  sections: [
    {
      title: "Why Automobile Market Research Is Important",
      items: [
        "Customer expectations, vehicle technology and mobility options continue to change. Research helps automobile businesses:",
        "Understand vehicle purchase decisions and brand preferences",
        "Measure customer satisfaction and ownership experience",
        "Identify problems with after-sales service",
        "Understand EV awareness and adoption barriers",
        "Study dealer and service-centre performance",
        "Explore fleet and commercial vehicle requirements",
        "Identify market opportunities and competitor activity",
      ],
    },
    {
      title: "How NexGen Conducts Automobile Research",
      items: [
        "NexGen studies the views and experiences of vehicle buyers, owners and other industry stakeholders. Depending on the project, we use surveys, one-to-one interviews, group discussions, observation and secondary research.",
        "Our key research areas include:",
        "Vehicle Buyer Research: Purchase journey, brand consideration, and [customer experience research](/customer-experience).",
        "Owner Experience Research: Customer satisfaction, vehicle usage and after-sales service.",
        "Dealer Research: Dealer feedback, service quality and customer experience.",
        "Electric Vehicle Research: EV awareness, purchase interest, charging experience and adoption barriers.",
        "Fleet & Commercial Vehicle Research: Requirements of fleet operators and business buyers.",
        "Automobile B2B Research: Component suppliers, distributors and industry stakeholders.",
        "Market & Competitor Research: Pricing, market trends, and [competitor analysis services](/resources/insights) for automobile brands.",
        "We define the research objectives, select suitable respondents, collect information and analyse the findings to provide useful insights for business decisions.",
      ],
    },
    {
      title: "Stakeholders We Cover",
      items: [
        "Vehicle buyers and owners",
        "Prospective vehicle buyers",
        "Dealers and service-centre staff",
        "Mechanics and technicians",
        "Fleet operators and corporate buyers",
        "Automobile component distributors",
        "Mobility users and service providers",
      ],
    },
    {
      title: "Make Better Automobile Business Decisions",
      items: ["Contact NexGen to discuss your automobile, EV or mobility research requirements."],
    },
  ],
};

export default function AutomobilePage() {
  return (
    <ResearchPageLayout
      page={page}
      navigation={navigation}
      label="Industry expertise"
      basePath="/industries"
    />
  );
}

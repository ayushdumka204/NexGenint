import ResearchPageLayout, { type ResearchPageData } from "../shared/ResearchPageLayout";
import { navigation } from "./navigation";

export const page: ResearchPageData = {
  slug: "hospitality-research",
  title: "Hospitality, Travel & Tourism",
  serviceTitle: "Hospitality Market Research Services in India",
  tagline: "Understand Guests. Improve the Experience They Remember.",
  image: "research/hospitality.jpg",
  supportingImages: ["conversation.png", "research-document.jpg"],
  intro: [
    "Hospitality market research helps businesses understand guest preferences, travel habits, booking decisions and service expectations. It covers hotels, resorts, restaurants and other travel and tourism services.",
    "NexGen helps hospitality and tourism businesses understand customer journeys and elevate guest loyalty through structured [customer experience research](/customer-experience).",
  ],
  sections: [
    {
      title: "Why Is Hospitality Research Important?",
      items: [
        "Guests consider several factors when choosing a hotel, restaurant or travel service. These include price, location, comfort, food, service quality and online reviews. Research helps businesses:",
        "Understand guest profiles and travel preferences.",
        "Identify factors influencing hotel and restaurant choices.",
        "Measure customer satisfaction and service quality.",
        "Study booking channels and decision-making behaviour.",
        "Understand pricing and value perceptions.",
        "Identify food and beverage preferences.",
        "Compare competitors and brand perceptions.",
        "Find gaps in customer service and guest experience.",
      ],
    },
    {
      title: "How NexGen Conducts Hospitality Research",
      items: [
        "NexGen evaluates frontline hospitality standards through verified [mystery shopping services India](/mystery-shopping) and structured service audits.",
        "Our team defines the research objectives, identifies suitable respondents, collects information and analyses the findings to help businesses improve their services and understand market opportunities.",
      ],
    },
    {
      title: "Research Areas",
      items: [
        "Guest profiles and travel behaviour",
        "Hotel, resort and restaurant selection",
        "Customer satisfaction and service quality",
        "Booking channels and decision journeys",
        "Pricing and value perceptions",
        "Food and beverage preferences",
        "Competitor benchmarking and brand perception",
        "Mystery shopping, service audits, and [qualitative research services](/qualitative-research)",
      ],
    },
    {
      title: "Who We Work With",
      items: [
        "Hotels, resorts, restaurants, travel operators, tourism organisations, online travel platforms and hospitality service providers.",
      ],
    },
  ],
};

export default function HospitalityPage() {
  return (
    <ResearchPageLayout
      page={page}
      navigation={navigation}
      label="Industry expertise"
      basePath="/industries"
    />
  );
}

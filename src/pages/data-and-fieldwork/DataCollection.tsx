import ResearchPageLayout, { type ResearchPageData } from "../shared/ResearchPageLayout";
import { navigation } from "./navigation";

export const page: ResearchPageData = {
  slug: "data-collection-services",
  title: "Data Collection & Fieldwork",
  serviceTitle: "Market Research Data Collection Services in India",
  tagline: "Reliable Fieldwork for Better Research.",
  image: "field-data-collection.jpg",
  supportingImages: ["field-recruitment.jpg", "field-interview.jpg"],
  intro: [
    "Data collection is the process of gathering information directly from people, businesses and other relevant sources for a research study. Fieldwork involves reaching the right respondents, conducting interviews or surveys and collecting accurate information.",
    "NexGen provides primary data collection and fieldwork support across India, backed by 1,000+ freelance researchers in our network across 50+ regional hubs and 200+ cities, utilizing advanced [CAPI survey services](/capi-f2f) and localized field infrastructure.",
  ],
  sections: [
    {
      title: "Why Are Data Collection & Fieldwork Important?",
      items: [
        "Good research depends on the quality of the information collected. Proper fieldwork helps businesses and research organisations:",
        "Reach the right respondents for their studies.",
        "Collect information from different locations and target groups.",
        "Understand customer, business and community needs.",
        "Maintain consistency during surveys and interviews.",
        "Identify incomplete or inconsistent responses.",
        "Get reliable data for research and business decisions.",
      ],
    },
    {
      title: "How NexGen Conducts Data Collection & Fieldwork",
      items: [
        "NexGen plans fieldwork based on the project requirements, target respondents and study locations. Our team manages respondent identification, investigator briefing, data collection and quality checks.",
        "Our fieldwork support includes:",
        "Field Planning: Location assessment, feasibility and field team deployment.",
        "Investigator Recruitment & Training: Selecting and briefing investigators based on project needs.",
        "Questionnaire Testing: Checking questionnaires and field materials before starting data collection.",
        "Survey & Interview Execution: Multi-mode execution through centralized [CATI research services](/cati), mobile CAPI, and face-to-face field surveys.",
        "Progress Monitoring: Tracking daily fieldwork progress and addressing issues.",
        "Quality Checks: Back-checks, audio audits and response validation adhering to our [FactCheck quality framework](/company/quality).",
        "Data Delivery: Providing clean data and fieldwork status reports.",
      ],
    },
    {
      title: "What We Collect",
      items: [
        "Household and consumer survey data",
        "Retailer, dealer and distributor information",
        "B2B decision-maker and expert interviews",
        "Patient, caregiver and healthcare professional responses",
        "Student, teacher and institutional data",
        "Farmer and rural household information",
        "Community and beneficiary research data",
      ],
    },
    {
      title: "How We Work With Clients",
      items: [
        "NexGen can manage the complete data collection process or work as a fieldwork partner using a client-provided questionnaire, sample design and research protocol. Roles, quality checks and deliverables are agreed before the project begins.",
      ],
    },
  ],
};

export default function DataCollectionPage() {
  return (
    <ResearchPageLayout
      page={page}
      navigation={navigation}
      label="Data & fieldwork"
      basePath="/data-fieldwork"
    />
  );
}

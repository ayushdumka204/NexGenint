import ResearchPageLayout, { type ResearchPageData } from "../shared/ResearchPageLayout";
import { navigation } from "./navigation";

export const page: ResearchPageData = {
  slug: "healthcare-market-research",
  title: "Healthcare & Pharmaceutical Research",
  serviceTitle: "Healthcare Market Research Services in India",
  tagline: "Understand Patients, Healthcare Professionals and the Market.",
  image: "healthcare.jpg",
  supportingImages: ["healthcare-doctor-consult.jpg", "conversation.png"],
  intro: [
    "Healthcare and pharmaceutical research helps businesses understand the needs and experiences of patients, doctors, hospitals, pharmacists and other healthcare stakeholders. It provides useful information about treatment experiences, product awareness, healthcare services and changing market needs.",
    "This research helps pharmaceutical and healthcare companies make better decisions through audited [quantitative data collection](/quantitative-research).",
  ],
  sections: [
    {
      title: "Why Healthcare Market Research Is Important",
      items: [
        "The healthcare sector involves many people and different types of services. Understanding their views and experiences helps organisations:",
        "Understand patient needs and treatment experiences",
        "Study doctors' and healthcare professionals' opinions",
        "Measure awareness of medicines, treatments and healthcare products",
        "Identify gaps in healthcare services and access",
        "Understand pharmacy and distribution channels",
        "Evaluate medical devices and product usability",
        "Study market trends and competitor activity",
      ],
    },
    {
      title: "How NexGen Conducts Healthcare Research",
      items: [
        "NexGen conducts research with different healthcare stakeholders based on the objectives of each project. Our approach may include surveys, one-to-one interviews, group discussions, telephone interviews and secondary research.",
        "Our key research areas include:",
        "Patient Research: Patient journeys, empathetic [qualitative research services](/qualitative-research), treatment experiences and care satisfaction.",
        "HCP Research: Doctors' and hospital specialists' perceptions engaged through our proprietary ~1.2M doctors panel and 60,000 hospitals database across India via specialized [B2B market research company](/b2b-market-research-company) fieldwork.",
        "Pharma Research: Medicine awareness, product feedback and market understanding.",
        "Hospital Research: Hospital services, patient experience and operational feedback.",
        "Pharmacy Research: Pharmacist feedback, product availability and channel studies.",
        "Medical Device Research: User feedback, product experience and usability.",
        "Healthcare Market Research: Market assessment, competitor analysis and healthcare trends.",
        "We define the target respondents, prepare the research approach, collect information and review the findings. Our FactCheck process includes interviewer training, field checks, response review and data quality checks.",
      ],
    },
    {
      title: "Healthcare Stakeholders We Cover",
      items: [
        "Patients and caregivers",
        "~1.2M doctors in our panel and healthcare professionals",
        "Pharmacists and chemists",
        "60,000 hospitals in our database, clinics and diagnostic centres",
        "Medical device users and administrators",
        "Pharmaceutical and healthcare businesses",
        "Payers, insurers and other health-service stakeholders",
      ],
    },
    {
      title: "Privacy and Research Standards",
      items: [
        "Healthcare research requires careful respondent selection, informed consent and protection of personal information. We follow the requirements agreed for each project. Research findings are for market understanding and do not replace medical advice or clinical evidence.",
      ],
    },
    {
      title: "Need Healthcare Research Support?",
      items: [
        "Contact NexGen to discuss your patient, HCP, pharmaceutical or healthcare market research requirements.",
      ],
    },
  ],
};

export default function HealthcarePage() {
  return (
    <ResearchPageLayout
      page={page}
      navigation={navigation}
      label="Industry expertise"
      basePath="/industries"
    />
  );
}

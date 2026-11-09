import ResearchPageLayout, { type ResearchPageData } from "../shared/ResearchPageLayout";
import { navigation } from "./navigation";

export const page: ResearchPageData = {
  slug: "respondent-recruitment",
  title: "Respondent & Participant Recruitment",
  serviceTitle: "Market Research Respondent Recruitment Services in India",
  tagline: "The Quality of Research Starts with the Right Participants.",
  image: "field-recruitment.jpg",
  supportingImages: ["field-data-collection.jpg", "field-interview.jpg"],
  intro: [
    "Respondent recruitment is the process of finding people who match the requirements of a research study. These may include consumers, business professionals, healthcare experts, students, farmers and other specific groups.",
    "NexGen supports verified participant recruitment across India for [focus group discussions FGD](/focus-group-discussion) and custom qualitative interventions.",
  ],
  sections: [
    {
      title: "Why Is Respondent Recruitment Important?",
      items: [
        "The quality of research depends on getting feedback from the right people. Suitable participants help researchers:",
        "Collect relevant opinions and experiences.",
        "Reach the target audience for a study.",
        "Understand specific customer and industry groups.",
        "Validate participant credentials under our [FactCheck quality framework](/company/quality).",
        "Reduce participation from people who do not meet the study criteria.",
      ],
    },
    {
      title: "Who We Recruit",
      items: [
        "Consumers and category users (via our 8M+ B2C consumer panel / 80 Lakh+ across India)",
        "Retailers, dealers, distributors and trade stakeholders",
        "CXOs, procurement heads and enterprise stakeholders for [B2B market research company](/b2b-market-research-company) engagements",
        "Doctors and healthcare professionals (access to ~1.2M doctors in our panel and 60,000 hospitals in our database)",
        "Patients and caregivers, subject to consent and safeguards",
        "Students, faculty and 100+ colleges and universities supported",
        "Farmers, rural households and community participants",
        "1,000+ freelance researchers in our network, field interviewers and research professionals across India",
      ],
    },
    {
      title: "How NexGen Manages Recruitment",
      items: [
        "NexGen follows a planned recruitment process based on the target audience, location and project requirements.",
        "Profile Definition: Understand the target participant profile and screening criteria.",
        "Feasibility Assessment: Check respondent availability based on audience, location and timeline.",
        "Identification & Screening: Find potential participants and check whether they meet the study criteria.",
        "Scheduling & Confirmation: Coordinate executive [in-depth interviews IDI](/in-depth-interview), group sessions, and confirm participant attendance.",
        "Recruitment Tracking: Monitor attendance, replacements and recruitment progress.",
        "Documentation: Maintain agreed recruitment records and updates.",
      ],
    },
    {
      title: "Recruitment Integrity",
      items: [
        "We use project-specific screening and verification. Recruitment feasibility depends on the target profile, respondent availability, incentives, location and topic. NexGen communicates any limitations rather than promising an unverified sample.",
      ],
    },
  ],
};

export default function RecruitmentPage() {
  return (
    <ResearchPageLayout
      page={page}
      navigation={navigation}
      label="Data & fieldwork"
      basePath="/data-fieldwork"
    />
  );
}

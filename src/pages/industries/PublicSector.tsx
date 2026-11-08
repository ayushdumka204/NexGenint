import ResearchPageLayout, { type ResearchPageData } from "../shared/ResearchPageLayout";
import { navigation } from "./navigation";

export const page: ResearchPageData = {
  slug: "public-sector-research",
  title: "Public Sector & Government",
  serviceTitle: "Public Sector Research Services in India",
  tagline: "Understand Citizens. Improve Public Services.",
  image: "solutions/social-research.png",
  supportingImages: ["conversation.png", "fieldwork-context.jpg"],
  intro: [
    "Public sector research helps government departments and public institutions understand the needs, opinions and experiences of citizens and communities. It covers public services, government schemes, beneficiary needs and programme performance.",
    "NexGen supports government and social-sector organisations as an experienced [social research company India](/social-research) delivering credible public interest studies.",
  ],
  sections: [
    {
      title: "Why Is Public Sector Research Important?",
      items: [
        "Research helps public institutions understand whether services and programmes are reaching the people they are meant to serve. It helps them:",
        "Measure citizen satisfaction with public services.",
        "Understand awareness and use of government schemes.",
        "Identify beneficiary needs and challenges.",
        "Assess access to public services and facilities.",
        "Monitor programme progress and outcomes.",
        "Collect feedback from communities and stakeholders.",
        "Identify gaps in service delivery.",
      ],
    },
    {
      title: "How NexGen Conducts Public Sector Research",
      items: [
        "NexGen conducts rigorous [quantitative data collection](/quantitative-research) using household surveys, face-to-face interviews, telephone surveys, focus group discussions and in-depth interviews, depending on project scope.",
        "Our team identifies the target respondents, plans fieldwork, collects information and analyses the findings. NexGen also follows its FactCheck quality process, which includes interviewer training, field pilots and data validation.",
      ],
    },
    {
      title: "Research Areas",
      items: [
        "Citizen satisfaction and service-delivery assessment",
        "Government scheme awareness and usage",
        "Beneficiary profiling and needs assessment",
        "Baseline, midline and endline studies",
        "Programme monitoring and evaluation",
        "Community and stakeholder research",
        "Facility and infrastructure assessments",
        "Large-scale surveys and multi-state field execution across our [PAN-India fieldwork network](/company/pan-india-network)",
      ],
    },
    {
      title: "Who We Support",
      items: [
        "Government departments, public agencies, development institutions, research organisations, NGOs, foundations and CSR programmes.",
      ],
    },
  ],
};

export default function PublicSectorPage() {
  return (
    <ResearchPageLayout
      page={page}
      navigation={navigation}
      label="Industry expertise"
      basePath="/industries"
    />
  );
}

import ResearchPageLayout, { type ResearchPageData } from "../shared/ResearchPageLayout";
import { navigation } from "./navigation";

export const page: ResearchPageData = {
  slug: "survey-programming",
  title: "Survey Programming",
  serviceTitle: "Survey Programming Services in India",
  tagline: "Turn Research Questionnaires into Ready-to-Use Surveys.",
  image: "research-document.jpg",
  supportingImages: ["bfsi-fintech.jpg", "field-data-collection.jpg"],
  intro: [
    "Survey programming is the process of converting a research questionnaire into a digital survey. It includes setting up questions, response options, skip logic, quotas and data checks so respondents can complete the survey correctly.",
    "NexGen provides survey programming support as an agile [online market research firm](/cawi) technical partner for complex digital studies.",
  ],
  sections: [
    {
      title: "Why Is Survey Programming Important?",
      items: [
        "A well-programmed survey helps collect information in the right format and reduces errors during data collection. It helps to:",
        "Make sure questions appear in the correct order.",
        "Show relevant questions based on previous answers.",
        "Apply sample quotas and screening rules.",
        "Reduce incomplete or incorrect responses.",
        "Make surveys easy to complete on different devices.",
        "Prepare data pipelines directly integrated with [market research data processing](/data-processing-services).",
      ],
    },
    {
      title: "How NexGen Conducts Survey Programming",
      items: [
        "NexGen follows the questionnaire and project requirements to build and test digital surveys.",
        "Our process includes:",
        "Questionnaire Review: Review study design alongside our [quantitative research services](/quantitative-research) team to optimize survey flow.",
        "Survey Scripting: Set up questions, response options and digital survey structure.",
        "Logic & Validation: Add skip logic, branching, quotas and response checks.",
        "Language Setup: Prepare survey versions in the required languages.",
        "Device Testing: Check the survey on mobile phones, tablets and desktops.",
        "Pilot Testing: Test the survey, identify issues and make required changes.",
        "Data Preparation: Export survey data in the agreed format.",
      ],
    },
    {
      title: "What We Provide",
      items: [
        "Questionnaire scripting and digital conversion",
        "Skip logic, branching, piping and randomisation",
        "Quota and sample controls",
        "Range and consistency checks",
        "Multilingual survey setup",
        "Mobile, tablet and desktop compatibility testing",
        "Pilot testing and revisions",
        "Data export and code-frame preparation",
      ],
    },
    {
      title: "Deliverables",
      items: [
        "A tested survey link or deployment file, agreed language versions and clean data exports in the required format. Technical support is provided as agreed for the project.",
      ],
    },
  ],
};

export default function SurveyProgrammingPage() {
  return (
    <ResearchPageLayout
      page={page}
      navigation={navigation}
      label="Data & fieldwork"
      basePath="/data-fieldwork"
    />
  );
}

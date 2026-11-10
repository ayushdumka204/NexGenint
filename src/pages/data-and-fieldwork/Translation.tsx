import ResearchPageLayout, { type ResearchPageData } from "../shared/ResearchPageLayout";
import { navigation } from "./navigation";

export const page: ResearchPageData = {
  slug: "translation-services",
  title: "Translation & Localisation",
  serviceTitle: "Research Translation Services in India",
  tagline: "Making Research Clear and Easy to Understand in Every Language",
  image: "research-document.jpg",
  supportingImages: ["solutions/communication-research.png", "field-data-collection.jpg"],
  intro: [
    "Translation and localisation help people understand research questions and other content in their own language. It is not just about translating words. The original meaning, context and intent must remain the same so that people can understand the questions and respond correctly.",
    "NexGen supports the translation and cultural adaptation of survey instruments across our nationwide [PAN-India fieldwork network](/company/pan-india-network).",
  ],
  sections: [
    {
      title: "Why Translation & Localisation Are Important",
      items: [
        "Clear language helps people understand what is being asked. Poor translation can change the meaning of a question and affect the quality of responses.",
        "Good translation helps to:",
        "Make questionnaires easy to understand.",
        "Keep the meaning of questions and response options consistent.",
        "Use words and expressions that are familiar to local audiences.",
        "Reduce confusion among survey respondents.",
        "Maintain consistency across multi-lingual datasets for audited [quantitative data collection](/quantitative-research).",
      ],
    },
    {
      title: "What We Translate",
      items: [
        "Questionnaires and survey instruments",
        "Discussion guides and field stimuli aligned with [qualitative interview transcription](/transcription-services)",
        "Research briefs and participant materials",
        "Business reports and presentations",
        "Marketing and communication content",
        "Regional-language research materials",
      ],
    },
    {
      title: "How NexGen Handles Translation",
      items: [
        "NexGen follows a review process to make sure translated content is clear and keeps the original meaning.",
        "Understand the purpose: We review the content, target audience and context before starting.",
        "Translate the content: We translate the material while keeping its original meaning and intent.",
        "Review language and wording: We check terminology, tone and whether the content is easy for the audience to understand.",
        "Resolve unclear points: We discuss any unclear wording with the client or research team.",
        "Deliver the final version: We provide the translated content in the agreed format.",
      ],
    },
    {
      title: "Research-Specific Review",
      items: [
        "For research projects, translation also needs to maintain consistency in concepts, rating scales and response options. NexGen can include back-translation or an additional language review when required by the project.",
      ],
    },
  ],
};

export default function TranslationPage() {
  return (
    <ResearchPageLayout
      page={page}
      navigation={navigation}
      label="Data & fieldwork"
      basePath="/data-fieldwork"
    />
  );
}

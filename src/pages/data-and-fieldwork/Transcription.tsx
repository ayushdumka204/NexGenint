import ResearchPageLayout, { type ResearchPageData } from "../shared/ResearchPageLayout";
import { navigation } from "./navigation";

export const page: ResearchPageData = {
  slug: "transcription-services",
  title: "Transcription Services",
  serviceTitle: "Research Transcription Services in India",
  tagline: "Turning Research Recordings into Clear Written Records",
  image: "field-interview.jpg",
  supportingImages: ["field-data-collection.jpg", "field-recruitment.jpg"],
  intro: [
    "Transcription is the process of converting audio or video recordings into written text. Research interviews and group discussions often contain useful details, opinions and experiences. A written transcript helps keep this information available for review, analysis and reporting.",
    "NexGen provides verbatim transcription support for audio and video recordings to power deep [qualitative research services](/qualitative-research).",
  ],
  sections: [
    {
      title: "Why Transcription Is Important",
      items: [
        "Recordings can contain important details that may be difficult to capture through notes alone. Transcripts make it easier for research teams to review conversations and refer to what participants have said.",
        "Transcription helps to:",
        "Keep a written record of interviews and discussions.",
        "Review participant responses in detail.",
        "Identify common views, opinions and feedback.",
        "Support research analysis and report preparation.",
        "Refer back to specific responses when required.",
      ],
    },
    {
      title: "What We Transcribe",
      items: [
        "Multi-speaker recordings from [in-depth interviews IDI](/in-depth-interview) and qualitative focus groups",
        "Key informant and expert interviews",
        "Customer and stakeholder calls",
        "Community and beneficiary discussions",
        "Meetings, training sessions and webinars",
        "Recordings in English, Hindi, Hinglish and agreed regional languages, subject to resource availability",
      ],
    },
    {
      title: "How NexGen Handles Transcription",
      items: [
        "NexGen follows a clear process to prepare transcripts from research recordings.",
        "Receive the recordings: Files are shared through an agreed secure channel.",
        "Confirm requirements: We confirm language requirements directly with our [research translation services](/translation-services) team, detailing formatting and delivery timeline.",
        "Prepare the transcript: The audio or video recording is converted into written text.",
        "Review the transcript: We check completeness, speaker identification and formatting.",
        "Deliver the files: The final transcript is shared in the agreed format.",
      ],
    },
    {
      title: "Confidentiality",
      items: [
        "NexGen handles recordings and transcripts according to the confidentiality and data-handling requirements agreed for each project. If required, identifying details can be removed from the transcripts.",
      ],
    },
  ],
};

export default function TranscriptionPage() {
  return (
    <ResearchPageLayout
      page={page}
      navigation={navigation}
      label="Data & fieldwork"
      basePath="/data-fieldwork"
    />
  );
}

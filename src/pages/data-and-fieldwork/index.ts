import type { ComponentType } from "react";
import DataCollectionPage from "./DataCollection";
import RecruitmentPage from "./Recruitment";
import SurveyProgrammingPage from "./SurveyProgramming";
import TranslationPage from "./Translation";
import TranscriptionPage from "./Transcription";
import DataProcessingPage from "./DataProcessing";

export const dataFieldworkPageRegistry: Record<string, ComponentType> = {
  "data-collection": DataCollectionPage,
  "data-collection-services": DataCollectionPage,
  recruitment: RecruitmentPage,
  "recruitment-services": RecruitmentPage,
  "respondent-recruitment": RecruitmentPage,
  "survey-programming": SurveyProgrammingPage,
  translation: TranslationPage,
  "translation-services": TranslationPage,
  transcription: TranscriptionPage,
  "transcription-services": TranscriptionPage,
  "data-processing": DataProcessingPage,
  "data-processing-services": DataProcessingPage,
};

import ResearchPageLayout, { type ResearchPageData } from "../shared/ResearchPageLayout";
import { navigation } from "./navigation";

export const page: ResearchPageData = {
  slug: "data-processing-services",
  title: "Data Processing, Coding & Tabulation",
  serviceTitle: "Market Research Data Processing Services in India",
  tagline: "Preparing Raw Research Data for Analysis",
  image: "research-document.jpg",
  supportingImages: ["field-recruitment.jpg", "research/workshop.jpg"],
  intro: [
    "Data processing is the process of checking, cleaning and organising research data before analysis. Survey responses and other research information may contain missing entries, inconsistent answers or text responses that need to be grouped and coded.",
    "NexGen provides data processing, coding and tabulation services for accurate, analysis-ready datasets from [quantitative data collection](/data-collection-services).",
  ],
  sections: [
    {
      title: "Why Data Processing, Coding & Tabulation Are Important",
      items: [
        "Raw data needs to be checked and organised before it can be used to draw conclusions. Errors, duplicate entries or inconsistent responses can affect the quality of research findings.",
        "Proper data processing helps to:",
        "Identify missing, duplicate or inconsistent responses.",
        "Keep data in a clear and consistent format.",
        "Group open-ended answers into useful categories.",
        "Make it easier to compare responses across groups.",
        "Prepare accurate tables and cross-tabs validated under the [FactCheck quality framework](/company/quality).",
      ],
    },
    {
      title: "Our Services",
      items: [
        "Data checking and cleaning",
        "Duplicate and outlier review based on agreed rules",
        "Open-ended response coding",
        "Code-frame development and coding",
        "Variable naming and value labelling",
        "Data formatting and file preparation",
        "Frequency tables and cross-tabulations",
        "Charting and tabulation support",
      ],
    },
    {
      title: "How NexGen Processes Research Data",
      items: [
        "NexGen follows an agreed process to check, organise and prepare research data.",
        "Review the data: We audit questionnaire logic directly with our [survey programming services](/data-fieldwork/survey-programming) team and review project requirements.",
        "Set processing rules: We agree on data cleaning and exclusion rules before processing.",
        "Check and code responses: We check completeness and consistency and code responses where required.",
        "Process and tabulate: We organise the data and prepare frequency tables and cross-tabulations.",
        "Quality review: We check the processed data and resolve any queries.",
        "Deliver the outputs: We share the final files and supporting documents in the agreed format.",
      ],
    },
    {
      title: "Deliverables",
      items: [
        "NexGen provides clean Excel or other agreed datasets, code frames, tabulations, processing notes and files ready for analysis. SPSS and other output formats can also be agreed at the start of the project.",
      ],
    },
  ],
};

export default function DataProcessingPage() {
  return (
    <ResearchPageLayout
      page={page}
      navigation={navigation}
      label="Data & fieldwork"
      basePath="/data-fieldwork"
    />
  );
}

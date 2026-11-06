import ResearchPageLayout, { type ResearchPageData } from "../shared/ResearchPageLayout";
import { navigation } from "./navigation";

export const page: ResearchPageData = {
  slug: "education-research",
  title: "Education & Academic Research",
  serviceTitle: "Education Market Research Services in India",
  tagline: "Understand Students, Institutions and Education Needs.",
  image: "academic.png",
  supportingImages: ["research/workshop.jpg", "research-document.jpg"],
  intro: [
    "Education research helps schools, colleges, universities and other education organisations understand students, parents, teachers and the education sector. It collects information about learning experiences, course choices, institutional preferences and education-related needs.",
    "NexGen supports educational institutions, academic researchers and organisations with verified [academic research services](/solutions/academic-research) in India and international markets, with 100+ colleges and universities supported worldwide.",
  ],
  sections: [
    {
      title: "Why Is Education Research Important?",
      items: [
        "Students and parents consider many factors when choosing an educational institution or course. These may include fees, course options, teaching quality, location, facilities, career opportunities and overall experience.",
        "Education research helps institutions and researchers:",
        "Understand student needs, opinions and expectations.",
        "Study how students and parents choose courses and institutions.",
        "Measure student satisfaction and learning experiences.",
        "Understand awareness and preference for educational institutions.",
        "Identify gaps in education services and facilities.",
        "Study views of teachers, faculty and administrators.",
        "Collect data for academic studies and research projects.",
        "Understand demand for new courses and education programmes.",
      ],
    },
    {
      title: "How NexGen Conducts Education & Academic Research",
      items: [
        "NexGen works with educational institutions, students, researchers and other stakeholders to collect and analyse research data. The approach depends on the study objectives, target respondents and type of information required.",
        "Our research services include:",
        "Quantitative Data Collection: Surveys and [quantitative research services](/quantitative-research) to collect structured information from students, parents, and faculty.",
        "Qualitative Data Collection: Interviews and moderated [focus group discussions FGD](/focus-group-discussion) to explore educational experiences in depth.",
        "Academic Surveys: Support for cross-sectional, longitudinal, exploratory and other academic research studies.",
        "Online Surveys: Questionnaire programming and online data collection through suitable survey platforms.",
        "Translation Services: Translation of questionnaires and research material into required languages.",
        "Data Tabulation & Analysis: Organising collected information, preparing tables and analysing research findings.",
        "Our team works with the research objectives and questionnaire shared by the client. We identify suitable respondents, plan data collection, conduct fieldwork or online surveys and process the collected information.",
        "NexGen also follows its FactCheck quality process, which includes interviewer training, questionnaire pilots, data checks and validation.",
      ],
    },
    {
      title: "Key Research Areas",
      items: [
        "Student and parent decision-making",
        "Institution awareness, image and preference",
        "Course and career choice research",
        "Student satisfaction and campus experience",
        "Teaching and learning experiences",
        "Online and digital education",
        "Faculty and institutional stakeholder research",
        "Education market assessment",
        "Academic primary data collection",
      ],
    },
    {
      title: "Who We Work With",
      items: [
        "Schools and colleges",
        "100+ colleges and universities supported globally",
        "Coaching and training organisations",
        "EdTech companies",
        "Education service providers",
        "Academic researchers and research scholars",
        "Government and public institutions",
      ],
    },
    {
      title: "Need Education or Academic Research?",
      items: [
        "Contact NexGen to discuss your education research or academic data collection requirements. We can help plan and carry out research based on your study objectives and target respondents. Connect us today- Link for academic research website.",
      ],
    },
  ],
};

export default function EducationPage() {
  return (
    <ResearchPageLayout
      page={page}
      navigation={navigation}
      label="Industry expertise"
      basePath="/industries"
    />
  );
}

import ResearchPageLayout, { type ResearchPageData } from "../shared/ResearchPageLayout";
import { navigation } from "./navigation";

export const page: ResearchPageData = {
  slug: "technology-market-research",
  title: "Technology & Digital",
  serviceTitle: "Technology Market Research Services in India",
  tagline: "Understand Technology Users, Buyers and Their Needs.",
  image: "research-document.jpg",
  supportingImages: ["bfsi-fintech.jpg", "research/workshop.jpg"],
  intro: [
    "Technology and digital research helps businesses understand how people choose, use and experience technology products and services. It covers software, SaaS platforms, IT services, mobile apps and other digital solutions.",
    "The research helps companies evaluate onboarding, customer demand, and product viability via prototype [product testing research](/product-and-innovation-research).",
  ],
  sections: [
    {
      title: "Why Technology & Digital Research Is Important",
      items: [
        "Technology changes quickly, and customer expectations change with it. Research helps businesses:",
        "Understand market demand and customer needs",
        "Identify the right audience for technology products",
        "Study buying decisions and competitor offerings",
        "Understand why users adopt or avoid new technology",
        "Identify problems in product design and usability",
        "Measure customer satisfaction and user experience",
        "Understand pricing and subscription preferences",
        "Identify reasons for customer drop-off and churn",
      ],
    },
    {
      title: "How NexGen Conducts Technology Research",
      items: [
        "NexGen works with technology companies to understand buyers, users, administrators and decision-makers. Depending on the project, we use surveys, one-to-one interviews, group discussions, usability research and secondary research.",
        "Our key research areas include:",
        "Market Research: Market demand, industry trends and competitor analysis.",
        "B2B Technology Research: Enterprise software and IT buying journeys evaluated through specialized [B2B decision maker research](/b2b-market-research-company).",
        "User Research: User expectations, behaviour and technology adoption.",
        "Product & Usability Research: Product feedback, ease of use and user experience.",
        "Customer Experience Research: Onboarding, satisfaction, service experience and customer retention.",
        "Pricing Research: Subscription preferences, pricing models and product packages.",
        "Digital Research: Website, app experience, and developer feedback captured through secure [CAWI online surveys](/cawi).",
        "We define the research objectives, identify suitable respondents, collect information and analyse the findings. This helps technology businesses understand user needs and make better product and business decisions.",
      ],
    },
    {
      title: "Who We Work With",
      items: [
        "Technology and IT companies",
        "SaaS providers",
        "Digital platforms and applications",
        "Start-ups",
        "Enterprise solution providers",
        "IT services firms",
        "Technology-enabled businesses",
      ],
    },
    {
      title: "Need Technology Market Research Support?",
      items: ["Contact NexGen to discuss your technology, SaaS or digital research requirements."],
    },
  ],
};

export default function TechnologyPage() {
  return (
    <ResearchPageLayout
      page={page}
      navigation={navigation}
      label="Industry expertise"
      basePath="/industries"
    />
  );
}

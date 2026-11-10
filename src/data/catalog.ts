import type {
  ContentEntry,
  ContentKind,
  ContentRelationships,
} from "@/types/content"

type Seed = Omit<ContentEntry, "kind" | "path" | "eyebrow" | "relationships"> & {
  relationships?: ContentRelationships
}

const createCollection = (
  kind: ContentKind,
  base: string,
  eyebrow: string,
  seeds: Seed[],
): ContentEntry[] =>
  seeds.map((seed) => ({
    ...seed,
    kind,
    eyebrow,
    path: canonicalPath(kind, seed.slug, base),
    relationships: seed.relationships ?? {},
  }))

const canonicalPath = (kind: ContentKind, slug: string, base: string) => {
  const paths: Partial<Record<ContentKind, Record<string, string>>> = {
    solution: {
      "consumer-insights": "/consumer-insights-research",
      "brand-research": "/brand-research",
      "communication-research": "/communication-research",
      "product-innovation": "/product-and-innovation-research",
      "market-assessment": "/feasibility-study-and-market-assessment",
      "customer-experience": "/customer-experience",
      pricing: "/pricing-research",
      b2b: "/b2b-market-research-company",
      "retail-shopper": "/retail-shopper",
      census: "/census-mapping-services",
      "social-research": "/social-research",
      "startup-market-research": "/startup-market-research",
    },
    methodology: {
      quantitative: "/quantitative-research",
      qualitative: "/qualitative-research",
      "mixed-methods": "/mixed-methods-research",
      "capi-f2f": "/capi-f2f",
      cati: "/cati",
      cawi: "/cawi",
      fgd: "/focus-group-discussion",
      idi: "/in-depth-interview",
      ethnography: "/ethnography-research",
      clt: "/central-location-test",
      ihut: "/ihut",
      "mystery-shopping": "/mystery-shopping",
      secondary: "/secondary-market-research",
    },
    industry: {
      fmcg: "/fmcg-market-research",
      healthcare: "/healthcare-market-research",
      automotive: "/automobile-market-research",
      automobile: "/automobile-market-research",
      bfsi: "/bfsi-market-research",
      "retail-ecommerce": "/retail-ecommerce-market-research",
      technology: "/technology-market-research",
      "consumer-durables": "/consumer-durables-research",
      education: "/industries/education-research",
      "manufacturing-b2b": "/manufacturing-research",
      agriculture: "/agriculture-research",
      "real-estate": "/real-estate-research",
      hospitality: "/hospitality-research",
      "public-sector": "/public-sector-research",
    },
    fieldwork: {
      "data-collection": "/data-collection-services",
      recruitment: "/recruitment-services",
      "survey-programming": "/data-fieldwork/survey-programming",
      translation: "/translation-services",
      transcription: "/transcription-services",
      "data-processing": "/data-processing-services",
    },
    insight: {
      "understanding-the-new-indian-consumer":
        "/insights/understanding-the-new-indian-consumer",
      "b2b-hard-to-reach-decision-makers":
        "/insights/b2b-hard-to-reach-decision-makers",
    },
    report: { "market-entry-research": "/reports/market-entry-research" },
    "case-study": {
      "healthcare-research-in-action":
        "/success-stories/healthcare-research-in-action",
    },
    guide: {
      "choosing-a-research-methodology":
        "/research-guides/choosing-a-research-methodology",
      "planning-academic-research":
        "/research-guides/planning-academic-research",
    },
  }
  return paths[kind]?.[slug] ?? `${base}/${slug}`
}

export const solutions = createCollection(
  "solution",
  "/solutions",
  "Business solutions",
  [
    {
      slug: "consumer-insights",
      title: "Consumer Insights",
      theme: "Understand people",
      description:
        "Understand needs, behaviours, motivations, attitudes, aspirations and decisions across the consumer journey.",
      image: "/images/solutions/consumer-insights.png",
      journey: [
        "Need",
        "Consideration",
        "Choice",
        "Purchase",
        "Usage",
        "Loyalty",
      ],
      capabilities: [
        "Attitude & Usage",
        "Needs & Motivation",
        "Consumer Segmentation",
        "Purchase Journey",
        "Behavioural Drivers",
        "Lifestyle & Aspiration",
        "Customer Personas",
        "Trend Research",
      ],
      questions: [
        "What is driving behaviour?",
        "Where is the unmet need?",
        "How does context change choice?",
        "Which audiences matter most?",
      ],
      relationships: {
        methodologies: ["qualitative", "quantitative", "mixed-methods"],
        industries: ["fmcg", "healthcare", "retail-ecommerce"],
        insights: ["understanding-the-new-indian-consumer"],
      },
    },
    {
      slug: "brand-research",
      title: "Brand Research",
      theme: "Understand perception",
      description:
        "Understand how a brand lives in people’s minds, how it compares and how perception becomes preference.",
      image: "/images/solutions/brand-research.png",
      journey: [
        "Awareness",
        "Associations",
        "Perception",
        "Positioning",
        "Preference",
      ],
      capabilities: [
        "Brand Awareness & Recall",
        "Brand Equity",
        "Brand Image",
        "Brand Positioning",
        "Competitive Benchmarking",
        "Brand Tracking",
        "Brand Architecture",
        "Repositioning",
      ],
      questions: [
        "What is the brand known for?",
        "How is it different?",
        "What shapes preference?",
        "Where is positioning unclear?",
      ],
      relationships: {
        methodologies: ["quantitative", "qualitative"],
        industries: ["fmcg", "automotive", "bfsi"],
      },
    },
    {
      slug: "communication-research",
      title: "Communication Research",
      theme: "Understand whether communication works",
      description:
        "Evaluate whether messages are noticed, understood, remembered and capable of changing response or action.",
      image: "/images/solutions/communication-research.png",
      journey: ["Message", "Exposure", "Interpretation", "Response", "Action"],
      capabilities: [
        "Concept Evaluation",
        "Copy Testing",
        "Message Testing",
        "Recall",
        "Pre/Post Measurement",
        "Communication Effectiveness",
      ],
      questions: [
        "Is the message understood?",
        "What is remembered?",
        "How does it change perception?",
        "What response does it create?",
      ],
      relationships: {
        methodologies: ["fgd", "idi", "quantitative"],
        industries: ["fmcg", "healthcare"],
      },
    },
    {
      slug: "product-innovation",
      title: "Product & Innovation",
      theme: "Turn ideas into better products",
      description:
        "Bring consumer evidence into innovation from early ideas and concepts through launch and post-launch learning.",
      image: "/images/consumer.png",
      journey: [
        "Idea",
        "Concept",
        "Testing",
        "Refinement",
        "Launch",
        "Learning",
      ],
      capabilities: [
        "Idea Screening",
        "Concept Testing",
        "Prototype Evaluation",
        "Product Testing",
        "Packaging Research",
        "Feature Prioritisation",
        "Usability",
        "Post-Launch Evaluation",
      ],
      questions: [
        "Does the idea solve a real need?",
        "What should be refined?",
        "Which features matter?",
        "Is the concept ready to progress?",
      ],
      relationships: {
        methodologies: ["clt", "ihut", "qualitative"],
        industries: ["fmcg", "technology", "consumer-durables"],
      },
    },
    {
      slug: "market-assessment",
      title: "Market Assessment",
      theme: "Find opportunity",
      description:
        "Build an evidence-led view of market structure, demand, competition, channels and commercial potential.",
      image: "/images/solutions/market-assessment.png",
      journey: ["Market", "Segments", "Competitors", "Channels", "Opportunity"],
      capabilities: [
        "Market Sizing",
        "Demand Estimation",
        "Competitive Mapping",
        "Customer Segmentation",
        "Channel Assessment",
        "Market Entry",
        "Feasibility",
        "Opportunity Prioritisation",
      ],
      questions: [
        "How is the market structured?",
        "Where is demand emerging?",
        "Who shapes the channel?",
        "Which opportunities deserve priority?",
      ],
      relationships: {
        methodologies: ["secondary-research", "quantitative", "idi"],
        industries: ["manufacturing", "technology", "healthcare"],
        reports: ["market-entry-research"],
      },
    },
    {
      slug: "customer-experience",
      title: "Customer Experience",
      theme: "Understand the journey",
      description:
        "Identify touchpoints, service moments and unmet expectations that create or destroy customer loyalty.",
      image: "/images/solutions/customer-experience.png",
      journey: ["Discovery", "Purchase", "Usage", "Service", "Loyalty"],
      capabilities: [
        "Journey Mapping",
        "Service Quality",
        "Satisfaction",
        "Loyalty & Churn",
        "Touchpoint Evaluation",
        "Mystery Shopping",
        "Voice of Customer",
      ],
      questions: [
        "Where does the experience break?",
        "Which moments create trust?",
        "What drives loyalty?",
        "What should be improved first?",
      ],
      relationships: {
        methodologies: ["mystery-shopping", "idi", "quantitative"],
        industries: ["bfsi", "retail-ecommerce", "hospitality"],
      },
    },
    {
      slug: "pricing",
      title: "Pricing Research",
      theme: "Understand value + price",
      description:
        "Explore value perception, price sensitivity, willingness to pay, choice and the trade-offs people make.",
      image: "/images/consumer.png",
      journey: ["Need", "Value", "Trade-off", "Price", "Choice"],
      capabilities: [
        "Price Sensitivity",
        "Value Perception",
        "Willingness to Pay",
        "Van Westendorp",
        "Conjoint",
        "Competitive Pricing",
      ],
      questions: [
        "How is value perceived?",
        "Which trade-offs shape choice?",
        "How sensitive is demand?",
        "What role does context play?",
      ],
      relationships: {
        methodologies: ["quantitative", "cawi", "clt"],
        industries: ["fmcg", "technology", "consumer-durables"],
      },
    },
    {
      slug: "b2b",
      title: "B2B Research",
      theme: "Understand complex decision ecosystems",
      description:
        "Reach professional audiences and understand organisational buying, stakeholder influence and value chains.",
      image: "/images/solutions/b2b-research.png",
      journey: [
        "OEM",
        "Distributor",
        "Dealer",
        "Institution",
        "Decision maker",
      ],
      capabilities: [
        "Market Opportunity",
        "Buyer Journey",
        "Decision-Maker Research",
        "Expert Interviews",
        "Competitive Intelligence",
        "Channel Research",
        "Distributor Studies",
      ],
      questions: [
        "Who influences the decision?",
        "How is a vendor selected?",
        "Where does channel power sit?",
        "What creates organisational trust?",
      ],
      relationships: {
        methodologies: ["idi", "cati", "secondary-research"],
        industries: ["manufacturing-b2b", "healthcare", "technology"],
        insights: ["b2b-hard-to-reach-decision-makers"],
      },
    },
    {
      slug: "retail-shopper",
      title: "Retail & Shopper",
      theme: "Understand shopping behaviour",
      description:
        "Understand what happens where purchase decisions are made across store, shelf and digital commerce.",
      image: "/images/solutions/retail-shopper.png",
      journey: ["Mission", "Store", "Shelf", "Choice", "Purchase"],
      capabilities: [
        "Shopper Journey",
        "Retail Audits",
        "Distribution",
        "Display Audit",
        "Store Experience",
        "Mystery Shopping",
      ],
      questions: [
        "What brings the shopper into category?",
        "How does shelf context affect choice?",
        "What is visible or missed?",
        "How do channels differ?",
      ],
      relationships: {
        methodologies: ["ethnography", "mystery-shopping", "capi-f2f"],
        industries: ["fmcg", "retail-ecommerce"],
      },
    },
    {
      slug: "census",
      title: "Census and Universe Mapping",
      theme: "Map the market universe",
      description:
        "Map and list the complete shop or outlet universe relevant to a category, product or research objective.",
      image: "/images/solutions/census-universe-mapping.jpeg",
      journey: ["Define", "Map", "List", "Validate", "Structure"],
      capabilities: [
        "Outlet Mapping",
        "Retail Listing",
        "Universe Definition",
        "Classification",
        "Geographic Validation",
        "Database Creation",
      ],
      questions: [
        "What outlets form the universe?",
        "How are they distributed?",
        "How should outlets be classified?",
        "What requires validation?",
      ],
      relationships: {
        methodologies: ["capi-f2f"],
        industries: ["fmcg", "retail-ecommerce"],
        reports: ["market-entry-research"],
      },
    },
    {
      slug: "social-research",
      title: "Social Research",
      theme: "Community + impact",
      description:
        "Capture community experience with methodological rigour and field sensitivity to support programme improvement.",
      image: "/images/solutions/social-research.png",
      journey: ["Community", "Behaviour", "Access", "Experience", "Outcomes"],
      capabilities: [
        "Baseline Studies",
        "Endline Studies",
        "Monitoring & Evaluation",
        "Impact Assessment",
        "KAP Studies",
        "Beneficiary Research",
        "Programme Evaluation",
      ],
      questions: [
        "What is the lived experience?",
        "Who has access?",
        "Which barriers persist?",
        "What evidence supports improvement?",
      ],
      relationships: {
        methodologies: ["capi-f2f", "qualitative", "mixed-methods"],
        industries: ["public-sector"],
      },
    },
    {
      slug: "startup-market-research",
      title: "Start-up Research",
      theme: "De-risk decisions & accelerate PMF",
      description:
        "NexGen provides start-up research including market analysis, competitor research, feasibility studies, and growth insights.",
      image: "/images/research-document.jpg",
      journey: [
        "Problem Validation",
        "TAM / Opportunity",
        "Concept & MVP",
        "Pricing & Unit Economics",
        "Go-To-Market",
        "Scale & Retention",
      ],
      capabilities: [
        "TAM/SAM/SOM Market Sizing",
        "Product-Market Fit (PMF) Testing",
        "Early Adopter & Persona Discovery",
        "Competitor Intelligence & Moat Mapping",
        "Willingness-to-Pay & Pricing Elasticity",
        "Prototype & Usability Validation",
        "Channel & Go-To-Market Testing",
        "Pitch Deck & Investor Data Validation",
      ],
      questions: [
        "Is the problem painful enough that customers will pay?",
        "What is the realistic addressable market size (TAM/SAM/SOM)?",
        "How do target personas solve this problem today?",
        "What pricing model maximizes adoption and unit economics?",
      ],
      relationships: {
        methodologies: ["idi", "fgd", "cawi", "ihut", "quantitative"],
        industries: ["technology", "retail-ecommerce", "healthcare", "fmcg"],
      },
    },
    {
      slug: "academic-research",
      title: "Academic Research",
      theme: "Scholarly Rigor & Fieldwork",
      description:
        "NexGen provides reliable academic research including primary data collection, university surveys, longitudinal tracking, and SPSS/Stata analysis for scholars and institutions.",
      image: "/images/academic.png",
      journey: [
        "Research Objectives",
        "Instrument Review",
        "Sampling Quotas & Ethics",
        "Field Execution",
        "Multi-Tier Validation",
        "SPSS / Analysis Datasets",
      ],
      capabilities: [
        "PhD Scholar Primary Data Collection",
        "Faculty & University Survey Execution",
        "Longitudinal Cohort Studies",
        "Experimental & RCT Field Support",
        "Multi-Wave Survey Research",
        "SPSS / Stata / Excel Datasets",
        "Local-Language Translation & IDIs",
        "DPDP Act Ethical Research Standards",
      ],
      questions: [
        "How do we recruit authenticated respondents matching scholarly quotas?",
        "How is sampling integrity maintained across multi-wave studies?",
        "Are field survey instruments validated in vernacular dialects?",
        "How do we prepare clean, peer-review ready statistical datasets?",
      ],
      relationships: {
        methodologies: ["quantitative", "qualitative", "mixed-methods", "capi-f2f"],
        industries: ["education"],
      },
    },
  ],
)

export const methodologies = createCollection(
  "methodology",
  "/methodologies",
  "Research methodologies",
  [
    [
      "quantitative",
      "Quantitative Research",
      "Scale + measurement",
      "Measure behaviours, attitudes and market signals with structured collection, validation and analysis.",
      "/images/fieldwork-context.jpg",
      ["Question", "Respondents", "Measurement", "Data", "Analysis", "Insight"],
    ],
    [
      "qualitative",
      "Qualitative Research",
      "Human conversation",
      "Explore meaning, language, context and motivation through conversation and observation.",
      "/images/group-discussion.png",
      ["Observation", "Conversation", "Interpretation", "Insight"],
    ],
    [
      "mixed-methods",
      "Mixed Methods",
      "Depth + scale",
      "Connect human depth with structured measurement and triangulated understanding.",
      "/images/conversation.png",
      ["Explore", "Validate", "Measure", "Integrate", "Decide"],
    ],
    [
      "capi-f2f",
      "CAPI / F2F",
      "Field execution",
      "Structured face-to-face data collection supported by digital instruments and field controls.",
      "/images/field-data-collection.jpg",
      ["Programme", "Brief", "Interview", "Monitor", "Validate"],
    ],
    [
      "cati",
      "CATI",
      "Structured remote collection",
      "Interviewer-led telephone research with consistent instruments and active supervision.",
      "/images/research/workshop.jpg",
      ["Sample", "Call", "Interview", "Monitor", "Validate"],
    ],
    [
      "cawi",
      "CAWI",
      "Digital research",
      "Self-completion online surveys designed around respondent experience and data quality.",
      "/images/academic.png",
      ["Invite", "Respond", "Route", "Complete", "Validate"],
    ],
    [
      "fgd",
      "Focus Group Discussions",
      "Group conversation",
      "Moderator-led group discussion that reveals language, interaction, agreement and tension.",
      "/images/group-discussion.png",
      ["Recruit", "Moderate", "Discuss", "Observe", "Interpret"],
    ],
    [
      "idi",
      "In-Depth Interviews",
      "Deep individual understanding",
      "One-to-one conversation for sensitive, expert or deeply contextual understanding.",
      "/images/field-interview.jpg",
      ["Recruit", "Build rapport", "Explore", "Probe", "Interpret"],
    ],
    [
      "ethnography",
      "Ethnography",
      "People in context",
      "Observe people in homes, work, shopping and everyday environments.",
      "/images/conversation.png",
      ["Context", "Observe", "Document", "Interpret", "Insight"],
    ],
    [
      "clt",
      "CLT",
      "Controlled evaluation",
      "Test products, concepts or stimuli in a consistent central environment.",
      "/images/research/workshop.jpg",
      ["Recruit", "Expose", "Evaluate", "Compare", "Analyse"],
    ],
    [
      "ihut",
      "IHUT",
      "Real-world product use",
      "Understand product experience over time in the respondent’s natural environment.",
      "/images/consumer.png",
      ["Place", "Use", "Record", "Follow up", "Evaluate"],
    ],
    [
      "mystery-shopping",
      "Mystery Shopping",
      "Experience verification",
      "Observe service and compliance through structured, real-world customer scenarios.",
      "/images/shopper.png",
      ["Scenario", "Visit", "Observe", "Record", "Improve"],
    ],
    [
      "secondary-research",
      "Secondary Research",
      "Existing evidence",
      "Build context through credible existing sources, structured synthesis and gap identification.",
      "/images/academic.png",
      ["Question", "Source", "Review", "Synthesis", "Gap"],
    ],
  ].map(([slug, title, theme, description, image, journey]) => ({
    slug: slug as string,
    title: title as string,
    theme: theme as string,
    description: description as string,
    image: image as string,
    journey: journey as string[],
    capabilities: [
      "Objective fit",
      "Audience and sample logic",
      "Instrument design",
      "Execution protocol",
      "Quality control",
      "Analysis framework",
    ],
    questions: [
      "What is it?",
      "When should it be used?",
      "How is it executed?",
      "What evidence does it create?",
    ],
    relationships: {
      solutions: ["consumer-insights", "market-assessment"],
      industries: ["healthcare", "fmcg"],
      guides: ["choosing-a-research-methodology"],
    },
  })),
)

export const industries = createCollection(
  "industry",
  "/industries",
  "Industry expertise",
  [
    [
      "fmcg",
      "FMCG",
      "Consumer + shelf",
      "/images/consumer.png",
      ["Need", "Category", "Shelf", "Choice", "Usage"],
    ],
    [
      "healthcare",
      "Healthcare",
      "Stakeholder ecosystem",
      "/images/healthcare.jpg",
      [
        "Patient",
        "Caregiver",
        "HCP",
        "Pharmacy",
        "Hospital",
        "Payer",
        "Manufacturer",
      ],
    ],
    [
      "automotive",
      "Automobile",
      "Ownership journey",
      "/images/automobile.png",
      [
        "Awareness",
        "Consideration",
        "Purchase",
        "Ownership",
        "Service",
        "Advocacy",
      ],
    ],
    [
      "bfsi",
      "BFSI",
      "Financial decision",
      "/images/bfsi.jpg",
      ["Need", "Trust", "Consideration", "Decision", "Usage", "Loyalty"],
    ],
    [
      "retail-ecommerce",
      "Retail & E-commerce",
      "Omnichannel journey",
      "/images/shopper.png",
      ["Store", "Mobile", "Website", "Marketplace", "Delivery", "Loyalty"],
    ],
    [
      "technology",
      "Technology",
      "Digital adoption",
      "/images/research/workshop.jpg",
      ["Awareness", "Trial", "Adoption", "Usage", "Retention"],
    ],
    [
      "consumer-durables",
      "Consumer Durables",
      "Considered purchase",
      "/images/consumer.png",
      ["Need", "Research", "Compare", "Purchase", "Experience"],
    ],
    [
      "education",
      "Education",
      "Learning ecosystem",
      "/images/academic.png",
      ["Learner", "Family", "Institution", "Experience", "Outcome"],
    ],
    [
      "manufacturing-b2b",
      "Manufacturing / B2B",
      "Value chain",
      "/images/automotive.png",
      ["Supplier", "Manufacturer", "Distributor", "Dealer", "Customer"],
    ],
    [
      "agriculture",
      "Agriculture",
      "Rural ecosystem",
      "/images/agriculture.png",
      ["Farmer", "Input supplier", "Dealer", "Field", "Harvest", "Market"],
    ],
    [
      "real-estate",
      "Real Estate",
      "Property decision",
      "/images/research/property.jpg",
      ["Need", "Location", "Evaluation", "Purchase", "Experience"],
    ],
    [
      "hospitality",
      "Hospitality",
      "Guest journey",
      "/images/research/hospitality.jpg",
      ["Discovery", "Booking", "Arrival", "Stay", "Return"],
    ],
    [
      "public-sector",
      "Public Sector",
      "Community + impact",
      "/images/solutions/social-research.png",
      ["Community", "Behaviour", "Access", "Experience", "Outcomes"],
    ],
  ].map(([slug, title, theme, image, journey]) => ({
    slug: slug as string,
    title: title as string,
    theme: theme as string,
    description: `Understand the stakeholders, decisions, channels and market context shaping ${String(title).toLowerCase()}.`,
    image: image as string,
    journey: journey as string[],
    capabilities: [
      "Market Understanding",
      "Stakeholder Research",
      "Brand & Communication",
      "Product & Innovation",
      "Channel Research",
      "Customer Experience",
      "Qualitative Exploration",
      "Quantitative Measurement",
    ],
    questions: [
      "Who shapes the decision?",
      "Where are the unmet needs?",
      "How does context change behaviour?",
      "What evidence is required before action?",
    ],
    relationships: {
      solutions: ["consumer-insights", "market-assessment"],
      methodologies: ["qualitative", "quantitative"],
      caseStudies: [`${slug}-research-in-action`],
      insights: ["understanding-the-new-indian-consumer"],
      reports: ["market-entry-research"],
    },
  })),
)

export const fieldwork = createCollection(
  "fieldwork",
  "/data-fieldwork",
  "Data & fieldwork",
  [
    ["data-collection", "Data Collection", "/images/field-data-collection.jpg"],
    ["recruitment", "Recruitment", "/images/field-recruitment.jpg"],
    ["survey-programming", "Survey Programming", "/images/research-document.jpg"],
    ["translation", "Translation", "/images/solutions/communication-research.png"],
    ["transcription", "Transcription", "/images/field-interview.jpg"],
    ["data-processing", "Data Processing", "/images/research/workshop.jpg"],
  ].map(([slug, title, image]) => ({
    slug,
    title,
    theme: "People + process + technology",
    description: `Reliable ${title.toLowerCase()} supported by defined protocols, centralised management and structured validation.`,
    image: image || "/images/field-data-collection.jpg",
    journey: [
      "Specification",
      "Set-up",
      "Execution",
      "Monitoring",
      "Validation",
      "Delivery",
    ],
    capabilities: [
      "Project specification",
      "Team briefing",
      "Execution protocol",
      "Active monitoring",
      "Quality checks",
      "Structured delivery",
    ],
    questions: [
      "What must be executed?",
      "Who and what is required?",
      "How will quality be monitored?",
      "What is the delivery standard?",
    ],
    relationships: {
      methodologies: ["capi-f2f", "cati", "cawi"],
      industries: ["fmcg", "healthcare", "public-sector"],
    },
  })),
)

export const academic: ContentEntry[] = []

export const resources: ContentEntry[] = []
export const reports: ContentEntry[] = []
export const caseStudies: ContentEntry[] = []
export const guides: ContentEntry[] = []

export const resourceCategories: ContentEntry[] = [
  {
    slug: "success-stories",
    title: "Success Stories",
    theme: "Research in action",
    description:
      "Capability-led research case stories structured around challenge, design, methodology, fieldwork and insight.",
    image: "/images/healthcare.jpg",
    kind: "case-study",
    eyebrow: "Case Studies",
    path: "/resources/success-stories",
    journey: ["Challenge", "Design", "Execution", "Insight", "Impact"],
    capabilities: ["Stakeholder Mapping", "Qualitative Research", "Impact Studies"],
    questions: [
      "How do challenges translate into research?",
      "What does real-world execution look like?",
    ],
    relationships: {},
  },
  {
    slug: "insights",
    title: "Insights",
    theme: "Perspectives & Trends",
    description:
      "Strategic thinking and industry perspectives covering custom market research solutions designed around core commercial decisions.",
    image: "/images/shopper.png",
    kind: "insight",
    eyebrow: "Knowledge Hub",
    path: "/resources/insights",
    journey: ["Observation", "Context", "Analysis", "Perspective"],
    capabilities: ["Consumer Trends", "Market Intelligence", "B2B Dynamics"],
    questions: [
      "What is changing in the market?",
      "Where are the emerging opportunities?",
    ],
    relationships: {},
  },
  {
    slug: "reports",
    title: "Reports",
    theme: "Executive Deliverables",
    description:
      "Illustrative research report structures demonstrating evidence synthesis, executive summaries and strategic implications.",
    image: "/images/research-document.jpg",
    kind: "report",
    eyebrow: "Report Library",
    path: "/resources/reports",
    journey: [
      "Executive Summary",
      "Methodology",
      "Evidence",
      "Strategic Implications",
    ],
    capabilities: [
      "Market Intelligence",
      "Feasibility Frameworks",
      "Reporting Templates",
    ],
    questions: [
      "How is evidence structured?",
      "What do executive deliverables look like?",
    ],
    relationships: {},
  },
  {
    slug: "research-guides",
    title: "Research Guides",
    theme: "Practical Frameworks",
    description:
      "Educational frameworks for selecting appropriate research methodologies and translating commercial questions into structured evidence plans.",
    image: "/images/workshop.jpg",
    kind: "guide",
    eyebrow: "Education & Planning",
    path: "/resources/research-guides",
    journey: ["Question", "Audience", "Evidence", "Method", "Decision"],
    capabilities: [
      "Methodology Selection",
      "Fieldwork Planning",
      "Academic Research",
    ],
    questions: [
      "How to choose the right methodology?",
      "How to plan fieldwork effectively?",
    ],
    relationships: {},
  },
]

export const catalog: ContentEntry[] = [
  ...solutions,
  ...methodologies,
  ...industries,
  ...fieldwork,
  ...academic,
  ...resourceCategories,
]

export const getEntry = (kind: ContentKind, slug: string) =>
  catalog.find((entry) => entry.kind === kind && entry.slug === slug)
export const getEntryByPath = (path: string) =>
  catalog.find((entry) => entry.path === path)

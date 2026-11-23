import type { ContentEntry } from "@/types/content"

export interface PageSeoEntry {
  pageName: string
  path: string
  title: string
  description: string
  keywords: string
}

export const pageSeoCatalog: Record<string, PageSeoEntry> = {
  "/": {
    pageName: "Home Page",
    path: "/",
    title: "Market Research Company in Delhi, India | Customer Research",
    description: "NexGen is a leading market research company delivering consumer insights and data-driven strategies for B2B/B2C growth, feasibility studies, and surveys.",
    keywords: "market research company in Delhi, India, customer research, consumer insights, B2B market research, B2C market research, feasibility studies, market research surveys, NexGen Market Research",
  },
  "/market-research-solution-provider": {
    pageName: "Services Main Page (Solutions)",
    path: "/market-research-solution-provider",
    title: "Market Research Solution Provider | NexGen Market Research",
    description: "Explore expert market research solutions covering consumer insights, brand research, product and pricing research, B2B research, retail and shopper insights, and market assessment.",
    keywords: "market research services, qualitative research, quantitative research, competitor analysis, market surveys, data collection services, B2B research, B2C research, market research consulting, startup research solutions, Academic research solutions",
  },
  "/consumer-insights": {
    pageName: "Consumer Insights / B2C Marketing Research & Consumer Segmentation",
    path: "/consumer-insights",
    title: "Consumer Insights & Segmentation Services | B2C Marketing Research – NexGen",
    description: "Nexgen INT provides B2C marketing research, consumer insights, and consumer segmentation services to understand consumer behavior, market trends, and customer preferences.",
    keywords: "consumer insights research, consumer segmentation services, B2C marketing research services, usage and attitude studies, buyer behavior research, customer profiling India",
  },
  "/brand-research": {
    pageName: "Brand Research & Brand Health Tracking",
    path: "/brand-research",
    title: "Brand Research & Brand Health Tracking Services in India | NexGen",
    description: "Measure brand awareness, brand equity, perception, positioning, and longitudinal brand health tracking with NexGen Market Research services in India.",
    keywords: "brand health tracking, brand research services India, brand equity research, brand awareness study, brand positioning research, competitive brand benchmarking",
  },
  "/communication-research": {
    pageName: "Communication & Advertising Research",
    path: "/communication-research",
    title: "Advertising & Communication Research Services in India | NexGen",
    description: "Evaluate ad effectiveness, creative copy testing, message recall, media channel impact, and campaign ROI with NexGen's advertising and communication research.",
    keywords: "advertising research services, communication research India, ad recall testing, creative copy testing, campaign evaluation research, media effectiveness study",
  },
  "/product-innovation": {
    pageName: "Product Testing and Concept (Product & Innovation Research)",
    path: "/product-innovation",
    title: "Product Testing, Concept Testing & Innovation Research | NexGen",
    description: "Validate new product ideas, concepts, prototypes, packaging, and sensory appeal through IHUT, CLT, and usability research before and after product launch.",
    keywords: "product testing research, concept testing services, product innovation research, prototype evaluation, packaging research, IHUT, CLT testing India, product research",
  },
  "/market-assessment": {
    pageName: "Feasibility & Market Entry (Market Assessment)",
    path: "/market-assessment",
    title: "Market Entry Reports and Consulting Support",
    description: "NexGen provides feasibility study and market entry reports with in-depth analysis and consulting support for informed business decisions.",
    keywords: "feasibility and market entry reports, market assessment services, market sizing analysis, competitor analysis, market entry consulting, start-up research, feasibility study",
  },
  "/customer-experience": {
    pageName: "Customer Experience",
    path: "/customer-experience",
    title: "Customer Experience & Satisfaction Research Services | NexGen",
    description: "Measure CSAT, Net Promoter Score (NPS), customer effort, journey touchpoints, and retention drivers with NexGen's customer experience research solutions.",
    keywords: "customer experience research, customer experience research services, customer satisfaction CSAT study, Net Promoter Score NPS research, Voice of Customer VoC, customer journey mapping",
  },
  "/pricing": {
    pageName: "Pricing Research",
    path: "/pricing",
    title: "Pricing research services in India | NexGen",
    description: "Optimize product pricing, price sensitivity, pack-price architecture, and promotional strategy with NexGen's pricing research services in India.",
    keywords: "pricing research services India, price sensitivity analysis, price-pack architecture research, competitive price benchmarking",
  },
  "/b2b": {
    pageName: "B2B Marketing Research",
    path: "/b2b",
    title: "B2B Market Research company in india | NexGen",
    description: "Nexgen delivers b2b market research services with market insights, competitor analysis, surveys, and business growth strategies.",
    keywords: "b2b marketing research services, b2b market research India, cxo decision maker interviews, dealer distributor research, industrial market research, vendor procurement study, b2b market research company",
  },
  "/startup-market-research": {
    pageName: "Start-up Research",
    path: "/startup-market-research",
    title: "Startup market research service provider company in India | Nexgen",
    description: "Nexgen provides market analysis, competitor research, feasibility studies, and growth insights for the startups.",
    keywords: "start-up research services, startup market research, competitor research, feasibility studies, business growth insights",
  },
  "/retail-shopper": {
    pageName: "Retail & Shopper Research",
    path: "/retail-shopper",
    title: "Retail Shopper Research Services in India | Shopper Behaviour & Insights – NexGen",
    description: "Understand what your shopper really does in the store. NexGen tracks shopper journey, purchase behaviour and decision-making across India.",
    keywords: "retail shopper research India, shopper behaviour insights, retail audits, shelf visibility audit, in-store observation, point of sale research",
  },
  "/census": {
    pageName: "Retail Census & Universe Mapping",
    path: "/census",
    title: "Census and Universe Mapping Services in India | NexGen",
    description: "Identify, list, and map eligible households, retail outlets, kirana stores, businesses, and institutions across India with verified census mapping.",
    keywords: "retail census India, universe mapping services, outlet listing survey, household census data collection, GIS location validation, establishment mapping, retail census, retail census services",
  },
  "/social-research": {
    pageName: "Social-Research",
    path: "/social-research",
    title: "Social Research & Socio Economic Research Company",
    description: "NexGen provides social and socio-economic research services to help businesses understand consumer behavior and market trends.",
    keywords: "social research company India, socio economic research, baseline midline endline studies, CSR impact assessment, KAP studies, rural development research, social research services",
  },
  "/academic-research": {
    pageName: "Academic Research",
    path: "/academic-research",
    title: "Academic Research Services | Nexgen",
    description: "Get reliable academic research from Nexgen including data collection, surveys, analysis, and research assistance services.",
    keywords: "academic research services, PhD scholar data collection, university survey support, longitudinal academic studies, academic research , academic research services provider, , academic research company",
  },
  "/industries": {
    pageName: "Industries Main Page",
    path: "/industries",
    title: "Industries We Serve | Sector Market Research Services – NexGen",
    description: "Healthcare & Pharma | Technology and IT | Manufacturing | Automobile | Education | FMCG and Retail | Financial Services | Real Estate | D2C",
    keywords: "healthcare and pharma research, technology and IT market research, manufacturing B2B research, automobile research, education research, FMCG and retail research, financial services BFSI, real estate research, D2C market research",
  },
  "/fmcg-market-research": {
    pageName: "FMCG & Consumer Goods Industry",
    path: "/fmcg-market-research",
    title: "FMCG Market Research Services in India | Consumer Goods – NexGen",
    description: "Understand FMCG consumers, brand preferences, product testing, pack-price architecture, and retail shopper behavior across India.",
    keywords: "FMCG market research India, consumer goods research, food and beverage market study, personal care brand research, kirana retail audit",
  },
  "/healthcare-market-research": {
    pageName: "Healthcare & Pharmaceutical Industry",
    path: "/healthcare-market-research",
    title: "Healthcare & Pharmaceutical Market Research Services | NexGen",
    description: "Conduct ethical patient journey studies, HCP & doctor interviews, pharmacy channel audits, and medical device usability research in India.",
    keywords: "healthcare market research India, pharmaceutical research services, HCP doctor surveys, patient journey research, pharmacy audit, medical device study",
  },
  "/automobile-market-research": {
    pageName: "Automobile & Mobility Industry",
    path: "/automobile-market-research",
    title: "Automobile & EV Mobility Market Research Services in India | NexGen",
    description: "Explore vehicle buyer journeys, ownership satisfaction, after-sales service, dealer audits, and EV adoption barriers across India.",
    keywords: "automobile market research India, EV electric vehicle research, car buyer journey study, dealer satisfaction audit, fleet mobility research",
  },
  "/bfsi-market-research": {
    pageName: "BFSI (Banking, Financial Services & Insurance)",
    path: "/bfsi-market-research",
    title: "BFSI Market Research Services in India | Banking & Fintech – NexGen",
    description: "Understand banking habits, insurance purchase drivers, credit decisions, digital payment adoption, and customer trust in financial services.",
    keywords: "BFSI market research India, banking customer satisfaction, insurance market research, fintech user research, digital payments study",
  },
  "/retail-ecommerce-market-research": {
    pageName: "E-Market Research (Retail & E-commerce)",
    path: "/retail-ecommerce-market-research",
    title: "E-commerce Market Research",
    description: "NexGen offers e-commerce market research services to understand online consumer behavior, market trends, and business growth opportunities.",
    keywords: "e-commerce market research, online shopper behavior, omnichannel retail research, D2C brand research, marketplace customer experience",
  },
  "/technology-market-research": {
    pageName: "Technology & Digital Industry",
    path: "/technology-market-research",
    title: "Technology, IT & SaaS Market Research Services in India | NexGen",
    description: "Understand enterprise IT buyers, SaaS adoption, digital product usability, subscription pricing, and user churn drivers.",
    keywords: "technology market research India, SaaS user research, B2B IT buyer study, digital product usability testing, software pricing research",
  },
  "/consumer-durables-research": {
    pageName: "Consumer Durables Industry",
    path: "/consumer-durables-research",
    title: "Consumer Durables & Electronics Market Research in India | NexGen",
    description: "Study appliance purchase consideration, feature preferences, dealer influence, warranty satisfaction, and replacement cycles.",
    keywords: "consumer durables market research, home appliances consumer study, electronics buyer research, dealer channel research India",
  },
  "/industries/education-research": {
    pageName: "Education & Academic Industry",
    path: "/industries/education-research",
    title: "Education & EdTech Market Research Services in India | NexGen",
    description: "Understand student and parent decision-making, institutional perception, course demand, and academic primary data collection.",
    keywords: "education market research India, EdTech consumer research, student parent survey, university brand perception, academic data collection",
  },
  "/manufacturing-research": {
    pageName: "Manufacturing & Industrial B2B",
    path: "/manufacturing-research",
    title: "Manufacturing & Industrial B2B Market Research in India | NexGen",
    description: "Evaluate industrial product demand, procurement decision-making, distributor networks, and competitor benchmarking across India.",
    keywords: "manufacturing market research India, industrial B2B research, supply chain channel study, procurement buyer interviews, machinery demand assessment",
  },
  "/agriculture-research": {
    pageName: "Agriculture Research",
    path: "/agriculture-research",
    title: "Agriculture Research Company | Agriculture Market Insights",
    description: "NexGen offers agriculture research services with market insights and analysis to understand agricultural trends and consumer behavior.",
    keywords: "agriculture research company, agriculture market insights, farmer survey India, agri-input seed fertilizer study, rural agribusiness research",
  },
  "/real-estate-research": {
    pageName: "Real Estate & Property Industry",
    path: "/real-estate-research",
    title: "Real Estate & Property Market Research Services in India | NexGen",
    description: "Assess residential and commercial property demand, location feasibility, buyer preferences, pricing, and tenant satisfaction.",
    keywords: "real estate market research India, property demand feasibility study, residential buyer survey, commercial catchment analysis",
  },
  "/hospitality-research": {
    pageName: "Hospitality, Travel & Tourism",
    path: "/hospitality-research",
    title: "Hospitality, Travel & Tourism Market Research in India | NexGen",
    description: "Understand guest expectations, booking journeys, hotel and restaurant satisfaction, and service quality audits across India.",
    keywords: "hospitality market research India, travel and tourism consumer study, hotel guest satisfaction survey, restaurant mystery shopping",
  },
  "/public-sector-research": {
    pageName: "Public Sector & Government",
    path: "/public-sector-research",
    title: "Public Sector, Government & Policy Research Services | NexGen",
    description: "Support government departments and development agencies with citizen satisfaction surveys, scheme evaluation, and large-scale field studies.",
    keywords: "public sector research India, government scheme evaluation, citizen satisfaction survey, beneficiary household research, policy impact study",
  },
  "/research-methodologies": {
    pageName: "Methodologies Main Page",
    path: "/research-methodologies",
    title: "Market Research Methodologies | Qualitative & Quantitative – NexGen",
    description: "Explore NexGen's qualitative, quantitative, mixed-methods, CAPI, CATI, CAWI, ethnography, mystery shopping, and secondary research methodologies.",
    keywords: "market research methodologies, qualitative and quantitative methods, CAPI CATI CAWI surveys, focus group discussions, ethnography, secondary research",
  },
  "/quantitative-research": {
    pageName: "Quantitative Research",
    path: "/quantitative-research",
    title: "Quantitative Data Collection & Research Services",
    description: "Expert quantitative research and data collection using F2F, telephonic, and CAWI surveys with statistical analysis to provide actionable insights for your business.",
    keywords: "quantitative research services, quantitative data collection, F2F CAPI surveys, telephonic CATI surveys, CAWI online surveys, statistical market analysis",
  },
  "/qualitative-research": {
    pageName: "Qualitative Research",
    path: "/qualitative-research",
    title: "Qualitative Research Services | Data Collection Services",
    description: "In-depth qualitative research on consumer behavior using focus groups, interviews, ethnography, usability testing, and central location tests.",
    keywords: "qualitative research services, qualitative data collection, focus group discussions FGD, in-depth interviews IDI, consumer behavior research, usability testing",
  },
  "/cawi": {
    pageName: "Online Market Research (CAWI & Online Surveys)",
    path: "/cawi",
    title: "Top Online Market Research Firm | Data Collection Services",
    description: "NexGen is a leading market research company offering online surveys, consumer panels, and data collection services for actionable insights.",
    keywords: "online market research firm, CAWI online surveys, digital data collection services, online consumer panels, web survey programming India",
  },
  "/mixed-methods-research": {
    pageName: "Mixed-Methods Research",
    path: "/mixed-methods-research",
    title: "Mixed-Methods Market Research Services in India | NexGen",
    description: "Combine quantitative surveys with qualitative interviews and focus groups for a complete view of market scale and customer motivations.",
    keywords: "mixed-methods research India, qualitative and quantitative integration, multi-stage market research, triangulated consumer insights",
  },
  "/capi-f2f": {
    pageName: "CAPI & Face-to-Face Research",
    path: "/capi-f2f",
    title: "CAPI & Face-to-Face Survey Services in India | NexGen",
    description: "Reliable in-person CAPI and face-to-face survey data collection across urban, semi-urban, and rural markets in India.",
    keywords: "CAPI survey services India, face-to-face market research, tablet survey data collection, household surveys, field interviewing services",
  },
  "/cati": {
    pageName: "CATI Telephonic Research",
    path: "/cati",
    title: "CATI Telephone Survey Services in India | NexGen",
    description: "Structured Computer-Assisted Telephone Interviewing (CATI) for customer satisfaction, B2B decision-makers, and multi-city research.",
    keywords: "CATI survey services India, telephonic market research, computer assisted telephone interviewing, B2B phone surveys, call center research",
  },
  "/focus-group-discussion": {
    pageName: "Focus Group Discussions (FGD)",
    path: "/focus-group-discussion",
    title: "Focus Group Discussion (FGD) Research Services in India | NexGen",
    description: "Moderator-led in-person, online, and hybrid focus group discussions to uncover consumer perceptions, brand reactions, and unmet needs.",
    keywords: "focus group discussions India, FGD market research, qualitative group moderation, participant recruitment FGD, consumer group interviews",
  },
  "/in-depth-interview": {
    pageName: "In-Depth Interviews (IDI)",
    path: "/in-depth-interview",
    title: "In-Depth Interview (IDI) & Key Informant Research | NexGen",
    description: "One-to-one in-depth interviews with consumers, CXOs, healthcare professionals, and industry experts for detailed qualitative insights.",
    keywords: "in-depth interviews IDI, key informant interviews KII, qualitative executive interviews, one-on-one market research India",
  },
  "/ethnography-research": {
    pageName: "Ethnography & Contextual Research",
    path: "/ethnography-research",
    title: "Ethnographic & Contextual Market Research Services | NexGen",
    description: "Observe consumers in real-life home, workplace, and retail settings to uncover natural habits, product usage, and unarticulated needs.",
    keywords: "ethnographic research India, contextual consumer observation, in-home ethnography, shop-along research, behavioral observation study",
  },
  "/central-location-test": {
    pageName: "Central Location Testing (CLT)",
    path: "/central-location-test",
    title: "Central Location Testing (CLT) Services in India | NexGen",
    description: "Evaluate product prototypes, sensory attributes, packaging, and concepts under controlled central location testing conditions.",
    keywords: "central location testing CLT India, sensory product testing, controlled product evaluation, blind taste testing, pack testing",
  },
  "/ihut": {
    pageName: "In-Home Usage Testing (IHUT)",
    path: "/ihut",
    title: "In-Home Usage Testing (IHUT) Research Services | NexGen",
    description: "Measure real-world product performance, repeat usage, and household feedback through structured In-Home Usage Testing (IHUT).",
    keywords: "in-home usage testing IHUT, home product placement study, real-world product trial research, consumer product testing India",
  },
  "/mystery-shopping": {
    pageName: "Mystery Shopping",
    path: "/mystery-shopping",
    title: "Mystery Shopping Services for Business Insights | Nexgen INT",
    description: "Nexgen INT offers professional mystery shopping services to evaluate customer experience, service quality, and business performance.",
    keywords: "mystery shopping services India, retail service audits, customer experience evaluation, secret shopper audits, store compliance checks",
  },
  "/secondary-market-research": {
    pageName: "Desk & Secondary Research",
    path: "/secondary-market-research",
    title: "Secondary Market Research & Primary Research Services",
    description: "Comprehensive desk research services combining secondary market research data with primary insights to give you a 360-degree view of your industry.",
    keywords: "secondary market research, desk research services, competitor intelligence, market sizing desk study, primary and secondary research India",
  },
  "/field-data-work-services": {
    pageName: "Data & Fieldwork Main Page",
    path: "/field-data-work-services",
    title: "Quantitative and Qualitative Data Collection Services",
    description: "End-to-end research and data collection services. From field surveys to digital data gathering, we provide high-quality qualitative and quantitative data.",
    keywords: "data collection and fieldwork India, market research fieldwork services, respondent recruitment, survey programming, translation transcription, data processing",
  },
  "/data-collection-services": {
    pageName: "Data Collection",
    path: "/data-collection-services",
    title: "Quantitative and Qualitative Data Collection Services",
    description: "End-to-end research and data collection services. From field surveys to digital data gathering, we provide high-quality qualitative and quantitative data.",
    keywords: "quantitative data collection, qualitative data collection services, field survey execution India, CAPI CATI CAWI fieldwork",
  },
  "/recruitment-services": {
    pageName: "Respondent & Participant Recruitment",
    path: "/recruitment-services",
    title: "Market Research Respondent Recruitment Services in India | NexGen",
    description: "Verified recruitment of consumers, B2B decision-makers, CXOs, doctors, patients, and rural participants for qualitative and quantitative studies.",
    keywords: "market research respondent recruitment, participant recruitment India, B2B CXO recruitment, healthcare patientHCP recruitment, FGD IDI recruitment",
  },
  "/data-fieldwork/survey-programming": {
    pageName: "Survey Programming and Tabulation",
    path: "/data-fieldwork/survey-programming",
    title: "Survey Programming and Tabulation Services | Nexgen INT",
    description: "Nexgen INT provides survey programming and tabulation services with accurate data processing, reporting, and research insights",
    keywords: "survey programming services, questionnaire scripting, skip logic quota setup, multilingual digital surveys, survey tabulation Nexgen INT",
  },
  "/translation-services": {
    pageName: "Translation & Localisation",
    path: "/translation-services",
    title: "Research Translation & Localisation Services in India | NexGen",
    description: "Accurate multilingual translation and localisation of questionnaires, discussion guides, and research instruments across Indian and global languages.",
    keywords: "research translation services India, questionnaire localisation, multilingual survey translation, back-translation market research",
  },
  "/transcription-services": {
    pageName: "Translation and Transcription",
    path: "/transcription-services",
    title: "Transcription and qualitative research Companies",
    description: "NexGen offers transcription and qualitative research services to help businesses understand consumer behavior and market trends.",
    keywords: "research transcription services, qualitative interview transcription, FGD IDI audio transcription, multilingual transcription India",
  },
  "/data-processing-services": {
    pageName: "Data Processing, Coding & Tabulation",
    path: "/data-processing-services",
    title: "Market Research Data Processing, Coding & Tabulation | NexGen",
    description: "Clean, validate, code, and tabulate raw research data into SPSS, Excel, and cross-tabulation deliverables ready for statistical analysis.",
    keywords: "market research data processing, open-ended coding, cross-tabulation services, SPSS data cleaning, survey tabulation India",
  },
  "/resources": {
    pageName: "Research Resources Hub",
    path: "/resources",
    title: "Market Research Resources, Reports, Case Studies & Guides | NexGen",
    description: "Explore NexGen's market research case studies, industry insights, sample market share reports, and practical methodology guides.",
    keywords: "market research resources, consumer insight articles, sample market reports, research methodology guides, case studies India",
  },
  "/resources/success-stories": {
    pageName: "Success Stories & Case Studies",
    path: "/resources/success-stories",
    title: "Market Research Case Studies & Success Stories | NexGen",
    description: "See how NexGen structures research objectives, methodologies, PAN-India fieldwork, and actionable insights across industries.",
    keywords: "market research case studies, consumer research success stories, healthcare B2B FMCG research examples",
  },
  "/resources/insights": {
    pageName: "Competitor Analysis & Market Insights",
    path: "/resources/insights",
    title: "Market Research Company help in Competitor Analysis",
    description: "NexGen offers competitor analysis services to help businesses identify market opportunities and build effective growth strategies.",
    keywords: "competitor analysis services, market research insights, competitive benchmarking, consumer trend analysis India",
  },
  "/resources/reports": {
    pageName: "Market Share Reports",
    path: "/resources/reports",
    title: "Market Research Survey and Reports | Data Analysis",
    description: "NexGen provides market share reports and competitor analysis services to help businesses improve strategies and plan future growth.",
    keywords: "market share reports, market research survey reports, competitor analysis reports, industry data analysis India",
  },
  "/resources/research-guides": {
    pageName: "Research Guides",
    path: "/resources/research-guides",
    title: "Market Research Guides & Methodology Handbooks | NexGen",
    description: "A step-by-step decision guide for matching business questions with qualitative, quantitative, or mixed-methods research.",
    keywords: "market research guides, research methodology handbook, fieldwork planning guide, qualitative vs quantitative guide, research design framework",
  },
  "/company/about": {
    pageName: "Consulting Services (About NexGen)",
    path: "/company/about",
    title: "Market Research Consulting | Market Survey Consultants",
    description: "NexGen offers market research consulting services with strategic insights to help businesses identify opportunities and drive growth.",
    keywords: "market research consulting, market survey consultants, about NexGen Market Research, strategic market insights India",
  },
  "/company/why-nexgen": {
    pageName: "Why NexGen",
    path: "/company/why-nexgen",
    title: "Why NexGen | 20+ Years Market Research Expertise & Ground Truth",
    description: "Discover why leading brands trust NexGen for empirical market research, 200+ cities coverage, DPDP Act compliance, and FactCheck verified data.",
    keywords: "why choose NexGen, trusted market research firm, pan-India research agency, FactCheck data quality, DPDP compliant research India",
  },
  "/company/leadership": {
    pageName: "Leadership",
    path: "/company/leadership",
    title: "Leadership Team | NexGen Market Research Services",
    description: "Meet the senior research and operations leadership guiding NexGen's methodology standards, PAN-India fieldwork, and client delivery.",
    keywords: "NexGen Market Research leadership, market research directors India, senior research consultants",
  },
  "/company/pan-india-network": {
    pageName: "PAN-India Network",
    path: "/company/pan-india-network",
    title: "Pan india Market Research & Field Network Services",
    description: "Reach urban metros, tier II & tier III cities, and rural districts across India with NexGen's localized field network and central quality control.",
    keywords: "Pan india field network, multi-city market research India, rural and Tier 2, Tier 3 data collection, regional language interview, Pan india market research service provider",
  },
  "/company/quality": {
    pageName: "Research Quality (FactCheck)",
    path: "/company/quality",
    title: "factcheck Market Research Quality & Data Validation | NexGen",
    description: "Learn how NexGen's FactCheck quality management system protects respondent authenticity, field protocols, back-checks, and clean datasets.",
    keywords: "market research quality control, factcheck quality system, survey data validation, fieldwork back checks India",
  },
  "/company/careers": {
    pageName: "Careers",
    path: "/company/careers",
    title: "Careers in Market Research & Field Operations | NexGen",
    description: "Join NexGen Market Research across qualitative moderation, quantitative analysis, survey programming, and PAN-India field operations.",
    keywords: "market research jobs India, careers at NexGen, qualitative researcher jobs, fieldwork operations careers",
  },
  "/contact": {
    pageName: "Contact NexGen",
    path: "/contact",
    title: "Contact | market research service provider firm in delhi, india",
    description: "Connect with NexGen Market Research in New Delhi for consumer insights, B2B/B2C surveys, PAN-India fieldwork, and custom research proposals.",
    keywords: "market research services, market research proposal, market research firm, market research consulting firm",
  },
  "/privacy-policy": {
    pageName: "Privacy Policy",
    path: "/privacy-policy",
    title: "Privacy Policy | DPDP Act 2023 & GDPR Compliance – NexGen",
    description: "NexGen's data protection and privacy policy. Learn how we safeguard participant identities, respondent personal data, and client confidentiality.",
    keywords: "NexGen privacy policy, DPDP Act 2023 compliance, market research data protection, respondent confidentiality",
  },
  "/terms-and-conditions": {
    pageName: "Terms and Conditions",
    path: "/terms-and-conditions",
    title: "Terms and Conditions | NexGen Market Research",
    description: "Read the terms of service, engagement standards, intellectual property rules, and project delivery terms governing NexGen Market Research.",
    keywords: "terms and conditions, NexGen engagement terms, market research terms of service",
  },
  "/confidentiality-policy": {
    pageName: "Confidentiality & Non-Disclosure Commitments",
    path: "/confidentiality-policy",
    title: "Confidentiality & Non-Disclosure Commitments | NexGen",
    description: "Our strict commitments to client confidentiality, NDA compliance, trade secret protection, and secure data handling across all research projects.",
    keywords: "confidentiality commitments, research NDA India, data protection agreement, proprietary market intelligence",
  },
}

export const aliases: Record<string, string> = {
  "/market-research-solutions-provider": "/market-research-solution-provider",
  "/solutions": "/market-research-solution-provider",
  "/consumer-insights-research": "/consumer-insights",
  "/solutions/consumer-insights": "/consumer-insights",
  "/solutions/brand-research": "/brand-research",
  "/solutions/communication-research": "/communication-research",
  "/product-and-innovation-research": "/product-innovation",
  "/solutions/product-innovation": "/product-innovation",
  "/feasibility-study-and-market-assessment": "/market-assessment",
  "/solutions/market-assessment": "/market-assessment",
  "/solutions/customer-experience": "/customer-experience",
  "/pricing-research": "/pricing",
  "/solutions/pricing": "/pricing",
  "/b2b-market-research-company": "/b2b",
  "/solutions/b2b": "/b2b",
  "/solutions/startup-market-research": "/startup-market-research",
  "/solutions/retail-shopper": "/retail-shopper",
  "/census-mapping-services": "/census",
  "/solutions/census": "/census",
  "/solutions/social-research": "/social-research",
  "/solutions/academic-research": "/academic-research",
  "/industries/fmcg": "/fmcg-market-research",
  "/industries/healthcare": "/healthcare-market-research",
  "/industries/automotive": "/automobile-market-research",
  "/industries/automobile": "/automobile-market-research",
  "/industries/bfsi": "/bfsi-market-research",
  "/industries/retail-ecommerce": "/retail-ecommerce-market-research",
  "/industries/technology": "/technology-market-research",
  "/industries/consumer-durables": "/consumer-durables-research",
  "/industries/education": "/industries/education-research",
  "/education-research": "/industries/education-research",
  "/industries/manufacturing-b2b": "/manufacturing-research",
  "/industries/agriculture": "/agriculture-research",
  "/industries/real-estate": "/real-estate-research",
  "/industries/hospitality": "/hospitality-research",
  "/industries/public-sector": "/public-sector-research",
  "/methodologies": "/research-methodologies",
  "/methodologies/quantitative": "/quantitative-research",
  "/methodologies/qualitative": "/qualitative-research",
  "/methodologies/cawi": "/cawi",
  "/methodologies/mixed-methods": "/mixed-methods-research",
  "/methodologies/capi-f2f": "/capi-f2f",
  "/methodologies/cati": "/cati",
  "/methodologies/fgd": "/focus-group-discussion",
  "/methodologies/idi": "/in-depth-interview",
  "/methodologies/ethnography": "/ethnography-research",
  "/methodologies/clt": "/central-location-test",
  "/methodologies/ihut": "/ihut",
  "/methodologies/mystery-shopping": "/mystery-shopping",
  "/methodologies/secondary-research": "/secondary-market-research",
  "/methodologies/secondary": "/secondary-market-research",
  "/data-fieldwork": "/field-data-work-services",
  "/data-fieldwork/data-collection": "/data-collection-services",
  "/data-fieldwork/recruitment": "/recruitment-services",
  "/respondent-recruitment": "/recruitment-services",
  "/survey-programming": "/data-fieldwork/survey-programming",
  "/data-fieldwork/translation": "/translation-services",
  "/data-fieldwork/transcription": "/transcription-services",
  "/data-fieldwork/data-processing": "/data-processing-services",
  "/resources/guides": "/resources/research-guides",
  "/research-guides": "/resources/research-guides",
  "/success-stories": "/resources/success-stories",
  "/insights": "/resources/insights",
  "/reports": "/resources/reports",
  "/about": "/company/about",
  "/company": "/company/about",
  "/leadership": "/company/leadership",
  "/why-nexgen": "/company/why-nexgen",
  "/pan-india-network": "/company/pan-india-network",
  "/quality": "/company/quality",
  "/careers": "/company/careers",
  "/proposal": "/contact",
  "/request-proposal": "/contact",
  "/confidential-information": "/confidentiality-policy",
  "/confidentiality-commitments": "/confidentiality-policy",
  "/privacy": "/privacy-policy",
  "/terms": "/terms-and-conditions",
}

for (const [alias, target] of Object.entries(aliases)) {
  if (pageSeoCatalog[target]) {
    pageSeoCatalog[alias] = { ...pageSeoCatalog[target], path: alias }
  }
}

export const setPageMetadata = (
  title: string,
  description: string,
  path: string,
  keywords?: string,
) => {
  const entry = pageSeoCatalog[path]
  const resolvedTitle = entry?.title ?? title
  const resolvedDescription = entry?.description ?? description
  const resolvedKeywords =
    keywords ??
    entry?.keywords ??
    "market research India, consumer insights, qualitative research, quantitative surveys, data collection, NexGen Market Research"
  const fullTitle =
    entry || /nexgen|\|/i.test(resolvedTitle)
      ? resolvedTitle
      : `${resolvedTitle} | NexGen Market Research`
  const canonicalUrl = `https://www.nexgenint.com${path}`
  document.title = fullTitle
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute("content", resolvedDescription)
  document
    .querySelector('meta[property="og:title"]')
    ?.setAttribute("content", fullTitle)
  document
    .querySelector('meta[property="og:description"]')
    ?.setAttribute("content", resolvedDescription)
  document
    .querySelector('meta[property="og:url"]')
    ?.setAttribute("content", canonicalUrl)

  const canonical =
    document.querySelector<HTMLLinkElement>('link[rel="canonical"]') ??
    document.head.appendChild(
      Object.assign(document.createElement("link"), { rel: "canonical" }),
    )
  canonical.href = canonicalUrl

  const setMeta = (name: string, content: string) => {
    const meta =
      document.querySelector<HTMLMetaElement>(`meta[name="${name}"]`) ??
      document.head.appendChild(
        Object.assign(document.createElement("meta"), { name }),
      )
    meta.content = content
  }
  setMeta("description", resolvedDescription)
  setMeta("keywords", resolvedKeywords)
  setMeta("twitter:card", "summary_large_image")
  setMeta("twitter:title", fullTitle)
  setMeta("twitter:description", resolvedDescription)
}

export const contentMetadata = (entry: ContentEntry) => {
  const seo =
    pageSeoCatalog[entry.path] ??
    pageSeoCatalog[`/methodologies/${entry.slug}`] ??
    pageSeoCatalog[`/solutions/${entry.slug}`]
  return {
    title: seo?.title ?? entry.title,
    description: seo?.description ?? entry.description,
    path: entry.path,
  }
}

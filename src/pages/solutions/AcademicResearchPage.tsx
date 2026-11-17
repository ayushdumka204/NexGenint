import { useEffect } from "react"
import { Link } from "react-router"
import { setPageMetadata } from "@/lib/seo"
import "@/styles/academic-research.css"

interface AcademicService {
  index: string
  tag: string
  title: string
  description: string
  deliverables: string[]
}

const academicServices: AcademicService[] = [
  {
    index: "01",
    tag: "Doctoral & Thesis Research",
    title: "PhD Scholar Primary Data Collection",
    description:
      "Structured sampling and fieldwork execution tailored specifically for doctoral dissertations and thesis frameworks. We recruit authenticated respondents matching scholarly inclusion criteria across metro, tier-2, and rural districts.",
    deliverables: [
      "Rigorous probability and purposive respondent recruitment",
      "PAN-India field administration across 50+ cities",
      "Recorded in-depth interviews and survey response validation",
      "Audit-grade field logs and sampling documentation",
    ],
  },
  {
    index: "02",
    tag: "Institutional Studies",
    title: "Faculty & University Survey Execution",
    description:
      "Operational support for departmental research grants, government-funded policy evaluations, and university faculty projects requiring large-scale primary field data across multiple geographies.",
    deliverables: [
      "Large-scale multi-state survey administration",
      "CAPI (tablet) and CATI (telephonic) structured surveys",
      "Demographic quota balancing and rural household coverage",
      "Periodic progress reports and supervisor field monitoring",
    ],
  },
  {
    index: "03",
    tag: "Time-Series Research",
    title: "Longitudinal Cohort Studies",
    description:
      "Multi-period data collection tracking the same respondent cohorts over extended observation intervals, maintaining high retention rates and strict instrument consistency across research phases.",
    deliverables: [
      "Cohort tracking and re-contact protocol management",
      "Attrition minimization controls and replacement rules",
      "Standardized data recording across observation waves",
      "Longitudinal cross-period comparability reports",
    ],
  },
  {
    index: "04",
    tag: "Intervention Assessment",
    title: "Experimental & Field Trials",
    description:
      "High-fidelity field execution for randomized evaluations, social experiments, and behavioral intervention studies requiring baseline, midline, and endline measurement protocols.",
    deliverables: [
      "Strict control and intervention protocol adherence",
      "Baseline and endline measurement data capture",
      "Participant exposure verification and audit trail",
      "Independent third-party measurement logs",
    ],
  },
  {
    index: "05",
    tag: "Periodic Tracking",
    title: "Multi-Wave Survey Research",
    description:
      "Scheduled repeat survey waves designed with uniform sampling parameters, quota controls, and statistical comparability to measure long-term trends and shifts across populations.",
    deliverables: [
      "Wave-over-wave instrument calibration and quota fidelity",
      "Standardized coding frameworks across time intervals",
      "Normalized cross-wave datasets ready for comparative analysis",
      "Comprehensive wave audit and data integrity logs",
    ],
  },
  {
    index: "06",
    tag: "Statistical Analysis Ready",
    title: "SPSS, Stata & Excel Statistical Datasets",
    description:
      "Clean, validated, and meticulously coded raw datasets prepared specifically for statistical tests, regression models, structural equation modeling, and peer-reviewed journal submission.",
    deliverables: [
      "Fully labeled variables, value labels, and coding dictionaries",
      "SPSS (.sav), Stata (.dta), and clean Excel spreadsheets",
      "Systematic outlier screening and data validation checks",
      "Complete frequency distributions and preliminary tabulations",
    ],
  },
  {
    index: "07",
    tag: "Vernacular Research",
    title: "Local-Language Translation & IDI Transcription",
    description:
      "Discussion guides, questionnaires, and survey instruments translated and localized into 15+ Indian regional languages, backed by experienced local moderators and verbatim transcription.",
    deliverables: [
      "Dual-language back-translation for instrument reliability",
      "Native dialect moderation for in-depth interviews (IDI)",
      "Time-stamped, verbatim transcripts in English and original language",
      "Thematic qualitative notes and contextual observations",
    ],
  },
  {
    index: "08",
    tag: "Ethical Standards",
    title: "Institutional Ethics & DPDP Act Compliance",
    description:
      "Field protocols conducted with strict adherence to institutional ethics board guidelines, informed participant consent documentation, and total compliance with India's DPDP Act 2023.",
    deliverables: [
      "Documented informed consent (audio, digital, or physical)",
      "Strict respondent anonymisation and PII protection",
      "Institutional review board (IRB) alignment documentation",
      "Secure encrypted data handling and restricted storage",
    ],
  },
]

const academicProcess = [
  {
    step: "Step 01",
    title: "Research Scope & Objectives",
    description:
      "Collaborative review of your scholarly goals, target populations, inclusion criteria, and geographical distribution to define a statistically sound data collection plan.",
  },
  {
    step: "Step 02",
    title: "Instrument & Questionnaire Review",
    description:
      "Evaluation of survey questions for skip logic, scale validity, language clarity, and cultural relevance across target demographics and regional dialects.",
  },
  {
    step: "Step 03",
    title: "Sampling Quotas & Ethics Protocol",
    description:
      "Establishing representative sampling quotas, respondent screening filters, informed consent mechanisms, and ethical compliance checkpoints.",
  },
  {
    step: "Step 04",
    title: "Supervised Field Data Collection",
    description:
      "Fieldwork deployment through CAPI, CATI, or face-to-face interviews managed by experienced supervisors across urban, semi-urban, and rural locations.",
  },
  {
    step: "Step 05",
    title: "FactCheck Quality Validation",
    description:
      "Multi-tier quality verification including 20%+ telephonic back-checks, GPS time-stamp audits, audio review, and outlier screening before tabulating data.",
  },
  {
    step: "Step 06",
    title: "Dataset Delivery & Codebook",
    description:
      "Final delivery of cleaned, peer-review-ready datasets in SPSS (.sav), Stata (.dta), or Excel, accompanied by a comprehensive variable codebook.",
  },
]

const scholarFaqs = [
  {
    q: "How does NexGen authenticate respondents for specialized scholar studies?",
    a: "Every respondent undergoes strict pre-screening against your defined inclusion and exclusion criteria. For academic research, we apply multiple verification layers including institutional affiliation checks, identity confirmation, GPS location tags for in-person fieldwork, and 20%+ supervisor back-checks to eliminate unverified or unqualified data.",
  },
  {
    q: "Can you execute field surveys in regional Indian languages?",
    a: "Yes. Our Pan-India network operates in 15+ regional vernacular languages. We conduct professional back-translation of questionnaires to ensure semantic accuracy, deploy native-speaking field interviewers, and provide full bilingual transcripts for qualitative interviews.",
  },
  {
    q: "In what formats are the final datasets delivered?",
    a: "We deliver fully coded, labeled datasets in IBM SPSS Statistics (.sav), Stata (.dta), and Microsoft Excel (.xlsx), complete with a variable codebook, value labels, missing-value definitions, and preliminary cross-tabulations ready for statistical software.",
  },
  {
    q: "How does NexGen handle ethics committee approvals and participant consent?",
    a: "All fieldwork strictly adheres to institutional review board (IRB) ethics standards and India's DPDP Act 2023. We collect documented informed consent (recorded audio, digital signature, or signed physical forms) and anonymise all personally identifiable information prior to dataset finalization.",
  },
  {
    q: "Do you support longitudinal or multi-wave academic studies?",
    a: "Yes. NexGen has extensive experience tracking cohorts across multi-year and multi-wave studies. We maintain consistent sampling rules, manage cohort re-contact logistics, and minimize sample attrition to ensure data comparability across observation intervals.",
  },
  {
    q: "Is there a dedicated academic portal for scholars and faculty?",
    a: "Yes. NexGen operates an independent academic research division specifically built for PhD scholars, universities, and academic researchers. You can review dedicated thesis frameworks and scholarly resources at nexgenacademicresearch.com.",
  },
]

export default function AcademicResearchPage() {
  useEffect(() => {
    setPageMetadata(
      "Academic Research Services | Nexgen",
      "Get reliable academic research from Nexgen including data collection, surveys, analysis, and research assistance services.",
      "/academic-research",
      "academic research services, PhD scholar data collection, university survey support, longitudinal academic studies, academic research , academic research services provider, , academic research company"
    )
  }, [])

  return (
    <main className="ar-page">
      {/* 1. HERO SECTION */}
      <section className="ar-hero-section">
        <div className="ar-hero-inner">
          <div className="ar-hero-copy">
            <span className="ar-eyebrow">Solutions / Academic Research</span>
            <h1>
              Empirical Primary Data & Fieldwork for Scholars and Universities
            </h1>
            <p className="ar-hero-lead">
              NexGen provides structured primary data collection, verified respondent sampling, and peer-review-ready statistical datasets for PhD scholars, university faculty, institutional departments, and funded research projects across India and international markets.
            </p>
            <div className="ar-hero-actions">
              <Link to="/contact" className="ar-btn-primary">
                Discuss Academic Data Collection
              </Link>
              <a
                href="https://nexgenacademicresearch.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="ar-btn-secondary"
              >
                Visit Dedicated Academic Portal &rarr;
              </a>
            </div>
          </div>

          <div className="ar-hero-visual">
            <div className="ar-hero-image-card">
              <img
                src="/images/academic.png"
                alt="Scholars and university researchers conducting academic field research"
              />
              <div className="ar-hero-image-caption">
                <h4>Scholarly Rigor & Institutional Ethics</h4>
                <p>
                  Verified field sampling, informed consent compliance, and audit-ready datasets structured for peer-reviewed academic publication.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS STRIP */}
      <section className="ar-stats-bar" aria-label="Academic Research Credentials">
        <div className="ar-stats-inner">
          <div className="ar-stat-item">
            <span className="ar-stat-number">100+</span>
            <span className="ar-stat-label">Colleges & Universities</span>
            <span className="ar-stat-sub">Supported with verified research</span>
          </div>
          <div className="ar-stat-item">
            <span className="ar-stat-number">5,000+</span>
            <span className="ar-stat-label">Projects Delivered</span>
            <span className="ar-stat-sub">Across 15+ industry & social verticals</span>
          </div>
          <div className="ar-stat-item">
            <span className="ar-stat-number">1,000+</span>
            <span className="ar-stat-label">Freelance Researchers</span>
            <span className="ar-stat-sub">Fieldwork network across India</span>
          </div>
          <div className="ar-stat-item">
            <span className="ar-stat-number">FactCheck</span>
            <span className="ar-stat-label">Quality Verification</span>
            <span className="ar-stat-sub">Multi-tier audit & authentic primary data</span>
          </div>
        </div>
      </section>

      {/* 3. DEDICATED PORTAL CALLOUT BANNER */}
      <section className="ar-portal-section" aria-label="Dedicated Academic Division">
        <div className="ar-portal-inner">
          <div className="ar-portal-card">
            <div className="ar-portal-info">
              <span className="ar-portal-kicker">Dedicated Academic Division</span>
              <h2>NexGen Academic Research Portal</h2>
              <p>
                NexGen maintains an independent academic research division built exclusively for doctoral scholars, university professors, and grant-funded research institutions. You can review dedicated thesis methodologies, scholar datasets, and institutional research services directly on our main academic portal.
              </p>
              <div className="ar-portal-features">
                <span className="ar-portal-pill">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  PhD & Thesis Primary Data
                </span>
                <span className="ar-portal-pill">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  University Faculty Projects
                </span>
                <span className="ar-portal-pill">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  SPSS, Stata & Excel Formats
                </span>
              </div>
            </div>
            <div className="ar-portal-actions">
              <a
                href="https://nexgenacademicresearch.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="ar-btn-portal-action"
              >
                Visit NexGen Academic Portal &rarr;
              </a>
              <span className="ar-portal-subtext">
                Direct access to dedicated academic services & guidelines
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CORE SERVICES GRID */}
      <section className="ar-section" aria-label="Academic Research Capabilities">
        <div className="ar-section-inner">
          <div className="ar-section-header">
            <span className="ar-section-kicker">Scholarly Capabilities</span>
            <h2>Comprehensive Research Capabilities for Scholars & Universities</h2>
            <p>
              From targeted doctoral sample recruitment to large-scale multi-state faculty surveys, our capabilities deliver the empirical rigor required for peer review.
            </p>
          </div>

          <div className="ar-services-grid">
            {academicServices.map((service) => (
              <article key={service.index} className="ar-service-card">
                <div className="ar-card-top">
                  <span className="ar-card-index">{service.index}</span>
                  <span className="ar-card-tag">{service.tag}</span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="ar-deliverables-box">
                  <div className="ar-deliverables-title">Key Fieldwork Deliverables:</div>
                  <ul className="ar-deliverables-list">
                    {service.deliverables.map((item, dIdx) => (
                      <li key={dIdx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. METHODOLOGY & EXECUTION PROCESS */}
      <section className="ar-section ar-section-alt" aria-label="Execution Methodology">
        <div className="ar-section-inner">
          <div className="ar-section-header">
            <span className="ar-section-kicker">Methodology Framework</span>
            <h2>Six-Stage Scholarly Research Execution Process</h2>
            <p>
              A disciplined, audit-grade workflow ensuring sampling validity, protocol compliance, and clean statistical deliverables at every stage.
            </p>
          </div>

          <div className="ar-process-grid">
            {academicProcess.map((step) => (
              <div key={step.step} className="ar-process-step">
                <span className="ar-step-number">{step.step}</span>
                <h4>{step.title}</h4>
                <p>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ETHICAL GOVERNANCE & QUALITY PILLARS */}
      <section className="ar-section" aria-label="Academic Quality Standards">
        <div className="ar-section-inner">
          <div className="ar-section-header">
            <span className="ar-section-kicker">Quality & Governance</span>
            <h2>Why Academic Reviewers and Scholars Trust NexGen</h2>
            <p>
              We enforce stringent quality controls and ethical data standards so your findings stand up to rigorous institutional and peer scrutiny.
            </p>
          </div>

          <div className="ar-standards-grid">
            <div className="ar-standard-card">
              <div className="ar-standard-icon">&radic;</div>
              <h3>FactCheck Quality Validation</h3>
              <p>
                Every survey is verified through 20%+ telephonic back-checks, GPS geo-stamps, supervisor spot-checks, and audio log audits to eliminate invalid or duplicate responses.
              </p>
            </div>
            <div className="ar-standard-card">
              <div className="ar-standard-icon">&sect;</div>
              <h3>DPDP Act 2023 & Ethics Compliance</h3>
              <p>
                Strict informed consent procedures, comprehensive participant anonymisation, and full adherence to university review board standards.
              </p>
            </div>
            <div className="ar-standard-card">
              <div className="ar-standard-icon">&#9776;</div>
              <h3>Statistical Analysis Ready</h3>
              <p>
                Clean SPSS (.sav) and Stata (.dta) files with systematically coded labels, value definitions, and complete documentation ready for immediate analysis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. SCHOLAR DECISION QUESTIONS & FAQS */}
      <section className="ar-section ar-section-alt" aria-label="Frequently Asked Questions">
        <div className="ar-section-inner">
          <div className="ar-section-header">
            <span className="ar-section-kicker">Scholar Inquiries</span>
            <h2>Frequently Asked Questions About Academic Fieldwork</h2>
            <p>
              Clear answers to common questions about sampling quotas, vernacular surveys, ethics, and dataset delivery formats.
            </p>
          </div>

          <div className="ar-faq-grid">
            {scholarFaqs.map((faq, fIdx) => (
              <div key={fIdx} className="ar-faq-item">
                <h4>{faq.q}</h4>
                <p>{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. BOTTOM CTA (WHITE BACKGROUND — EXACT USER SPECIFICATION) */}
      <section className="ar-cta-section" aria-label="Contact and Portal Redirect">
        <div className="ar-cta-inner">
          <span className="ar-eyebrow">Begin Your Academic Fieldwork</span>
          <h2>Ready to Execute Your Academic Fieldwork with Empirical Rigor?</h2>
          <p>
            Whether you need primary data collection for a PhD dissertation, faculty grant research, or a multi-state institutional study, our team is ready to assist.
          </p>
          <div className="ar-cta-buttons">
            <Link to="/contact" className="ar-cta-btn-primary">
              Discuss Your Academic Project
            </Link>
            <a
              href="https://nexgenacademicresearch.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="ar-cta-btn-secondary"
            >
              Visit Dedicated Academic Portal &rarr;
            </a>
          </div>
          <div className="ar-cta-path">
            Research Brief &bull; Scholar Consultation &bull; Sampling Design &bull; Clean Data Delivery
          </div>
        </div>
      </section>
    </main>
  )
}

import { useEffect } from "react"
import { Link } from "react-router"
import PageCTA from "@/components/content/PageCTA"
import { setPageMetadata } from "@/lib/seo"
import QualityFramework from "@/components/research/QualityFramework"
import SectionHeader from "@/components/ui/SectionHeader"

const steps = [
  {
    title: "Planning",
    description:
      "Scope definition, sample design, methodology alignment and feasibility audit.",
  },
  {
    title: "Questionnaire",
    description:
      "Logic routing validation, bias prevention, respondent burden control and pilot testing.",
  },
  {
    title: "Recruitment",
    description:
      "Identity verification, quota gatekeeping and strict exclusionary screening.",
  },
  {
    title: "Fieldwork",
    description:
      "Real-time telemetry, supervisor check-ins, audio spot-audits and GPS validation.",
  },
  {
    title: "Validation",
    description:
      "100% logic check, outlier & speeder detection, flatlining review and authenticity audit.",
  },
  {
    title: "Processing",
    description:
      "Standardized codeframe auditing, cross-tab integrity and data hygiene controls.",
  },
  {
    title: "Quality review",
    description:
      "Multi-tier blind peer review, statistical anomaly verification and methodology sign-off.",
  },
  {
    title: "Final dataset",
    description:
      "Certified dataset release with complete provenance documentation and audit readiness.",
  },
]

export default function QualityPage() {
  useEffect(
    () =>
      setPageMetadata(
        "factcheck Market Research Quality & Data Validation | NexGen",
        "Learn how NexGen's FactCheck quality management system protects respondent authenticity, field protocols, back-checks, and clean datasets.",
        "/company/quality",
        "market research quality control, factcheck quality system, survey data validation, fieldwork back checks India"
      ),
    [],
  )
  return (
    <main className="qms-page">
      <section className="qms-hero">
        <div>
          <span className="eyebrow">Quality / Validation</span>
          <h1>
            Research is valuable only when its underlying data can be trusted.
          </h1>
          <p>
            Quality is not a final inspection. NexGen’s FactCheck framework
            embeds multi-tier control into every stage of{" "}
            <Link to="/data-collection-services" className="inline-keyword-link">
              primary data collection
            </Link>{" "}
            and survey execution.
          </p>
        </div>
        <div className="qms-seal">
          FactCheck<span>Quality management framework</span>
        </div>
      </section>
      <section className="qms-machine">
        <div className="qms-machine-header">
          <span className="eyebrow">— FACTCHECK EXECUTION ENGINE</span>
          <h2>8-Stage Quality Verification Protocol</h2>
          <p>
            Every research stage enforces strict validation criteria and documented hand-offs before advancing to downstream analysis.
          </p>
        </div>
        <div className="qms-machine-steps">
          {steps.map((item, index) => (
            <div key={item.title} className="qms-step-card">
              <span className="qms-step-num">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="qms-step-content">
                <strong className="qms-step-title">{item.title}</strong>
                <p className="qms-step-desc">{item.description}</p>
              </div>
              <div className="qms-step-status">
                <span className="qms-step-badge">
                  <svg
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M13.333 4L6 11.333 2.667 8"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Verified hand-off</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="qms-detail">
        <div>
          <span className="annotation">Questionnaire quality</span>
          <h2>Prevent problems before fieldwork.</h2>
          <p>
            Review objectives, question flow, language, routing and respondent
            burden.
          </p>
        </div>
        <div>
          <span className="annotation">Fieldwork monitoring</span>
          <h2>Keep execution visible.</h2>
          <p>
            Briefing, strict{" "}
            <Link to="/respondent-recruitment" className="inline-keyword-link">
              respondent recruitment controls
            </Link>
            , audio spot-checks and GPS tracking protect fieldwork authenticity across India.
          </p>
        </div>
        <div>
          <span className="annotation">Data validation</span>
          <h2>Review before delivery.</h2>
          <p>
            Advanced{" "}
            <Link to="/data-processing-services" className="inline-keyword-link">
              data processing and validation
            </Link>{" "}
            protocols check 100% logic completeness, consistency and usability before delivery.
          </p>
        </div>
      </section>
      <section className="qms-validation">
        <SectionHeader
          label="Validation framework"
          title="Check the respondent. Validate the evidence."
        />
        <QualityFramework light />
      </section>
      <section className="quality-promise">
        <span className="annotation">Quality logic</span>
        <h2>
          Authentic respondents → authentic data → credible insights → better
          decisions.
        </h2>
      </section>
      <PageCTA
        eyebrow="Protect data integrity"
        title="Build quality into your research from the start."
        action="Discuss your quality requirements"
      />
    </main>
  )
}

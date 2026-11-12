import { useEffect } from "react"
import { Link } from "react-router"
import { setPageMetadata } from "@/lib/seo"
import PageCTA from "@/components/content/PageCTA"
import "@/styles/resource-pages.css"

export default function SuccessStoriesPage() {
  useEffect(() => {
    setPageMetadata(
      "Market Research Case Studies & Success Stories | NexGen",
      "See how NexGen structures research objectives, methodologies, PAN-India fieldwork, and actionable insights across industries.",
      "/resources/success-stories",
      "market research case studies, consumer research success stories, healthcare B2B FMCG research examples"
    )
  }, [])

  return (
    <main className="res-page">
      {/* 1. HERO */}
      <section className="res-hero">
        <div className="res-container">
          <div className="res-hero-grid">
            <div>
              <h1 className="res-hero-title">
                How complex business challenges become <span>defensible research</span>.
              </h1>
              <p className="res-hero-desc">
                At NexGen, success is defined by commercial clarity. Across multinational FMCG brand repositioning, rural healthcare access, and fintech usability studies, our research interventions deliver empirical evidence across 28 Indian States & UTs.
              </p>
              <div className="res-hero-actions">
                <Link to="/contact" className="res-btn-primary">
                  Discuss a Research Project &rarr;
                </Link>
                <Link to="/resources" className="res-btn-secondary">
                  &larr; All Resources
                </Link>
              </div>
            </div>

            <div className="res-hero-media">
              <div className="res-media-card">
                <img
                  src="/images/healthcare.jpg"
                  alt="NexGen Research In Action"
                  className="res-media-img"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS RIBBON */}
      <div className="res-stats-ribbon">
        <div className="res-container">
          <div className="res-stats-grid">
            <div className="res-stat-item">
              <div className="res-stat-val">5,000+</div>
              <div className="res-stat-lbl">Projects Delivered</div>
              <div className="res-stat-sub">Across India &amp; international markets</div>
            </div>
            <div className="res-stat-item">
              <div className="res-stat-val">1,000+</div>
              <div className="res-stat-lbl">Clients Served</div>
              <div className="res-stat-sub">Enterprises, brands, institutions, and startups</div>
            </div>
            <div className="res-stat-item">
              <div className="res-stat-val">Since 2007</div>
              <div className="res-stat-lbl">Operating from Delhi</div>
              <div className="res-stat-sub">Incorporated and trusted field research partner</div>
            </div>
            <div className="res-stat-item">
              <div className="res-stat-val">8M+</div>
              <div className="res-stat-lbl">B2C Consumer Panel</div>
              <div className="res-stat-sub">80 Lakh+ verified respondents nationwide</div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. VISUAL GRAPH: THE NEXGEN EXECUTION ARCHITECTURE */}
      <section className="res-section">
        <div className="res-container">
          <div className="res-section-header">
            <span className="res-kicker">Delivery Framework</span>
            <h2 className="res-heading">The NexGen 4-Stage Impact Funnel</h2>
            <p className="res-subhead">
              Every research engagement follows a rigorous, non-linear architecture that turns commercial ambiguity into boardroom conviction.
            </p>
          </div>

          <div className="res-graph-card">
            <div className="res-flowchart">
              <div className="res-flow-step">
                <div className="res-step-num">01</div>
                <h3 className="res-step-title">Problem Framing</h3>
                <p className="res-step-desc">
                  Translating commercial pain-points into testable hypotheses and defined target personas before touching the field.
                </p>
              </div>

              <div className="res-flow-step">
                <div className="res-step-num">02</div>
                <h3 className="res-step-title">PAN-India Execution</h3>
                <p className="res-step-desc">
                  Deploying multi-lingual field investigators across CAPI, CATI, and in-depth interviews in native vernacular dialects.
                </p>
              </div>

              <div className="res-flow-step">
                <div className="res-step-num">03</div>
                <h3 className="res-step-title">FactCheck Auditing</h3>
                <p className="res-step-desc">
                  Multi-tier validation including 100% GPS geo-stamping, telephonic back-checks, and audio-audit verification.
                </p>
              </div>

              <div className="res-flow-step">
                <div className="res-step-num">04</div>
                <h3 className="res-step-title">Board-Ready Synthesis</h3>
                <p className="res-step-desc">
                  Transforming statistical cross-tabulations and verbatim insights into clear, prioritized commercial roadmaps.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PageCTA />
    </main>
  )
}

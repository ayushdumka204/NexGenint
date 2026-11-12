import { useEffect } from "react"
import { Link } from "react-router"
import { setPageMetadata } from "@/lib/seo"
import PageCTA from "@/components/content/PageCTA"
import "@/styles/resource-pages.css"

export default function ReportsPage() {
  useEffect(() => {
    setPageMetadata(
      "Market Research Survey and Reports | Data Analysis",
      "NexGen provides market share reports and competitor analysis services to help businesses improve strategies and plan future growth.",
      "/resources/reports",
      "market share reports, market research survey reports, competitor analysis reports, industry data analysis India"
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
                Executive-Ready <span>Research Deliverables</span>.
              </h1>
              <p className="res-hero-desc">
                Research has zero value if it ends up as raw data dumps. NexGen research reports synthesize primary quantitative evidence and qualitative depth into structured, board-ready decision frameworks.
              </p>
              <div className="res-hero-actions">
                <Link to="/contact" className="res-btn-primary">
                  Request a Sample Deliverable &rarr;
                </Link>
                <Link to="/resources" className="res-btn-secondary">
                  &larr; All Resources
                </Link>
              </div>
            </div>

            <div className="res-hero-media">
              <div className="res-media-card">
                <img
                  src="/images/research-document.jpg"
                  alt="Executive Research Report Structure"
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
              <div className="res-stat-val">1,000+</div>
              <div className="res-stat-lbl">Clients Served</div>
              <div className="res-stat-sub">Empowering commercial decisions across key sectors</div>
            </div>
            <div className="res-stat-item">
              <div className="res-stat-val">5,000+</div>
              <div className="res-stat-lbl">Projects Delivered</div>
              <div className="res-stat-sub">Rigorous empirical deliverables and board-level decks</div>
            </div>
            <div className="res-stat-item">
              <div className="res-stat-val">8M+</div>
              <div className="res-stat-lbl">B2C Consumer Panel</div>
              <div className="res-stat-sub">80 Lakh+ verified respondents across urban and rural India</div>
            </div>
            <div className="res-stat-item">
              <div className="res-stat-val">Since 2007</div>
              <div className="res-stat-lbl">Operating from Delhi</div>
              <div className="res-stat-sub">Incorporated and trusted field research partner</div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. VISUAL GRAPH: ANATOMY OF A NEXGEN REPORT */}
      <section className="res-section">
        <div className="res-container">
          <div className="res-section-header">
            <span className="res-kicker">Deliverable Architecture</span>
            <h2 className="res-heading">Anatomy of a NexGen Research Report</h2>
            <p className="res-subhead">
              Every deliverable is crafted to answer the commercial question first, backed by defensible empirical proof.
            </p>
          </div>

          <div className="res-graph-card">
            <div className="res-flowchart">
              <div className="res-flow-step">
                <div className="res-step-num">01</div>
                <h3 className="res-step-title">Executive Summary</h3>
                <p className="res-step-desc">
                  A high-level synthesis designed for leadership: key market signals, core opportunities, and urgent risk factors.
                </p>
              </div>

              <div className="res-flow-step">
                <div className="res-step-num">02</div>
                <h3 className="res-step-title">Sample Demographics</h3>
                <p className="res-step-desc">
                  Transparent reporting of demographic distributions, regional quotas, socio-economic classes (SEC), and margins of error.
                </p>
              </div>

              <div className="res-flow-step">
                <div className="res-step-num">03</div>
                <h3 className="res-step-title">Deep Cross-Tabs</h3>
                <p className="res-step-desc">
                  Granular data tables slicing findings by city tier, age, income, and brand usage intensity with significance testing.
                </p>
              </div>

              <div className="res-flow-step">
                <div className="res-step-num">04</div>
                <h3 className="res-step-title">Strategic Roadmap</h3>
                <p className="res-step-desc">
                  Prioritized recommendations connecting customer insights directly to pricing, product design, and channel investments.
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

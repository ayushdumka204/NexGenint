import { useEffect } from "react"
import { Link } from "react-router"
import { setPageMetadata } from "@/lib/seo"
import PageCTA from "@/components/content/PageCTA"
import "@/styles/resource-pages.css"

export default function GuidesPage() {
  useEffect(() => {
    setPageMetadata(
      "Market Research Guides & Methodology Handbooks | NexGen",
      "A step-by-step decision guide for matching business questions with qualitative, quantitative, or mixed-methods research.",
      "/resources/research-guides",
      "market research guides, research methodology handbook, fieldwork planning guide, qualitative vs quantitative guide, research design framework"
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
                Practical Research Frameworks &amp; <span>Planning Guides</span>.
              </h1>
              <p className="res-hero-desc">
                Selecting the wrong research methodology leads to expensive data that answers the wrong question. Use our practical guides to match commercial questions with the right research depth, statistical sample size, and field protocols.
              </p>
              <div className="res-hero-actions">
                <Link to="/contact" className="res-btn-primary">
                  Consult With a Methodologist &rarr;
                </Link>
                <Link to="/resources" className="res-btn-secondary">
                  &larr; All Resources
                </Link>
              </div>
            </div>

            <div className="res-hero-media">
              <div className="res-media-card">
                <img
                  src="/images/workshop.jpg"
                  alt="Research Methodology Planning Guide"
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
              <div className="res-stat-sub">Methodologically sound research across sectors</div>
            </div>
            <div className="res-stat-item">
              <div className="res-stat-val">1,000+</div>
              <div className="res-stat-lbl">Freelance Researchers</div>
              <div className="res-stat-sub">Pan-India field network across urban and rural tiers</div>
            </div>
            <div className="res-stat-item">
              <div className="res-stat-val">100+</div>
              <div className="res-stat-lbl">Colleges &amp; Universities</div>
              <div className="res-stat-sub">Supported with rigorous fieldwork &amp; primary data</div>
            </div>
            <div className="res-stat-item">
              <div className="res-stat-val">Since 2007</div>
              <div className="res-stat-lbl">Operating from Delhi</div>
              <div className="res-stat-sub">Incorporated and trusted research execution partner</div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. VISUAL GRAPH: METHODOLOGY DECISION MATRIX */}
      <section className="res-section">
        <div className="res-container">
          <div className="res-section-header">
            <span className="res-kicker">Decision Framework</span>
            <h2 className="res-heading">The NexGen Methodology Selector Matrix</h2>
            <p className="res-subhead">
              How to quickly determine whether your business challenge calls for qualitative immersion, quantitative scale, or a phased mixed-methods design.
            </p>
          </div>

          <div className="res-graph-card">
            <div className="res-flowchart">
              <div className="res-flow-step">
                <div className="res-step-num">Q1</div>
                <h3 className="res-step-title">Exploring the &apos;Why&apos;?</h3>
                <p className="res-step-desc">
                  <strong>Choose Qualitative:</strong> In-depth interviews, focus groups, and digital ethnography to map unmet needs, cultural context, and emotional triggers.
                </p>
              </div>

              <div className="res-flow-step">
                <div className="res-step-num">Q2</div>
                <h3 className="res-step-title">Measuring the &apos;How Many&apos;?</h3>
                <p className="res-step-desc">
                  <strong>Choose Quantitative:</strong> CAPI face-to-face, CATI telephonic, and CAWI online surveys for statistical sizing, pricing, and brand health metrics.
                </p>
              </div>

              <div className="res-flow-step">
                <div className="res-step-num">Q3</div>
                <h3 className="res-step-title">Launching a New Category?</h3>
                <p className="res-step-desc">
                  <strong>Choose Mixed Methods:</strong> Phase 1 Qualitative exploration to build consumer personas, followed by Phase 2 Quantitative scale to validate market size.
                </p>
              </div>

              <div className="res-flow-step">
                <div className="res-step-num">Q4</div>
                <h3 className="res-step-title">Macro Industry Trends?</h3>
                <p className="res-step-desc">
                  <strong>Choose Secondary &amp; Desk Research:</strong> Synthesizing regulatory filings, trade publications, and export-import data for rapid market orientation.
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

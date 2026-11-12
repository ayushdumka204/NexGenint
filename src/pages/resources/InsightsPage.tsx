import { useEffect } from "react"
import { Link } from "react-router"
import { setPageMetadata } from "@/lib/seo"
import PageCTA from "@/components/content/PageCTA"
import "@/styles/resource-pages.css"

interface InsightPoint {
  label: string
  text: string
}

interface InsightCardItem {
  id: string
  tag: string
  title: string
  frontImage: string
  frontAlt: string
  isInfographic?: boolean
  frontDesc?: string
  backKicker: string
  backTitle: string
  backLead: string
  backPoints: InsightPoint[]
  ctaText: string
  ctaLink: string
  rosterBadge?: string
}

const INSIGHT_CARDS: InsightCardItem[] = [
  {
    id: "it-ai-workplace",
    tag: "Primary Research Study • IT & AI",
    title: "IT Employees and the Use of AI",
    frontImage: "/images/it-employees-ai-workplace.jpg",
    frontAlt: "IT Employees and the Use of AI research study infographic showing gender, age and education statistics",
    isInfographic: true,
    backKicker: "Primary Research Brief • IT & AI",
    backTitle: "IT Employees and the Use of AI: Key Takeaways",
    backLead: "AI accelerates daily tasks and improves decision-making for IT professionals. Here are core highlights from our primary study:",
    backPoints: [
      {
        label: "Gender Makeup",
        text: "The IT workforce is mostly male (79% Male, 17% Female) with more women joining."
      },
      {
        label: "Workforce Age",
        text: "Young workforce with average age ~30 years; 62% are aged 21–30."
      },
      {
        label: "Education",
        text: "Highly educated workforce: 62% hold postgraduate degrees; 38% hold graduate degrees."
      },
      {
        label: "AI Adoption",
        text: "IT employees actively leverage AI tools to accelerate daily tasks and improve decision-making."
      }
    ],
    ctaText: "Discuss IT & Tech Research →",
    ctaLink: "/contact",
    rosterBadge: "Primary Data Roster Verified"
  },
  {
    id: "professional-networks",
    tag: "Primary Research Study • Professional Networks",
    title: "Professional Networks & Idea Abandonment",
    frontImage: "/images/professional-networks-idea-abandonment.jpg",
    frontAlt: "Professional Networks & Idea Abandonment research study infographic showing network size, efficiency value, and low-waste preference",
    isInfographic: true,
    backKicker: "Primary Research Brief • Professional Networks",
    backTitle: "Professional Networks & Idea Backing",
    backLead: "Our study is about people's professional networks and the kinds of ideas they back. We discovered that the majority of people have small, tight networks of professionals. Time, money and resource-saving ideas are favoured, and ideas that reduce waste and are straightforward to use.",
    backPoints: [
      {
        label: "Network Size",
        text: "The majority of people have small, tight networks of professionals, averaging ~8 core collaborators."
      },
      {
        label: "Resource Efficiency",
        text: "77% value time, money, and resource-saving solutions across workplace workflows."
      },
      {
        label: "Low-Waste Preference",
        text: "72% favor ideas that reduce waste and are straightforward to use."
      },
      {
        label: "Idea Backing",
        text: "Practicality and waste reduction are favored, preventing idea abandonment."
      }
    ],
    ctaText: "Discuss Innovation Research →",
    ctaLink: "/contact",
    rosterBadge: "Primary Data Roster Verified"
  },
  {
    id: "oil-re-refining",
    tag: "B2B & Industrial Study • Circular Economy",
    title: "Oil Re-Refining Market Insights – Northern India",
    frontImage: "/images/oil-re-refining-market-insights.jpg",
    frontAlt: "Oil Re-Refining Market Insights Northern India study infographic covering 105 stakeholders across 6 segments",
    isInfographic: true,
    backKicker: "Industrial Research Brief • Northern India",
    backTitle: "Oil Re-Refining: Northern India Insights",
    backLead: "Re-refined oil can be reprocessed and reused, which benefits your business and the planet. In our survey we examined the opinion of those involved in the whole oil supply chain in Northern India around re-refined oil. This includes industrial units, transportation fleet operators, and distributors. The survey highlights that the majority of these groups are willing to supply, partner, and stock re-refined oil and that a competitive price for re-refined oil is also crucial to their support.",
    backPoints: [
      {
        label: "Stakeholder Scope",
        text: "105 stakeholders surveyed across 6 segments of Northern India's oil supply chain."
      },
      {
        label: "Industrial Supply",
        text: "100% of surveyed industrial manufacturing units are willing and ready to supply used oil feedstock."
      },
      {
        label: "Transport Fleets",
        text: "90% of transport fleet operators are willing to partner for re-refined oil."
      },
      {
        label: "Distributor Stocking",
        text: "90% of distributors want to stock and distribute re-refined oil products."
      },
      {
        label: "Feasibility & Pricing",
        text: "85% rate feasibility positively; a competitive price is crucial to support (53% top priority)."
      }
    ],
    ctaText: "Discuss Industrial & B2B Research →",
    ctaLink: "/contact",
    rosterBadge: "105 Stakeholders Surveyed"
  },
  {
    id: "business-survey-silvassa",
    tag: "Regional Enterprise Study • Silvassa",
    title: "Business Survey Silvassa: Ecosystem & Growth",
    frontImage: "/images/business-survey-silvassa.jpg",
    frontAlt: "Business Survey Silvassa research infographic showing business environment, performance, market and customer demand, and operations",
    isInfographic: true,
    backKicker: "Regional Enterprise Study • Silvassa",
    backTitle: "Business Survey Silvassa: Key Insights",
    backLead: "Our Business Survey in Silvassa answers this by providing a clear picture of the business ecosystem, the business outcomes, consumers and their attributes, and the way work and resources are being managed. The aim is to offer authentic insights from the local market, which can aid entrepreneurs in making informed decisions and expanding confidently.",
    backPoints: [
      {
        label: "Business Environment",
        text: "Understand local business climate and emerging commercial opportunities."
      },
      {
        label: "Business Performance",
        text: "Assess growth, challenges and key performance factors across local enterprises."
      },
      {
        label: "Market & Customers",
        text: "Know your customers and understand local market demand better."
      },
      {
        label: "Operations & Resources",
        text: "Evaluate processes, resources and operational efficiency."
      }
    ],
    ctaText: "Discuss Regional & Enterprise Research →",
    ctaLink: "/contact",
    rosterBadge: "Local Enterprise Roster Verified"
  }
]

function InsightLandscapeRow({ card }: { card: InsightCardItem }) {
  return (
    <article className="insight-landscape-card" aria-label={card.title}>
      {/* Left Column: Framed Image Card */}
      <div className="insight-landscape-media">
        <div className="insight-landscape-frame">
          <img
            src={card.frontImage}
            alt={card.frontAlt}
            className="insight-landscape-img"
            loading="lazy"
          />
        </div>
      </div>

      {/* Right Column: Landscape Mannered Content Area */}
      <div className="insight-landscape-content">
        <div className="insight-landscape-header">
          <span className="insight-landscape-kicker">{card.backKicker}</span>
          {card.rosterBadge && (
            <div className="insight-landscape-badge">
              <span className="insight-landscape-dot">●</span>
              <span>{card.rosterBadge}</span>
            </div>
          )}
        </div>

        <h3 className="insight-landscape-title">{card.title}</h3>
        <p className="insight-landscape-lead">{card.backLead}</p>

        <ul className="insight-landscape-points">
          {card.backPoints.map((point, idx) => (
            <li key={idx} className="insight-landscape-point-item">
              <span className="insight-landscape-bullet-dot" aria-hidden="true" />
              <div>
                <strong className="insight-landscape-point-label">{point.label}:</strong>{" "}
                <span className="insight-landscape-point-text">{point.text}</span>
              </div>
            </li>
          ))}
        </ul>

        <div className="insight-landscape-actions">
          <Link to={card.ctaLink} className="insight-landscape-btn">
            {card.ctaText}
          </Link>
          <span className="insight-landscape-pill">
            Verified On-Ground Primary Dataset
          </span>
        </div>
      </div>
    </article>
  )
}

export default function InsightsPage() {
  useEffect(() => {
    setPageMetadata(
      "Market Research Company help in Competitor Analysis",
      "NexGen offers competitor analysis services to help businesses identify market opportunities and build effective growth strategies.",
      "/resources/insights",
      "competitor analysis services, market research insights, competitive benchmarking, consumer trend analysis India"
    )
  }, [])

  return (
    <main className="res-page">
      {/* 1. HERO */}
      <section className="res-hero">
        <div className="res-container">
          <div className="res-hero-grid">
            <div>
              <div className="res-hero-badge">
                <span className="res-badge-live-pulse" />
                <span>Primary Field Evidence &bull; On-Ground Survey Data</span>
              </div>
              <h1 className="res-hero-title">
                Market Intelligence &amp; <span>Consumer Realities</span>.
              </h1>
              <p className="res-hero-desc">
                India does not move as a single market or an online algorithm. We capture raw on-ground realities—from tier-2/3 retail counters to rural mandi hubs and enterprise boardrooms. Every insight here is grounded in verified human respondents, real fieldwork observations, and zero synthetic assumptions.
              </p>
              <div className="res-hero-actions">
                <Link to="/contact" className="res-btn-primary">
                  Request Market Intelligence &rarr;
                </Link>
                <Link to="/resources" className="res-btn-secondary">
                  &larr; All Resources
                </Link>
              </div>

              <div className="res-hero-proof-row">
                <div className="res-hero-proof-item">
                  <span className="res-hero-proof-check">✓</span>
                  <span>Direct Field Respondent Audits</span>
                </div>
                <div className="res-hero-proof-item">
                  <span className="res-hero-proof-check">✓</span>
                  <span>FactCheck Screened Panels</span>
                </div>
                <div className="res-hero-proof-item">
                  <span className="res-hero-proof-check">✓</span>
                  <span>Multi-Sector Field Capability</span>
                </div>
                <div className="res-hero-proof-item">
                  <span className="res-hero-proof-check">✓</span>
                  <span>Empirical Primary Evidence</span>
                </div>
              </div>
            </div>

            <div className="res-hero-media">
              <div className="res-media-card">
                <div className="res-media-badge-top">
                  <span className="res-media-badge-dot" />
                  <span>Live Field Observation &bull; Primary Research</span>
                </div>
                <img
                  src="/images/shopper.png"
                  alt="Real consumer fieldwork and retail store research"
                  className="res-media-img"
                  loading="eager"
                />
                <div className="res-media-caption-card">
                  <div className="res-media-cap-header">
                    <span className="res-media-cap-title">On-Ground Retail Audit</span>
                    <span className="res-media-cap-status">Verified Fieldwork</span>
                  </div>
                  <p className="res-media-cap-desc">
                    Real shelf observations, customer shopping baskets, and consumer trade-offs recorded directly across non-metro retail stores.
                  </p>
                  <div className="res-media-cap-tags">
                    <span>Primary Fieldwork</span>
                    <span>Multi-Sector Audits</span>
                    <span>FactCheck Screened</span>
                  </div>
                </div>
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
              <div className="res-stat-sub">Enterprises, brands, institutions, and startups</div>
            </div>
            <div className="res-stat-item">
              <div className="res-stat-val">5,000+</div>
              <div className="res-stat-lbl">Projects Delivered</div>
              <div className="res-stat-sub">Decision-grade primary research delivered nationwide</div>
            </div>
            <div className="res-stat-item">
              <div className="res-stat-val">Since 2007</div>
              <div className="res-stat-lbl">Operating from Delhi</div>
              <div className="res-stat-sub">Incorporated and trusted field research partner</div>
            </div>
            <div className="res-stat-item">
              <div className="res-stat-val">8M+</div>
              <div className="res-stat-lbl">B2C Consumer Panel</div>
              <div className="res-stat-sub">80 Lakh+ verified respondents across urban and rural India</div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. FEATURED ARTICLES & FIELD SURVEYS (LANDSCAPE SPLIT ROWS) */}
      <section className="res-featured-cards-section">
        <div className="res-container">
          <div className="res-section-header">
            <span className="res-kicker">Field Intelligence &amp; Survey Studies</span>
            <h2 className="res-heading">On-Ground Evidence &amp; Emerging Market Trends</h2>
            <p className="res-subhead">
              Real surveys, verified respondent panels, and empirical takeaways shaping consumer and enterprise decisions.
            </p>
          </div>

          <div className="insight-landscape-list">
            {INSIGHT_CARDS.map((card) => (
              <InsightLandscapeRow key={card.id} card={card} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. BOTTOM CTA */}
      <PageCTA
        kicker="Custom Market Intelligence"
        heading="Need Primary Field Evidence for Your Growth Strategy?"
        subhead="Commission tailor-made qualitative immersion, quantitative survey rounds, or competitor benchmarking across verified regional respondent panels."
        primaryAction={{ label: "Request Proposal", href: "/contact" }}
        secondaryAction={{ label: "Explore Methodologies", href: "/methodologies" }}
      />
    </main>
  )
}

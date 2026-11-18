import { useEffect } from "react";
import { Link } from "react-router";
import PageCTA from "@/components/content/PageCTA";
import { setPageMetadata } from "@/lib/seo";
import { clientsByCategory } from "@/data/all-clients";
import "@/styles/why-nexgen.css";

// SVG Icons for the 5 NexGen Advantage Pillars
function AdvantageIcon({ name }: { name: "medal" | "globe" | "shield" | "rupee" | "handshake" | "arrow" }) {
  switch (name) {
    case "medal":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="6" />
          <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
        </svg>
      );
    case "globe":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      );
    case "shield":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "rupee":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 3h12M6 8h12M6 13l7 8M6 13h3a4 4 0 0 0 0-8" />
        </svg>
      );
    case "handshake":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <path d="m11 17 2 2a1 1 0 0 0 1.4 0l6.6-6.6a2 2 0 0 0 0-2.8l-1.6-1.6a2 2 0 0 0-2.8 0L14 10.6" />
          <path d="m13 7.4-2.4-2.4a2 2 0 0 0-2.8 0L6.2 6.6a2 2 0 0 0 0 2.8l4 4" />
          <path d="m2 14 3.5 3.5a2 2 0 0 0 2.8 0l1.4-1.4" />
          <path d="m14 18 2.5 2.5a2 2 0 0 0 2.8 0L22 18" />
        </svg>
      );
    case "arrow":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      );
    default:
      return null;
  }
}

// 5 Feature Pillars exactly as shown in screenshot
const advantagePillars = [
  {
    title: "Experience",
    badge: "20 years",
    iconTone: "navy" as const,
    icon: "medal" as const,
    bullets: [
      "Global and national brands",
      "Expert operations teams",
      "Two-decade track record",
    ],
  },
  {
    title: "Network",
    badge: "PAN-India",
    iconTone: "blue" as const,
    icon: "globe" as const,
    bullets: [
      "Nationwide interviewers and supervisors",
      "Tier II, III and rural reach",
    ],
  },
  {
    title: "Quality",
    badge: "100% authentic",
    iconTone: "green" as const,
    icon: "shield" as const,
    bullets: [
      "Superior quality that sets us apart",
      "No compromise on quality",
    ],
  },
  {
    title: "Cost",
    badge: "Competitive",
    iconTone: "orange" as const,
    icon: "rupee" as const,
    bullets: [
      "Moderate prices",
      "Most competitive cost offering",
    ],
  },
  {
    title: "Priorities",
    badge: "Transparent",
    iconTone: "purple" as const,
    icon: "handshake" as const,
    bullets: [
      "Customer value",
      "Customer service comes first",
      "Live updates, full transparency",
    ],
  },
];

// Foundation capabilities
const foundationPillars = [
  {
    num: "01",
    title: "Senior-Led Governance",
    text: "Every engagement is directly shaped and overseen by research directors with 20+ years experience, ensuring disciplined methodology and strategic relevance.",
  },
  {
    num: "02",
    title: "Direct In-House Fieldwork",
    text: "Direct operational infrastructure across 200+ Indian cities and rural markets, eliminating intermediary broker handoffs and preserving data fidelity.",
  },
  {
    num: "03",
    title: "FactCheck Multi-Tier Audits",
    text: "Comprehensive 3-stage validation combining GPS geofencing, audio audits, and minimum 20% telephonic re-interviews to guarantee 100% genuine responses.",
  },
  {
    num: "04",
    title: "Specialized Multi-Sector Access",
    text: "Proprietary panels reaching 8M+ B2C consumers (80 Lakh+), 60,000 hospitals in our database, ~1.2M doctors in our panel, 1,000+ freelance researchers, and key B2B decision makers nationwide.",
  },
];

// Verified business metrics
const metrics = [
  ["1,000+", "Clients Served"],
  ["5,000+", "Projects Delivered"],
  ["Since 2007", "Incorporated and Operating from Delhi"],
  ["8M+", "B2C Consumer Panel (80 Lakh+)"],
  ["~1.2M", "Doctors in Our Panel"],
  ["1,000+", "Freelance Researchers in Our Network"],
  ["50+", "Cities Covered by 2010"],
  ["100+", "Colleges and Universities Supported"],
  ["60,000", "Hospitals in Our Database"],
] as const;

const wideLogoSlugs = new Set([
  // Management & Academic Institutions wide
  "mdi-gurgaon",
  "spjimr",
  "imi-delhi",
  "isb",
  "xlri",
  "fore",
  "jims",
  "sharda-university",
  // Global Universities wide
  "universitat-bonn",
  "universitat-duisburg-essen",
  "emory-university",
  "illinois",
  "princeton",
  // FMCG & Consumer Brands wide
  "chuk-de",
  "dairy-fun",
  "lotus-herbals",
  "zoff",
  "kohinoor-foods",
  "saahaj",
  "hamdard",
  // Healthcare & Pharmaceuticals wide
  "abbott",
  "apex-laboratories",
  "aviorion",
  "coloplast",
  "samsung-medison",
  "baxter",
  "esaote",
  "redcliffe-labs",
  "hll-lifecare",
]);

export default function WhyNexGenPage() {
  useEffect(() => {
    setPageMetadata(
      "Why NexGen | 20+ Years Market Research Expertise & Ground Truth",
      "Discover why leading brands trust NexGen for empirical market research, 200+ cities coverage, DPDP Act compliance, and FactCheck verified data.",
      "/company/why-nexgen",
      "why choose NexGen, trusted market research firm, pan-India research agency, FactCheck data quality, DPDP compliant research India"
    );
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <main className="why-page-v2">
      {/* 1. HERO SECTION (Harmonized with About Page Dark Theme) */}
      <section className="why-hero-v2" aria-labelledby="why-hero-heading">
        {/* Glowing Ambient Orbit */}
        <div className="why-hero-v2__orbit" aria-hidden="true">
          <span className="why-hero-v2__orbit-dot" />
          <span className="why-hero-v2__orbit-dot why-hero-v2__orbit-dot--secondary" />
        </div>

        <div className="why-hero-v2__copy">
          <div className="why-hero-v2__kicker">
            <span className="why-hero-v2__kicker-line" aria-hidden="true" />
            <span>WHY NEXGEN</span>
          </div>

          <h1 id="why-hero-heading" className="why-hero-v2__title">
            Research that
            <br />
            turns evidence into
            <br />
            <span className="text-lime">decisive advantage.</span>
          </h1>

          <p className="why-hero-v2__desc">
            Since 2007, NexGen has bridged boardroom hypotheses and authentic ground reality across 200+ Indian cities—delivering decision-grade primary intelligence with senior-led rigor and uncompromised integrity.
          </p>

          <div className="why-hero-v2__actions">
            <Link to="/market-research-solutions-provider" className="why-btn-lime">
              Discover our solutions <AdvantageIcon name="arrow" />
            </Link>
            <span className="why-hero-v2__subtext">INDEPENDENT FIELDWORK · 20+ YEARS RIGOR</span>
          </div>
        </div>

        {/* Visual Showcase Card with Researcher Photo and Floating Badges */}
        <div className="why-hero-v2__visual" aria-label="NexGen research leadership and impact">
          <div className="why-hero-card">
            <div className="why-hero-card__frame">
              <img
                src="/images/about/researcher-hero.jpg"
                alt="NexGen research team conducting comprehensive market intelligence"
                className="why-hero-card__photo"
                loading="eager"
              />

              {/* Faint Background Chart Graphic */}
              <svg className="why-hero-card__bg-chart" viewBox="0 0 400 300" aria-hidden="true">
                <circle
                  cx="310"
                  cy="75"
                  r="42"
                  fill="none"
                  stroke="rgba(128, 203, 41, 0.28)"
                  strokeWidth="10"
                  strokeDasharray="160 90"
                />
                <path
                  d="M 50 150 Q 130 90 210 120 T 350 70"
                  fill="none"
                  stroke="rgba(128, 203, 41, 0.35)"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
                <circle cx="210" cy="120" r="4.5" fill="#80cb29" />
              </svg>

              <div className="why-hero-card__gradient" aria-hidden="true" />

              <div className="why-hero-card__caption">
                <span className="why-hero-card__caption-kicker">EVIDENCE IN ACTION</span>
                <p className="why-hero-card__caption-title">
                  Ground-truth intelligence. Boardroom clarity.
                </p>
              </div>
            </div>

            {/* Badge 1: 20+ Years Track Record */}
            <div className="why-hero-badge why-hero-badge--years">
              <span className="why-hero-badge__years-val">20+</span>
              <span className="why-hero-badge__years-lbl">YEARS IN FIELD</span>
            </div>

            {/* Badge 2: Research Confidence Bar Chart */}
            <div className="why-hero-badge why-hero-badge--confidence">
              <span className="why-hero-badge__conf-tag">DATA</span>
              <span className="why-hero-badge__conf-tag">AUTHENTICITY</span>
              <div className="why-hero-badge__chart" aria-hidden="true">
                <span className="bar bar--lime" style={{ height: "40%" }} />
                <span className="bar bar--lime" style={{ height: "60%" }} />
                <span className="bar bar--lime" style={{ height: "78%" }} />
                <span className="bar bar--lime" style={{ height: "92%" }} />
                <span className="bar bar--purple" style={{ height: "100%" }} />
              </div>
            </div>

            {/* Badge 3: 1,000+ Clients Served */}
            <div className="why-hero-badge why-hero-badge--clients">
              <span className="why-hero-badge__clients-val">1,000+</span>
              <span className="why-hero-badge__clients-lbl">CLIENTS SERVED</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL NARRATIVE (The NexGen Distinction) */}
      <section className="why-narrative-section">
        <div className="why-narrative-header">
          <span className="why-editorial-kicker">The NexGen Distinction</span>
          <h2>Reliable decisions require more than raw data—they demand uncompromised ground truth.</h2>
        </div>

        <div className="why-narrative-body">
          <div>
            <p>
              Across modern market research, strategic initiatives often stumble not from a shortage of data, but from evidence weakened by synthetic panels, fragmented sub-contracting, and detached desk analysis. <strong>NexGen was founded in 2007 to establish an uncompromising standard of research integrity</strong>—uniting senior-led methodological discipline with an extensive, in-house field footprint that spans every corner of the Indian subcontinent.
            </p>
            <p>
              We believe true market clarity begins directly in the field. Our full-time field supervisors and veteran interviewers operate across <strong>200+ cities</strong>—from Tier I financial epicenters to Tier II commercial centers and remote rural farming clusters. We do not rely on black-box third-party aggregators.
            </p>
          </div>
          <div>
            <p>
              Every respondent is rigorously authenticated through strict DPDP Act compliance, GPS tagging, and <strong>FactCheck multi-tier audio and telephonic back-check protocols</strong>. Whether conducting high-touch qualitative ethnography with specialized healthcare practitioners, executing large-scale CAPI quantitative studies, or forecasting demand in fast-moving consumer sectors, NexGen delivers empirical certainty.
            </p>
            <p>
              Over <strong>1,000+ clients served and 100+ colleges and universities supported</strong> partner with us because we don&apos;t just supply numbers—we translate complex real-world signals into definitive, board-ready strategic direction.
            </p>
          </div>
        </div>

        {/* 4 Foundation Pillars */}
        <div className="why-foundation-grid">
          {foundationPillars.map((item) => (
            <div key={item.num} className="why-foundation-card">
              <span className="why-foundation-card__num">{item.num}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. THE NEXGEN ADVANTAGE (Visual Recreation of User-Uploaded Screenshot) */}
      <section className="nexgen-advantage-section" aria-labelledby="advantage-title">
        <div className="advantage-header">
          <div>
            <div className="advantage-header__kicker">WHY NEXGEN</div>
            <h2 id="advantage-title" className="advantage-header__title">
              The NexGen advantage
            </h2>
          </div>
          <div className="advantage-header__logo-mark" aria-hidden="true">
            <img src="/images/logo.png" alt="NexGen Research Logo" onError={(e) => {
              (e.currentTarget as HTMLElement).style.display = "none";
            }} />
          </div>
        </div>

        {/* 5 Vertical Feature Cards */}
        <div className="advantage-cards-grid">
          {advantagePillars.map((pillar) => (
            <article key={pillar.title} className="advantage-card">
              <div className={`advantage-card__icon-wrapper advantage-card__icon-wrapper--${pillar.iconTone}`}>
                <AdvantageIcon name={pillar.icon} />
              </div>
              <h3 className="advantage-card__title">{pillar.title}</h3>
              <div className="advantage-card__badge">{pillar.badge}</div>
              <ul className="advantage-card__bullets">
                {pillar.bullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Spanning Deep Navy Bottom Banner */}
        <div className="advantage-bottom-banner">
          <p>Two decades of experience delivering success stories</p>
        </div>
      </section>

      {/* VERIFIED KEY METRICS */}
      <section className="ng-stats" id="scale" aria-labelledby="why-stats-title">
        <div className="ng-shell ng-stats-inner">
          <div className="ng-section-heading ng-section-heading-light">
            <p className="ng-eyebrow">By the numbers</p>
            <h2 id="why-stats-title">Experience That Delivers at Scale</h2>
            <p>
              Long-standing research capability, extensive verified panels, and nationwide fieldwork infrastructure across India.
            </p>
          </div>
          <div className="ng-metrics">
            {metrics.map(([value, label]) => (
              <div className="ng-metric" key={label}>
                <strong>{value}</strong>
                <p>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CLIENT LOGOS SECTION (Universal B&W Size & Predefined Categories) */}
      <section className="why-clients-section" aria-labelledby="clients-heading">
        <div className="why-clients-header">
          <h2 id="clients-heading">
            We support leaders and organizations shaping industries worldwide
          </h2>
          <p>
            From Fortune 500 multinationals and global strategy powerhouses to premier management institutes and research bodies, industry leaders rely on NexGen for authentic ground truth.
          </p>
        </div>

        {/* Client Category Groups */}
        <div className="why-clients-category-list">
          {clientsByCategory.map((group) => (
            <div
              key={group.category}
              className={`why-category-group why-category-group--${group.slug}`}
              id={group.slug}
            >
              <div className="why-category-group__header">
                <h3 className="why-category-group__title">{group.category}</h3>
              </div>
              <div className="why-category-group__grid">
                {group.clients.map((client) => {
                  const isFeaturedGroup =
                    group.slug === "iims" ||
                    group.slug === "leading-institutions" ||
                    group.slug === "global-universities" ||
                    group.slug === "fmcg" ||
                    group.slug === "healthcare";
                  const isWideLockup =
                    isFeaturedGroup && wideLogoSlugs.has(client.slug);
                  return (
                    <div
                      key={client.slug}
                      className={`why-client-logo ${isWideLockup ? "why-client-logo--wide" : ""}`}
                      title={`${client.name} — ${client.category}`}
                    >
                      <img
                        src={`${client.image}?v=4k`}
                        alt={`${client.name} logo`}
                        loading="lazy"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. CALL TO ACTION */}
      <PageCTA
        eyebrow="Choose evidence with integrity"
        title="Build your next strategic decision on a stronger research foundation."
        action="Start a research consultation"
      />
    </main>
  );
}

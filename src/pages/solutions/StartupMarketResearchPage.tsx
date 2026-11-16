import { useEffect, useState } from "react";
import { Link } from "react-router";
import PageCTA from "@/components/content/PageCTA";
import { setPageMetadata } from "@/lib/seo";
import "@/styles/startup-research.css";

// Startup clients from our client roster
const startupClients = [
  { name: "Dunzo", logo: "/images/clients/bw/dunzo.png" },
  { name: "WheelsEye", logo: "/images/clients/bw/wheelseye.png" },
  { name: "Quikr", logo: "/images/clients/bw/quikr.png" },
  { name: "Liqvid", logo: "/images/clients/bw/liqvid.png" },
  { name: "Redcliffe Labs", logo: "/images/clients/bw/redcliffe-labs.png" },
  { name: "Autodesk", logo: "/images/clients/bw/autodesk.png" },
];

// 3 Founder Dilemmas and NexGen Solutions
const founderDilemmas = [
  {
    pitfall: "The Fake Data Pitfall",
    title: "Unverified Online Panels & Biased Feedback",
    text: "Building core features or pivoting runway based on unverified online panels, duplicate survey responses, or unvalidated feedback is the fastest way to burn capital on unwanted products.",
    solutionTag: "FactCheck Audits",
    solutionText: "Verified ground respondents with GPS geo-tagging, audio-logged moderation, and strict 20%+ telephonic back-checks.",
    isSuccess: false,
  },
  {
    pitfall: "The Metro Bubble Pitfall",
    title: "Over-Indexing On Tier 1 Metro Demographics",
    text: "Assuming user habits in South Delhi or Indiranagar represent all of India creates fragile unit economics and stalls growth when trying to expand beyond early adopters.",
    solutionTag: "50+ Cities Reach",
    solutionText: "Direct PAN-India fieldwork spanning Tier 2, Tier 3, and semi-rural markets in 15+ regional languages.",
    isSuccess: false,
  },
  {
    pitfall: "The Agency Inertia Pitfall",
    title: "3-Month Legacy Research Timelines",
    text: "Traditional research conglomerates move too slowly for agile startup sprints, delivering 150-page theoretical slide decks long after product sprint deadlines have passed.",
    solutionTag: "Agile 7–14 Day Sprints",
    solutionText: "Agile research sprints delivering practical, decision-ready insights and verified primary data directly into your planning roadmap.",
    isSuccess: true,
  },
];

// 6 Core Startup Research Modules
const startupOfferings = [
  {
    badge: "Opportunity",
    title: "TAM, SAM & SOM Market Sizing",
    desc: "Calculate your true addressable market using empirical ground data rather than speculative top-down multiplier formulas.",
    deliverables: [
      "Empirical bottom-up customer counts & spending pools",
      "Geographic demand clustering across metro & non-metro India",
      "Regulatory feasibility & channel barrier mapping",
      "Defensible market sizing slides for VC pitch decks",
    ],
    link: "/feasibility-study-and-market-assessment",
    linkText: "Explore Feasibility Studies",
  },
  {
    badge: "Product Validation",
    title: "Product-Market Fit (PMF) & Concept Testing",
    desc: "Expose your MVP, wireframes, value propositions, and prototypes to real target ICPs before committing engineering sprints.",
    deliverables: [
      "Value proposition resonance & concept rejection audits",
      "Feature prioritization and preference ranking analysis",
      "Friction mapping across user onboarding workflows",
      "Pre-launch beta cohorts & early adopter discovery",
    ],
    link: "/product-and-innovation-research",
    linkText: "Explore Product Testing",
  },
  {
    badge: "Monetization",
    title: "Willingness-to-Pay (WTP) & Pricing Elasticity",
    desc: "Determine optimal price points, packaging tiers, and monetization architecture to maximize ARPU without stalling adoption.",
    deliverables: [
      "Van Westendorp Price Sensitivity Meter (PSM)",
      "Subscription vs. pay-per-use vs. freemium trade-offs",
      "Customer perceived value vs. alternative cost benchmarks",
      "Unit economics and gross margin sensitivity scenarios",
    ],
    link: "/pricing-research",
    linkText: "Explore Pricing Research",
  },
  {
    badge: "Competitive Edge",
    title: "Competitor Intelligence & Moat Mapping",
    desc: "Deconstruct incumbents and emerging rivals to uncover customer churn causes, feature gaps, and switching triggers.",
    deliverables: [
      "Feature-by-feature matrix and UX benchmarking",
      "Why customers leave incumbents (churn trigger analysis)",
      "Secret shopper audits of competitor pricing & sales journeys",
      "Identified white spaces and defensible brand positioning",
    ],
    link: "/resources/insights",
    linkText: "Explore Competitor Analysis",
  },
  {
    badge: "Audience Recruitment",
    title: "Niche B2B Decision-Maker & Consumer Recruitment",
    desc: "Engage hard-to-reach executives, technical buyers, healthcare practitioners, or hyper-specific consumer segments.",
    deliverables: [
      "Screened industry decision-makers, executives, and founders",
      "Verified B2B qualitative in-depth interviews (IDI)",
      "8M+ B2C Consumer Panel (80 Lakh+) with vernacular Tier 2/3 coverage",
      "Full video/audio recordings with verbatim transcripts",
    ],
    link: "/b2b-market-research-company",
    linkText: "Explore B2B Solutions",
  },
  {
    badge: "Fundraising",
    title: "Investor Pitch Deck Data Readiness",
    desc: "Equip your fundraising materials with independent, third-party validated primary data that institutional investors trust.",
    deliverables: [
      "Third-party validated traction and willingness-to-pay metrics",
      "Audited customer satisfaction (CSAT) and NPS baselines",
      "Independent market validation summary signed by NexGen",
      "Reliable customer data for investor due diligence",
    ],
    link: "/contact",
    linkText: "Request Pitch Deck Support",
  },
];

// Startup Lifecycle Stages
const lifecycleStages = [
  {
    stage: "Stage 01",
    title: "Idea & Discovery",
    focus: "Problem Validation",
    points: [
      "Is the customer pain acute enough for people to pay?",
      "Problem exploration in-depth interviews (IDI)",
      "Desk research & preliminary TAM calculation",
      "Persona profiling & early adopter validation",
    ],
  },
  {
    stage: "Stage 02",
    title: "MVP & Seed",
    focus: "Concept & PMF Validation",
    points: [
      "Prototype walkthroughs & usability testing clinics",
      "Van Westendorp willingness-to-pay pricing surveys",
      "Feature prioritization & MVP scope optimization",
      "Early pitch deck market evidence generation",
    ],
  },
  {
    stage: "Stage 03",
    title: "Go-To-Market & Series A",
    focus: "Customer Acquisition & Scale",
    points: [
      "Customer journey mapping & conversion bottleneck audits",
      "Tier 2 / Tier 3 regional market expansion feasibility",
      "Channel partner & dealer network recruitment studies",
      "Competitor switching trigger & churn analysis",
    ],
  },
  {
    stage: "Stage 04",
    title: "Growth & Expansion",
    focus: "Retention & Defensibility",
    points: [
      "Continuous brand health & NPS benchmarking",
      "Category extension & multi-product launch validation",
      "Customer lifetime value (LTV) driver diagnostics",
      "Pan-India market universe & retail outlet mapping",
    ],
  },
];

// Methodologies Startups Rely On
const methodologies = [
  {
    kicker: "Qualitative Insight",
    title: "In-Depth Interviews (IDI)",
    desc: "1-on-1 confidential deep dives with CXOs, tech buyers, or target consumers to unearth hidden motivations.",
    path: "/in-depth-interview",
  },
  {
    kicker: "Group Dynamics",
    title: "Focus Group Discussions (FGD)",
    desc: "Moderated discussions to test brand concepts, packaging appeal, and creative positioning in real time.",
    path: "/focus-group-discussion",
  },
  {
    kicker: "Rapid Quantitative",
    title: "Computer-Assisted Web (CAWI)",
    desc: "Fast, mobile-optimized online surveys with verified screeners for rapid proposition validation.",
    path: "/cawi",
  },
  {
    kicker: "Physical Trials",
    title: "Central Location Tests (CLT)",
    desc: "Controlled blind product comparisons and sensory evaluations in secure test facilities.",
    path: "/central-location-test",
  },
  {
    kicker: "Real-World Usage",
    title: "In-Home Usage Testing (IHUT)",
    desc: "Placing physical products into real households to measure repeat usage, satisfaction, and shelf-life.",
    path: "/ihut",
  },
  {
    kicker: "Ground Audit",
    title: "Mystery Shopping",
    desc: "Auditing competitor retail stores, sales channels, and customer support standards undercover.",
    path: "/mystery-shopping",
  },
];

// Case Snapshots
const caseSnapshots = [
  {
    sector: "B2B Logistics & Tech Startup",
    metric: "1,000+",
    metricLabel: "Freelance Researchers in Our Network",
    summary:
      "Multi-city qualitative and quantitative in-field interviews across regional logistics hubs to diagnose driver app friction and optimize onboarding workflows.",
  },
  {
    sector: "Healthtech & Diagnostic Platform",
    metric: "~1.2M",
    metricLabel: "Doctors in Our Panel",
    summary:
      "Nationwide healthcare practitioner engagement to validate willingness-to-pay for SaaS diagnostics and equip founders with defensible investor diligence data.",
  },
  {
    sector: "Consumer & D2C Brands",
    metric: "8M+",
    metricLabel: "B2C Consumer Panel (80 Lakh+)",
    summary:
      "Central Location Testing (CLT) and in-home usage testing across metros and Tier 2/3 cities, fine-tuning product proposition, taste profiling, and pricing before launch.",
  },
];

// FAQs
const faqs = [
  {
    q: "How fast can NexGen complete a startup research study?",
    a: "We understand that startups run on tight sprint cycles. While legacy agencies take 8 to 12 weeks, our agile startup research sprints typically deliver verified qualitative or quantitative findings within 7 to 14 business days, with preliminary check-in findings shared mid-sprint.",
  },
  {
    q: "Can NexGen help us prepare data for our venture capital pitch deck?",
    a: "Yes. Many founders partner with NexGen specifically to replace speculative estimates with defensible, third-party validated primary data on TAM/SAM/SOM, customer willingness-to-pay, and customer NPS that investors and diligence teams trust.",
  },
  {
    q: "How do you guarantee data authenticity and respondent quality?",
    a: "Every single respondent recruited by NexGen undergoes our proprietary FactCheck quality protocol. We use GPS geofencing on ground interviews, verify identities via phone, perform audio monitoring, and conduct mandatory 20%+ telephonic re-interviews to guarantee authentic and validated data.",
  },
  {
    q: "What sample sizes do you recommend for early-stage startups?",
    a: "We believe in pragmatic research. For B2B discovery, 15 to 25 senior decision-maker in-depth interviews (IDIs) often yield critical patterns. For consumer quantitative validation, 300 to 1,000 highly targeted respondents provide statistically robust confidence without draining your budget.",
  },
  {
    q: "Can you reach consumers and businesses outside major metros like Delhi and Mumbai?",
    a: "Absolutely. Incorporated since 2007 and operating from Delhi, NexGen maintains an active field network of 1,000+ freelance researchers across 50+ regional hubs and 50+ cities and towns spanning Tier 2, Tier 3, and semi-rural India, with native interviewers proficient in Hindi, Tamil, Telugu, Kannada, Bengali, Marathi, Gujarati, and other regional languages.",
  },
];

export default function StartupMarketResearchPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    setPageMetadata(
      "Startup market research service provider company in India | Nexgen",
      "Nexgen provides market analysis, competitor research, feasibility studies, and growth insights for the startups.",
      "/startup-market-research",
      "start-up research services, startup market research, competitor research, feasibility studies, business growth insights"
    );
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <main className="startup-page">
      {/* 1. HERO SECTION */}
      <section className="startup-hero">
        <div className="startup-hero__orbit" aria-hidden="true">
          <span className="startup-hero__orbit-dot" />
        </div>

        <div className="startup-hero__copy">
          <div className="startup-hero__kicker">
            <span className="startup-hero__kicker-line" aria-hidden="true" />
            <span>SOLUTIONS / START-UP RESEARCH</span>
          </div>

          <h1 className="startup-hero__title">
            Ground-truth research for{" "}
            <span className="text-lime">high-growth startups.</span>
          </h1>

          <p className="startup-hero__desc">
            De-risk product decisions, validate product-market fit, and uncover
            defensible customer willingness-to-pay. NexGen bridges the gap
            between boardroom assumptions and ground reality across 50+ Indian
            cities with rapid 7–14 day sprints.
          </p>

          <div className="startup-hero__actions">
            <Link to="/contact" className="startup-btn-lime">
              Schedule Founder Consultation
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <Link
              to="/market-research-solutions-provider"
              className="startup-btn-outline"
            >
              Explore All Solutions
            </Link>
          </div>

          <div className="startup-hero__highlights">
            <div className="startup-hero__highlight-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>7–14 Day Sprint Delivery</span>
            </div>
            <div className="startup-hero__highlight-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>FactCheck Verified Data</span>
            </div>
            <div className="startup-hero__highlight-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>50+ Cities & Vernacular Reach</span>
            </div>
          </div>
        </div>

        {/* Visual Card */}
        <div className="startup-hero__visual">
          <div className="startup-hero-card">
            <div className="startup-hero-card__frame">
              <img
                src="/images/research-document.jpg"
                alt="Startup market research data analysis"
                className="startup-hero-card__photo"
              />
              <div className="startup-hero-card__gradient" aria-hidden="true" />
              <div className="startup-hero-card__caption">
                <span className="startup-hero-card__caption-tag">
                  Evidence-Driven PMF
                </span>
                <p className="startup-hero-card__caption-title">
                  Real customer signals before committing code & capital.
                </p>
              </div>
            </div>

            {/* Badge 1: Speed */}
            <div className="startup-badge startup-badge--top-right">
              <span className="startup-badge__stat">7-14</span>
              <span className="startup-badge__label">
                Day Rapid
                <br />
                Sprints
              </span>
            </div>

            {/* Badge 2: Ground Truth */}
            <div className="startup-badge startup-badge--bottom-left">
              <span className="startup-badge__stat">Verified</span>
              <span className="startup-badge__label">
                FactCheck
                <br />
                Authenticity
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CLIENTS LOGO RAIL */}
      <section className="startup-clients-section">
        <div className="startup-clients-header">
          <span>Trusted by High-Growth Startups & Technology Scale-Ups</span>
        </div>
        <div className="startup-clients-grid">
          {startupClients.map((client) => (
            <div key={client.name} className="startup-client-item" title={client.name}>
              <img src={client.logo} alt={`${client.name} logo`} />
            </div>
          ))}
        </div>
      </section>

      {/* 3. THE FOUNDER DILEMMA / DE-RISKING */}
      <section className="startup-dilemma-section">
        <div className="startup-section-intro">
          <span className="startup-kicker">The Founder Dilemma</span>
          <h2 className="startup-section-title">
            Don’t build in an echo chamber. De-risk your critical bets.
          </h2>
          <p className="startup-section-body">
            Over 40% of startups fail because they build something the market does
            not truly need or will not pay for. NexGen replaces guesswork with
            uncompromised ground truth.
          </p>
        </div>

        <div className="startup-dilemma-grid">
          {founderDilemmas.map((item, idx) => (
            <div key={idx} className="startup-dilemma-card">
              <div
                className={`startup-dilemma-card__icon ${
                  item.isSuccess
                    ? "startup-dilemma-card__icon--success"
                    : "startup-dilemma-card__icon--danger"
                }`}
              >
                {item.isSuccess ? (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                ) : (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <line x1="12" y1="16" x2="12.01" y2="16" />
                  </svg>
                )}
              </div>
              <span className="startup-dilemma-card__pitfall">{item.pitfall}</span>
              <h3 className="startup-dilemma-card__title">{item.title}</h3>
              <p className="startup-dilemma-card__text">{item.text}</p>
              <div className="startup-dilemma-card__solution">
                <span className="startup-dilemma-card__solution-pill">
                  {item.solutionTag}
                </span>
                <span className="startup-dilemma-card__solution-text">
                  {item.solutionText}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. CORE STARTUP RESEARCH */}
      <section className="startup-offerings-section">
        <div className="startup-section-intro">
          <span className="startup-kicker">Start-up Research</span>
          <h2 className="startup-section-title">
            Tailored research modules built for lean execution.
          </h2>
          <p className="startup-section-body">
            Modular, high-velocity intelligence designed to give founders, product
            leaders, and investors empirical confidence at every key pivot.
          </p>
        </div>

        <div className="startup-offerings-grid">
          {startupOfferings.map((offering, idx) => (
            <div key={idx} className="startup-offering-card">
              <div className="startup-offering-card__header">
                <span className="startup-offering-card__badge">
                  {offering.badge}
                </span>
                <div className="startup-offering-card__icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                </div>
              </div>
              <h3 className="startup-offering-card__title">{offering.title}</h3>
              <p className="startup-offering-card__desc">{offering.desc}</p>
              <ul className="startup-offering-card__deliverables">
                {offering.deliverables.map((item, dIdx) => (
                  <li key={dIdx}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link to={offering.link} className="startup-offering-card__link">
                <span>{offering.linkText}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 5. STARTUP LIFECYCLE ROADMAP */}
      <section className="startup-lifecycle-section">
        <div className="startup-section-intro">
          <span className="startup-kicker" style={{ color: "#80cb29" }}>
            The Growth Lifecycle
          </span>
          <h2 className="startup-section-title" style={{ color: "#ffffff" }}>
            Research aligned with your funding & traction milestones.
          </h2>
          <p className="startup-section-body" style={{ color: "rgba(255, 255, 255, 0.82)" }}>
            Different stages require different evidence. Here is how NexGen
            supports your team from pre-seed ideation to national scale.
          </p>
        </div>

        <div className="startup-lifecycle-grid">
          {lifecycleStages.map((stage, idx) => (
            <div key={idx} className="startup-lifecycle-card">
              <span className="startup-lifecycle-card__stage-num">
                {stage.stage}
              </span>
              <h3 className="startup-lifecycle-card__title">{stage.title}</h3>
              <div className="startup-lifecycle-card__focus">{stage.focus}</div>
              <ul className="startup-lifecycle-card__list">
                {stage.points.map((pt, pIdx) => (
                  <li key={pIdx}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 6. METHODOLOGIES FOR STARTUPS */}
      <section className="startup-methods-section">
        <div className="startup-section-intro">
          <span className="startup-kicker">Research Tooling</span>
          <h2 className="startup-section-title">
            The methodologies high-growth startups rely on.
          </h2>
          <p className="startup-section-body">
            Rigorous qualitative exploration to discover the &ldquo;why&rdquo;, combined with
            scalable quantitative measurement to confirm the &ldquo;how many&rdquo;.
          </p>
        </div>

        <div className="startup-methods-grid">
          {methodologies.map((m, idx) => (
            <Link key={idx} to={m.path} className="startup-method-card">
              <span className="startup-method-card__kicker">{m.kicker}</span>
              <h3 className="startup-method-card__title">{m.title}</h3>
              <p className="startup-method-card__desc">{m.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. CASE STUDY IMPACT SNAPSHOTS */}
      <section className="startup-cases-section">
        <div className="startup-section-intro">
          <span className="startup-kicker">Proven Impact</span>
          <h2 className="startup-section-title">
            Real outcomes from startup research in action.
          </h2>
          <p className="startup-section-body">
            How data-driven founders converted ground intelligence into measurable
            commercial traction and successful financing rounds.
          </p>
        </div>

        <div className="startup-cases-grid">
          {caseSnapshots.map((cs, idx) => (
            <div key={idx} className="startup-case-card">
              <span className="startup-case-card__sector">{cs.sector}</span>
              <div className="startup-case-card__metric">{cs.metric}</div>
              <div className="startup-case-card__metric-label">
                {cs.metricLabel}
              </div>
              <p className="startup-case-card__summary">{cs.summary}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. FOUNDER FAQ ACCORDION */}
      <section className="startup-faq-section">
        <div className="startup-section-intro">
          <span className="startup-kicker">Founder FAQs</span>
          <h2 className="startup-section-title">
            Frequently asked questions by founders & product leaders.
          </h2>
        </div>

        <div className="startup-faq-container">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="startup-faq-item">
                <button
                  type="button"
                  className={`startup-faq-button ${isOpen ? "startup-faq-button--open" : ""}`}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                >
                  <span>{faq.q}</span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                {isOpen && (
                  <div className="startup-faq-answer">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 9. PAGE CTA */}
      <PageCTA
        kicker="Ready to validate your next milestone?"
        title="Replace assumptions with decision-grade ground truth."
        description="Share your research objectives, timeline, or upcoming pitch deck requirements. Our senior research team will design a customized, founder-friendly sprint proposal within 24–48 hours."
        primaryAction={{
          label: "Discuss Your Startup Research",
          href: "/contact",
        }}
        secondaryAction={{
          label: "Start Research Consultation",
          href: "/contact",
        }}
      />
    </main>
  );
}

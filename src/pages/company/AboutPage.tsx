import { useEffect } from "react";
import { Link } from "react-router";
import PageCTA from "@/components/content/PageCTA";
import { setPageMetadata } from "@/lib/seo";
import "@/styles/about.css";

type IconName =
  | "arrow"
  | "building"
  | "chart"
  | "check"
  | "compass"
  | "flag"
  | "globe"
  | "handshake"
  | "health"
  | "hospital"
  | "pin"
  | "people"
  | "projects"
  | "pulse"
  | "scale"
  | "spark"
  | "technology"
  | "university";

function Icon({ name }: { name: IconName }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: (
      <>
        <path d="M4 12h15" />
        <path d="m14 7 5 5-5 5" />
      </>
    ),
    building: (
      <>
        <rect x="5" y="3" width="14" height="18" rx="1" />
        <path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3" />
      </>
    ),
    chart: (
      <>
        <path d="M5 19V9M12 19V5M19 19v-7" />
        <path d="M3 19h18" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    compass: (
      <>
        <circle cx="12" cy="12" r="8" />
        <path d="m15.5 8.5-2.1 4.9-4.9 2.1 2.1-4.9 4.9-2.1Z" />
      </>
    ),
    flag: (
      <>
        <path d="M5 21V4" />
        <path d="M5 5c4-3 7 3 13 0v9c-6 3-9-3-13 0" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.3 2.5 3.5 5.5 3.5 9S14.3 18.5 12 21c-2.3-2.5-3.5-5.5-3.5-9S9.7 5.5 12 3Z" />
      </>
    ),
    handshake: (
      <>
        <path d="M3 9h4l3-3 3 1 4 4" />
        <path d="m8 12 5 5c.8.8 2.2-.4 1.4-1.2M11 15l2.5 2.5c.8.8 2-.3 1.3-1.1M14 13l2 2c.8.8 2-.4 1.2-1.2l-5-5" />
        <path d="M3 8v8h3l2-2M21 8v8h-4" />
      </>
    ),
    health: (
      <>
        <path d="M9 4h6v16H9z" />
        <path d="M4 9h16v6H4z" />
      </>
    ),
    hospital: (
      <>
        <path d="M5 21V6h14v15M3 21h18" />
        <path d="M10 6V3h4v3M10 10h4M12 8v4M8 15h2M14 15h2M10 21v-4h4v4" />
      </>
    ),
    pin: (
      <>
        <path d="M12 22s7-6.1 7-13a7 7 0 1 0-14 0c0 6.9 7 13 7 13Z" />
        <circle cx="12" cy="9" r="2.5" />
      </>
    ),
    people: (
      <>
        <circle cx="9" cy="8" r="3" />
        <circle cx="17" cy="10" r="2" />
        <path d="M3 20c.3-4 2.3-6 6-6s5.7 2 6 6M15 15c3.3 0 5.1 1.7 5.5 5" />
      </>
    ),
    projects: (
      <>
        <rect x="3" y="4" width="6" height="6" rx="1" />
        <rect x="15" y="4" width="6" height="6" rx="1" />
        <rect x="9" y="15" width="6" height="6" rx="1" />
        <path d="M9 7h6M6 10v2.5h6V15M18 10v2.5h-6" />
      </>
    ),
    pulse: <path d="M3 12h4l2-5 4 10 2-5h6" />,
    scale: (
      <>
        <path d="M12 4v16M5 7h14M7 7l-4 7h8L7 7ZM17 7l-4 7h8l-4-7Z" />
      </>
    ),
    spark: (
      <>
        <path d="m12 2 1.5 5.2L19 9l-5.5 1.8L12 16l-1.5-5.2L5 9l5.5-1.8L12 2Z" />
        <path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z" />
      </>
    ),
    technology: (
      <>
        <rect x="3" y="4" width="18" height="13" rx="2" />
        <path d="M8 21h8M12 17v4M8 10l2-2M8 10l2 2M16 8l-2 4" />
      </>
    ),
    university: (
      <>
        <path d="m3 9 9-5 9 5-9 5-9-5Z" />
        <path d="M6 12v6M10 14v4M14 14v4M18 12v6M4 21h16M5 18h14" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

const milestones = [
  {
    year: "2007",
    title: "NexGen begins",
    text: "NexGen is incorporated and starts its research journey from Delhi.",
    icon: "spark" as const,
    iconTone: "blue",
  },
  {
    year: "2008",
    title: "Healthcare expertise",
    text: "A dedicated healthcare research division launches across India.",
    icon: "health" as const,
    iconTone: "green",
  },
  {
    year: "2010",
    title: "Pan-India reach",
    text: "50+ cities covered by 2010, supported by three operational offices.",
    icon: "globe" as const,
    iconTone: "orange",
  },
  {
    year: "2012",
    title: "Research at scale",
    text: "One million surveys are successfully completed within a single calendar year.",
    icon: "chart" as const,
    iconTone: "purple",
  },
  {
    year: "2014",
    title: "Healthcare intelligence",
    text: "60,000 hospitals in our database and ~1.2M doctors panel established.",
    icon: "pulse" as const,
    iconTone: "blue",
  },
  {
    year: "2017",
    title: "Secondary research",
    text: "A specialist secondary and desk research division is established.",
    icon: "compass" as const,
    iconTone: "green",
  },
  {
    year: "2020",
    title: "Digital transformation",
    text: "NexGen develops its proprietary online survey platform and goes paperless.",
    icon: "technology" as const,
    iconTone: "orange",
  },
  {
    year: "2022",
    title: "Academic partnerships",
    text: "100+ colleges and universities supported with professional fieldwork and research data around the world.",
    icon: "people" as const,
    iconTone: "purple",
  },
  {
    year: "2024",
    title: "NexGen WORLD",
    text: "Multidimensional research services launch under the NexGen WORLD platform.",
    icon: "globe" as const,
    iconTone: "blue",
  },
  {
    year: "2025",
    title: "A new chapter",
    text: "NexGen DIGITAL opens a new branch in Haldwani and extends the company’s capabilities.",
    icon: "spark" as const,
    iconTone: "green",
  },
];

const insightServices = [
  "Market analysis & competitive intelligence",
  "Customer insights & behaviour analysis",
  "Product development & testing",
  "Market sizing & forecasting",
  "Brand strategy & positioning",
  "Emerging market research",
];

const dataServices = [
  "Primary data collection",
  "Online data collection",
  "Secondary & desk research",
  "FGDs, IDIs & ethnography",
  "Moderation & transcription",
  "Translation services",
  "Survey programming",
  "Data tabulation & analysis",
];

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

export default function AboutPage() {
  useEffect(() => {
    setPageMetadata(
      "Market Research Consulting | Market Survey Consultants",
      "NexGen offers market research consulting services with strategic insights to help businesses identify opportunities and drive growth.",
      "/company/about",
      "market research consulting, market survey consultants, about NexGen Market Research, strategic market insights India"
    );
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <main className="about-page">
      {/* 1. HERO SECTION */}
      <section className="about-editorial-hero" aria-labelledby="about-hero-heading">
        {/* Clean Background Orbit with Single Glowing Node */}
        <div className="about-editorial-hero-orbit" aria-hidden="true">
          <span className="about-editorial-hero-orbit__dot" />
        </div>

        <div className="about-editorial-hero__copy">
          <div className="about-editorial-hero__kicker">
            <span className="about-editorial-hero__kicker-line" aria-hidden="true" />
            <span>ABOUT NEXGEN</span>
          </div>
          <h1 id="about-hero-heading" className="about-editorial-hero__title">
            Research that
            <br />
            moves
            <br />
            <span className="text-lime">decisions forward.</span>
          </h1>
          <p className="about-editorial-hero__desc">
            Since 2007, we have helped organisations turn complex markets, human behaviour and
            changing expectations into clear, actionable direction.
          </p>
          <div className="about-editorial-hero__actions">
            <Link to="/field-data-work-services" className="about-button about-button--lime">
              Discover our services <Icon name="arrow" />
            </Link>
            <span className="about-editorial-hero__subtext">INDEPENDENT RESEARCH. PAN-INDIA REACH.</span>
          </div>
        </div>

        <div className="about-editorial-hero__visual" aria-label="NexGen research leadership and impact">
          <div className="about-hero-card">
            {/* Arched Inner Container holding high-res photo and subtle background chart */}
            <div className="about-hero-card__frame">
              <img
                src="/images/about/researcher-hero.jpg"
                alt="NexGen market research leader analyzing data on a laptop with 200+ cities covered and 5,000+ projects delivered"
                className="about-hero-card__photo"
                loading="eager"
              />

              {/* Faint background chart graphic behind subject */}
              <svg className="about-hero-card__bg-chart" viewBox="0 0 400 300" aria-hidden="true">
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

              {/* Bottom dark gradient overlay for text readability */}
              <div className="about-hero-card__gradient" aria-hidden="true" />

              {/* Bottom Caption inside card */}
              <div className="about-hero-card__caption">
                <span className="about-hero-card__caption-kicker">EVIDENCE IN ACTION</span>
                <p className="about-hero-card__caption-title">
                  Human understanding, powered by data.
                </p>
              </div>
            </div>

            {/* Badge 1: 200+ Cities Covered (floating top-left on curve) */}
            <div className="about-hero-badge about-hero-badge--cities">
              <span className="about-hero-badge__cities-val">200+</span>
              <span className="about-hero-badge__cities-lbl">CITIES COVERED</span>
            </div>

            {/* Badge 2: Research Confidence (tucked top-right inside card frame) */}
            <div className="about-hero-badge about-hero-badge--confidence">
              <span className="about-hero-badge__conf-tag">RESEARCH</span>
              <span className="about-hero-badge__conf-tag">CONFIDENCE</span>
              <div className="about-hero-badge__chart" aria-hidden="true">
                <span className="bar bar--lime" style={{ height: "35%" }} />
                <span className="bar bar--lime" style={{ height: "55%" }} />
                <span className="bar bar--lime" style={{ height: "72%" }} />
                <span className="bar bar--lime" style={{ height: "88%" }} />
                <span className="bar bar--purple" style={{ height: "100%" }} />
              </div>
            </div>

            {/* Badge 3: 5,000+ Projects Delivered (floating bottom-right) */}
            <div className="about-hero-badge about-hero-badge--projects">
              <span className="about-hero-badge__proj-val">5,000+</span>
              <span className="about-hero-badge__proj-lbl">PROJECTS DELIVERED</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INTRO SECTION */}
      <section className="about-intro" aria-labelledby="about-intro-heading">
        <div className="about-intro__statement">
          <span className="about-kicker about-kicker--dark">Who we are</span>
          <h2 id="about-intro-heading">Insight begins with the right question.</h2>
        </div>
        <div className="about-intro__copy">
          <p>
            NexGen Market Research Services was founded with a vision to empower organisations with
            actionable insight. Our seasoned professionals combine proven methodologies with modern
            technology to deliver accurate, timely information.
          </p>
          <p>
            We do not begin with a preferred method. We begin with the decision you need to make,
            then build the clearest and most responsible path to the evidence through our{" "}
            <Link to="/market-research-solutions-provider" className="inline-keyword-link">
              market research solutions
            </Link>{" "}
            and deep{" "}
            <Link to="/consumer-insights-research" className="inline-keyword-link">
              consumer insights research
            </Link>
            .
          </p>
        </div>
      </section>

      {/* 3. CORE PRINCIPLES */}
      <section className="about-principles" aria-label="NexGen principles">
        <article className="about-principle">
          <span className="about-icon about-icon--blue">
            <Icon name="spark" />
          </span>
          <div>
            <span className="about-principle__kicker">Meaningful outcomes</span>
            <h3>Actionable insights</h3>
            <p>Research designed to drive strategic decisions, not sit on a shelf.</p>
          </div>
        </article>
        <article className="about-principle">
          <span className="about-icon about-icon--purple">
            <Icon name="scale" />
          </span>
          <div>
            <span className="about-principle__kicker">Research you can trust</span>
            <h3>Ethical & transparent</h3>
            <p>Integrity and full transparency in every operation and recommendation.</p>
          </div>
        </article>
        <article className="about-principle">
          <span className="about-icon about-icon--orange">
            <Icon name="technology" />
          </span>
          <div>
            <span className="about-principle__kicker">Modern by design</span>
            <h3>Technology-led</h3>
            <p>Advanced methods, an in-house survey platform and advanced statistical analytics.</p>
          </div>
        </article>
      </section>

      {/* 4. SHOWCASE / RESEARCH IN MOTION */}
      <section className="about-showcase" aria-labelledby="showcase-heading">
        <div className="about-showcase__heading">
          <div>
            <span className="about-kicker about-kicker--dark">Research in motion</span>
            <h2 id="showcase-heading">From real conversations to clear direction.</h2>
          </div>
        </div>
        <div className="about-showcase__grid">
          <article className="about-story-card about-story-card--main">
            <img
              src="/images/fieldwork-context.jpg"
              alt="Researcher conducting fieldwork in an Indian market"
              loading="lazy"
            />
            <span className="about-story-card__veil" />
            <div className="about-story-card__content">
              <span>Pan-India fieldwork</span>
              <h3>Close to the people and places shaping every market.</h3>
              <p>Local context, trained teams and consistent quality across 200+ Indian cities.</p>
            </div>
          </article>
          <article className="about-story-card about-story-card--small">
            <img
              src="/images/group-discussion.png"
              alt="A moderated consumer focus group discussion"
              loading="lazy"
            />
            <span className="about-story-card__veil" />
            <div className="about-story-card__content">
              <span>Qualitative depth</span>
              <h3>Hear the story behind the answer.</h3>
            </div>
          </article>
          <article className="about-story-card about-story-card--small">
            <img
              src="/images/research-document.jpg"
              alt="Executive research reports and decision data analysis"
              loading="lazy"
            />
            <span className="about-story-card__veil" />
            <div className="about-story-card__content">
              <span>Decision-ready outputs</span>
              <h3>Evidence shaped for action.</h3>
            </div>
          </article>
          <aside className="about-showcase__quote">
            <Icon name="spark" />
            <blockquote>
              “The best research doesn’t just describe what is happening. It helps you decide what
              to do next.”
            </blockquote>
            <span>NexGen research philosophy</span>
          </aside>
        </div>
      </section>

      {/* 5. EXPERIENCE THAT DELIVERS AT SCALE (By The Numbers) */}
      <section className="ng-stats" id="scale" aria-labelledby="ng-stats-title">
        <div className="ng-stats-glow" />
        <div className="ng-shell ng-stats-inner">
          <div className="ng-section-heading ng-section-heading-light">
            <p className="ng-eyebrow">By the numbers</p>
            <h2 id="ng-stats-title">Experience That Delivers at Scale</h2>
            <p>
              Long-standing research capability, extensive panels and nationwide{" "}
              <Link to="/data-collection-services" className="inline-keyword-link">
                primary data collection services
              </Link>{" "}
              across India.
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

      {/* 6. SERVICES SUITE */}
      <section className="about-services" id="services" aria-labelledby="services-heading">
        <div className="about-services__heading">
          <div className="about-services__kicker-wrap">
            <span className="about-services__kicker-dot" aria-hidden="true" />
            <span className="about-services__kicker">Our service suite</span>
          </div>
          <h2 id="services-heading">One partner, from question to clarity.</h2>
          <p className="about-services__desc">
            From strategic discovery and brand positioning to large-scale primary fieldwork across
            India, we provide end-to-end research intelligence under one accountable roof.
          </p>

          <div className="about-services__features">
            <div className="about-services__feature">
              <span className="about-services__feature-icon">
                <Icon name="globe" />
              </span>
              <div>
                <strong>Pan-India Field Reach</strong>
                <small>200+ cities &amp; rural enumeration centers</small>
              </div>
            </div>
            <div className="about-services__feature">
              <span className="about-services__feature-icon">
                <Icon name="check" />
              </span>
              <div>
                <strong>Decision-Grade Integrity</strong>
                <small>FactCheck quality framework &amp; ISO 9001 certified</small>
              </div>
            </div>
          </div>

          <div className="about-services__cta-box">
            <Link to="/contact" className="about-services__cta-link">
              Discuss Your Research Scope <Icon name="arrow" />
            </Link>
          </div>
        </div>

        <div className="about-services__columns">
          {/* Card 1: Insight Services */}
          <article className="about-services__card about-services__insight">
            <div className="about-services__card-header">
              <span className="about-services__pill about-services__pill--purple">Strategic Advisory</span>
              <h3>Insight Services</h3>
              <p>Senior-led research design and deep analysis to inform mission-critical decisions.</p>
            </div>
            <ul className="about-services__list">
              {insightServices.map((service) => (
                <li key={service} className="about-services__item">
                  <span className="about-services__item-icon about-services__item-icon--arrow">
                    <Icon name="arrow" />
                  </span>
                  <span>{service}</span>
                </li>
              ))}
            </ul>
            <div className="about-services__card-footer">
              <span className="about-services__badge">
                <Icon name="spark" /> Senior research directors on every study
              </span>
            </div>
          </article>

          {/* Card 2: End-to-End Data Services */}
          <article className="about-services__card about-services__data">
            <div className="about-services__card-header">
              <span className="about-services__pill about-services__pill--green">Field &amp; Operations</span>
              <h3>End-to-End Data Services</h3>
              <p>Rigorous, pan-India data collection and processing with strict validation protocols.</p>
            </div>
            <ul className="about-services__list">
              {dataServices.map((service) => (
                <li key={service} className="about-services__item">
                  <span className="about-services__item-icon about-services__item-icon--check">
                    <Icon name="check" />
                  </span>
                  <span>{service}</span>
                </li>
              ))}
            </ul>
            <div className="about-services__card-footer">
              <span className="about-services__badge">
                <Icon name="scale" /> 100% auditable fieldwork with geo-stamping
              </span>
            </div>
          </article>
        </div>
      </section>

      {/* 8. JOURNEY TIMELINE */}
      <section className="about-journey" id="journey" aria-labelledby="journey-heading">
        <div className="about-section-heading">
          <div>
            <span className="about-kicker about-kicker--dark">Our journey</span>
            <h2 id="journey-heading">Growing with every question we answer.</h2>
          </div>
          <p>
            From a focused Delhi operation to a multidimensional research partner, every milestone
            reflects a new capability, a wider reach and a deeper commitment to useful evidence.
          </p>
        </div>
        <div className="about-timeline-wrap">
          <div className="about-timeline-list">
            {milestones.map((milestone, index) => {
              const isEven = index % 2 === 0;
              const isLatest = index === milestones.length - 1;

              return (
                <div
                  className={`about-timeline-item ${isEven ? "about-timeline-item--left" : "about-timeline-item--right"} ${isLatest ? "is-current" : ""}`}
                  key={milestone.year}
                >
                  <article className="about-timeline-card">
                    <div className="about-timeline-card__header">
                      <span className={`about-timeline-card__icon about-icon--${milestone.iconTone}`}>
                        <Icon name={milestone.icon} />
                      </span>
                      <div>
                        <span className="about-timeline-card__year">{milestone.year}</span>
                        <h3>{milestone.title}</h3>
                      </div>
                    </div>
                    <p>{milestone.text}</p>
                  </article>
                  <span className="about-timeline-item__node" aria-hidden="true" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA */}
      <PageCTA
        eyebrow="Choose evidence with integrity"
        title="Build your next decision on a stronger research foundation."
        action="Start a research project"
      />
    </main>
  );
}

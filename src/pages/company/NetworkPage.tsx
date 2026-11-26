import { useEffect, useState } from "react"
import { Link } from "react-router"
import IndiaNetworkMap from "@/components/network/IndiaNetworkMap"
import PageCTA from "@/components/content/PageCTA"
import { setPageMetadata } from "@/lib/seo"
import "@/styles/network.css"

export default function NetworkPage() {
  const [selectedOffice, setSelectedOffice] = useState<string>("Delhi")

  useEffect(() => {
    setPageMetadata(
      "Pan-India Field Network & Nationwide Market Research Presence",
      "Discover NexGen's PAN-India research presence across 200+ cities, 3 strategic offices (Delhi, Haldwani, Lucknow), 1,000+ field researchers, and deep Tier II, III & rural reach.",
      "/company/pan-india-network",
      "pan india field network, market research network India, rural market research tier 2 tier 3, Delhi Haldwani Lucknow offices, primary data collection India"
    )
    window.scrollTo({ top: 0, behavior: "auto" })
  }, [])

  return (
    <main className="network-page-v2">
      {/* 1. HERO SECTION */}
      <section className="net-hero" aria-labelledby="net-hero-title">
        <div className="net-hero__glow" aria-hidden="true" />
        <div className="net-hero__glow net-hero__glow--left" aria-hidden="true" />

        <div className="net-shell">
          <div className="net-hero__grid">
            {/* Left Content Column */}
            <div className="net-hero__content">
              <div className="net-kicker">
                <span className="net-kicker-line" aria-hidden="true" />
                <span>Pan-India Presence &amp; Field Infrastructure</span>
              </div>

              <h1 id="net-hero-title" className="net-hero__title">
                One India. Thousands of <span>Distinct Consumer Realities.</span>
              </h1>

              <p className="net-hero__desc">
                India is not a single homogenized marketplace—it is an intricate mosaic of regional dialects, localized cultures, divergent price sensitivities, and distinct trade channels. Since 2007, NexGen has engineered one of India&apos;s most dependable ground-level field infrastructures, deploying over <strong>1,000+ verified freelance researchers across 200+ cities</strong> and thousands of rural districts.
              </p>

              <div className="net-hero__actions">
                <Link to="/contact" className="net-btn-primary">
                  <span>Plan PAN-India Fieldwork</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="18" height="18" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
                <Link to="/field-data-work-services" className="net-btn-secondary">
                  <span>Explore Field Services</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16" aria-hidden="true">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>

              {/* Fast Badges under CTAs */}
              <div className="net-hero__trust-strip">
                <div className="net-trust-item">
                  <span className="net-trust-icon">✓</span>
                  <span>100% In-House GPS Tracking</span>
                </div>
                <div className="net-trust-item">
                  <span className="net-trust-icon">✓</span>
                  <span>22 Regional Dialects &amp; Native Fluency</span>
                </div>
                <div className="net-trust-item">
                  <span className="net-trust-icon">✓</span>
                  <span>Tier I to Tier IV Depth</span>
                </div>
              </div>
            </div>

            {/* Right Visual Showcase Column */}
            <div className="net-hero__visual">
              <div className="net-hero-card">
                {/* Glowing ambient ring */}
                <div className="net-hero-card__glow" aria-hidden="true" />

                {/* Primary Field Operations Photograph */}
                <div className="net-hero-card__img-wrap">
                  <img
                    src="/images/field-data-collection.jpg"
                    alt="NexGen On-Ground Primary Field Research in India"
                    className="net-hero-card__img"
                    loading="eager"
                  />
                  <div className="net-hero-card__overlay" aria-hidden="true" />
                </div>

                {/* Floating Badge 1: Top-Left Footprint Badge */}
                <div className="net-badge net-badge--top-left">
                  <div className="net-badge__icon net-badge__icon--green">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" width="16" height="16">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                  <div className="net-badge__text">
                    <strong>200+ Cities</strong>
                    <span>Metros to Rural India</span>
                  </div>
                </div>

                {/* Floating Badge 2: Top-Right Live Status */}
                <div className="net-badge net-badge--top-right">
                  <span className="net-live-dot" />
                  <span>Live Field Operations</span>
                </div>

                {/* Floating Card 3: Bottom Left - Investigators */}
                <div className="net-card-badge net-card-badge--bottom-left">
                  <div className="net-card-badge__metric">1,000+</div>
                  <div className="net-card-badge__label">Field Researchers</div>
                  <div className="net-card-badge__sub">Ground teams in 28 States</div>
                </div>

                {/* Floating Card 4: Bottom Right - 3 Hubs */}
                <div className="net-card-badge net-card-badge--bottom-right">
                  <div className="net-card-badge__metric">3 Hubs</div>
                  <div className="net-card-badge__label">Strategic Offices</div>
                  <div className="net-card-badge__sub">Delhi · Haldwani · Lucknow</div>
                </div>
              </div>
            </div>
          </div>

          {/* Key Metric Ribbon: 4 Separate Distinct Cards in 1 Line */}
          <div className="net-stats-row">
            {/* Card 1: 200+ Cities */}
            <div className="net-stat-box">
              <div className="net-stat-box__top">
                <span className="net-stat-box__metric">200+</span>
                <span className="net-stat-box__pill">CITIES</span>
              </div>
              <div className="net-stat-box__label">Cities Footprint</div>
              <div className="net-stat-box__desc">Metros, Tier-II, III &amp; Beyond</div>
            </div>

            {/* Card 2: 1,000+ Researchers */}
            <div className="net-stat-box">
              <div className="net-stat-box__top">
                <span className="net-stat-box__metric">1,000+</span>
                <span className="net-stat-box__pill">NETWORK</span>
              </div>
              <div className="net-stat-box__label">Field Researchers</div>
              <div className="net-stat-box__desc">Native linguists &amp; interviewers</div>
            </div>

            {/* Card 3: 3 Hubs */}
            <div className="net-stat-box">
              <div className="net-stat-box__top">
                <span className="net-stat-box__metric">3 Hubs</span>
                <span className="net-stat-box__pill">OFFICES</span>
              </div>
              <div className="net-stat-box__label">Operating Offices</div>
              <div className="net-stat-box__desc">Delhi · Haldwani · Lucknow</div>
            </div>

            {/* Card 4: Since 2007 */}
            <div className="net-stat-box">
              <div className="net-stat-box__top">
                <span className="net-stat-box__metric">Since 2007</span>
                <span className="net-stat-box__pill">20+ YEARS</span>
              </div>
              <div className="net-stat-box__label">20+ Years Fieldwork</div>
              <div className="net-stat-box__desc">Audited PAN-India delivery</div>
            </div>
          </div>
        </div>
      </section>


      {/* 2. PAN-INDIA PRESENCE MAIN SHOWCASE (EXACT MATCH TO REFERENCE SLIDE) */}
      <section className="net-showcase-section" id="coverage-showcase" aria-labelledby="showcase-title">
        <div className="net-shell">
          <div className="net-showcase-header">
            <div className="net-kicker">PAN-INDIA PRESENCE</div>
            <h2 id="showcase-title">Coverage across India, including Tier II, III and rural</h2>
          </div>

          <div className="net-presence-layout">
            {/* Column 1: Animated Map with Moving Connection Point */}
            <IndiaNetworkMap
              activeOffice={selectedOffice}
              onSelectLocation={(name) => setSelectedOffice(name)}
            />

            {/* Column 2: 4 Key Metric Cards (Matching Slide Center) */}
            <div className="net-stats-column">
              {/* Card 1: 200+ cities covering */}
              <div className="net-stat-card">
                <div className="net-stat-icon-wrap net-stat-icon-wrap--green">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div className="net-stat-content">
                  <h3>200+</h3>
                  <p>cities covering</p>
                </div>
              </div>

              {/* Card 2: 3 offices */}
              <div className="net-stat-card">
                <div className="net-stat-icon-wrap net-stat-icon-wrap--navy">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 21h18M3 7v14M21 7v14M6 11h.01M6 15h.01M6 19h.01M10 11h.01M10 15h.01M10 19h.01M14 11h.01M14 15h.01M14 19h.01M18 11h.01M18 15h.01M18 19h.01M9 3h6v4H9z" />
                  </svg>
                </div>
                <div className="net-stat-content">
                  <h3>3 offices</h3>
                  <p>Delhi · Haldwani · Lucknow</p>
                </div>
              </div>

              {/* Card 3: 1000+ freelance researchers */}
              <div className="net-stat-card">
                <div className="net-stat-icon-wrap net-stat-icon-wrap--green">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <div className="net-stat-content">
                  <h3>1000+</h3>
                  <p>freelance researchers in the network</p>
                </div>
              </div>

              {/* Card 4: Rural reach */}
              <div className="net-stat-card">
                <div className="net-stat-icon-wrap net-stat-icon-wrap--navy">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="6" cy="18" r="3" />
                    <circle cx="18" cy="18" r="3" />
                    <path d="M6 15v-4a2 2 0 0 1 2-2h4l3 3h3v3M10 9V5a2 2 0 0 1 2-2h2" />
                  </svg>
                </div>
                <div className="net-stat-content">
                  <h3>Rural reach</h3>
                  <p>Tier II, III and beyond the metros</p>
                </div>
              </div>
            </div>

            {/* Column 3: 3 Office Cards (Matching Slide Right) */}
            <div className="net-offices-column">
              {/* Office 1: Corporate office, Delhi */}
              <div
                className="net-office-card"
                style={{
                  borderColor: selectedOffice.toLowerCase().includes("delhi") ? "#80cb29" : undefined,
                  transform: selectedOffice.toLowerCase().includes("delhi") ? "translateY(-2px)" : undefined,
                }}
                onMouseEnter={() => setSelectedOffice("Delhi")}
              >
                <div className="net-office-badge-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
                    <path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01" />
                  </svg>
                </div>
                <div className="net-office-info">
                  <h3>Corporate office, Delhi</h3>
                  <p>A,26 Block B, Mohan Cooperative, Industrial Estate, New Delhi-110044</p>
                  <div className="net-office-meta">
                    <span>HQ &amp; Central CATI Operations</span>
                    <a href="tel:+919873177449">+91-98731 77449</a>
                  </div>
                </div>
              </div>

              {/* Office 2: Haldwani office */}
              <div
                className="net-office-card"
                style={{
                  borderColor: selectedOffice.toLowerCase().includes("haldwani") ? "#80cb29" : undefined,
                  transform: selectedOffice.toLowerCase().includes("haldwani") ? "translateY(-2px)" : undefined,
                }}
                onMouseEnter={() => setSelectedOffice("Haldwani")}
              >
                <div className="net-office-badge-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3" />
                  </svg>
                </div>
                <div className="net-office-info">
                  <h3>Haldwani office</h3>
                  <p>Gorapadav, Bareilly Road, Haldwani, Uttarakhand</p>
                  <div className="net-office-meta">
                    <span>Northern &amp; Hill States Field Station</span>
                    <span>State Coverage: UK, HP, Western UP</span>
                  </div>
                </div>
              </div>

              {/* Office 3: Lucknow office */}
              <div
                className="net-office-card"
                style={{
                  borderColor: selectedOffice.toLowerCase().includes("lucknow") ? "#80cb29" : undefined,
                  transform: selectedOffice.toLowerCase().includes("lucknow") ? "translateY(-2px)" : undefined,
                }}
                onMouseEnter={() => setSelectedOffice("Lucknow")}
              >
                <div className="net-office-badge-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div className="net-office-info">
                  <h3>Lucknow office</h3>
                  <p>59/29 Rampur Alambagh, Lucknow-226005</p>
                  <div className="net-office-meta">
                    <span>Central &amp; Gangetic Plains Field Hub</span>
                    <span>State Coverage: Central &amp; Eastern UP, Bihar</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* 3. ZONAL COVERAGE & REGIONAL REACH MATRIX */}
      <section className="net-zones-section" aria-labelledby="zones-title">
        <div className="net-shell">
          <div className="net-zones-header">
            <span className="net-kicker">Geographic Depth</span>
            <h2 id="zones-title">Local Investigators. Native Dialects. Zero Cultural Distance.</h2>
            <p>
              True empirical truth cannot be outsourced to generic tele-callers. We place trained field researchers native to the target geography who speak the local dialect, grasp nuance, and have immediate community trust.
            </p>
          </div>

          <div className="net-zones-grid">
            {/* North Zone */}
            <div className="net-zone-card">
              <div className="net-zone-top">
                <span className="net-zone-tag">North Region</span>
                <h3>Delhi NCR, Gangetic Plains &amp; Hill States</h3>
                <p>
                  Anchored by our Corporate HQ in Delhi and regional offices in Haldwani and Lucknow, covering agricultural belts, industrial corridors, and hill state towns.
                </p>
              </div>
              <div>
                <div className="net-zone-cities-title">Primary Hubs &amp; Coverage</div>
                <div className="net-zone-cities-list">
                  {["Delhi NCR", "Lucknow", "Haldwani", "Chandigarh", "Amritsar", "Ludhiana", "Jaipur", "Dehradun", "Varanasi", "Agra", "Kanpur", "Shimla", "Jammu"].map((c) => (
                    <span key={c} className="net-city-pill">{c}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* West Zone */}
            <div className="net-zone-card">
              <div className="net-zone-top">
                <span className="net-zone-tag">West Region</span>
                <h3>Financial Capital, Industrial &amp; Trade Belts</h3>
                <p>
                  Comprehensive penetration across Maharashtra, Gujarat, Rajasthan, and Madhya Pradesh, covering enterprise leaders, MSME manufacturing, and Tier II trading hubs.
                </p>
              </div>
              <div>
                <div className="net-zone-cities-title">Primary Hubs &amp; Coverage</div>
                <div className="net-zone-cities-list">
                  {["Mumbai", "Pune", "Ahmedabad", "Surat", "Vadodara", "Rajkot", "Indore", "Bhopal", "Nagpur", "Nashik", "Aurangabad", "Udaipur", "Goa"].map((c) => (
                    <span key={c} className="net-city-pill">{c}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* South Zone */}
            <div className="net-zone-card">
              <div className="net-zone-top">
                <span className="net-zone-tag">South Region</span>
                <h3>Tech Corridors, Manufacturing &amp; Coastal Markets</h3>
                <p>
                  Deep linguistic and field capabilities across Karnataka, Tamil Nadu, Telangana, Andhra Pradesh, and Kerala, supporting 5 distinct regional language panels.
                </p>
              </div>
              <div>
                <div className="net-zone-cities-title">Primary Hubs &amp; Coverage</div>
                <div className="net-zone-cities-list">
                  {["Bengaluru", "Chennai", "Hyderabad", "Coimbatore", "Kochi", "Visakhapatnam", "Vijayawada", "Madurai", "Mysuru", "Hubli", "Thiruvananthapuram"].map((c) => (
                    <span key={c} className="net-city-pill">{c}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* East & Northeast Zone */}
            <div className="net-zone-card">
              <div className="net-zone-top">
                <span className="net-zone-tag">East &amp; Northeast</span>
                <h3>Eastern Gateway &amp; The Seven Sisters</h3>
                <p>
                  Strategic gateways in Kolkata and Guwahati providing access to traditionally difficult-to-reach consumer, rural farming, and border-trade ecosystems.
                </p>
              </div>
              <div>
                <div className="net-zone-cities-title">Primary Hubs &amp; Coverage</div>
                <div className="net-zone-cities-list">
                  {["Kolkata", "Guwahati", "Patna", "Ranchi", "Bhubaneswar", "Cuttack", "Siliguri", "Shillong", "Agartala", "Dimapur", "Imphal", "Gangtok"].map((c) => (
                    <span key={c} className="net-city-pill">{c}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* 4. FIELD QUALITY ASSURANCE FRAMEWORK */}
      <section className="net-quality-section" aria-labelledby="quality-title">
        <div className="net-shell">
          <div className="net-quality-grid">
            <div className="net-quality-content">
              <span className="net-kicker">Operating Model</span>
              <h2 id="quality-title">Local Presence, Centrally Governed by FactCheck Quality</h2>
              <p>
                A decentralized field team without rigorous governance produces unreliable data. NexGen combines localized investigator access with centralized digital auditing from our New Delhi headquarters.
              </p>

              <div className="net-pillars-list">
                <div className="net-pillar-item">
                  <div className="net-pillar-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </div>
                  <div className="net-pillar-text">
                    <strong>100% CAPI &amp; Geotagged Fieldwork</strong>
                    <span>Every in-person survey is timestamped, GPS-verified, and digitally synchronized to eliminate ghost interviews.</span>
                  </div>
                </div>

                <div className="net-pillar-item">
                  <div className="net-pillar-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                    </svg>
                  </div>
                  <div className="net-pillar-text">
                    <strong>FactCheck 3-Tier Independent Validation</strong>
                    <span>20%+ telephonic back-checks, supervisor re-contacts, and audio-logic checks verify respondent authenticity.</span>
                  </div>
                </div>

                <div className="net-pillar-item">
                  <div className="net-pillar-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                  </div>
                  <div className="net-pillar-text">
                    <strong>18+ Regional Language Interviews</strong>
                    <span>Interviews conducted in Hindi, Marathi, Bengali, Tamil, Telugu, Kannada, Malayalam, Gujarati, Punjabi, Odia, Assamese, and local dialects.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quality Feature Card */}
            <div className="net-quality-card-feature">
              <span className="net-feature-badge">Compliance &amp; Reliability</span>
              <h3>Certified Operations Ensuring Regulatory &amp; Research Integrity</h3>
              <ul>
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  <span><strong>DPDP Act 2023 Compliant:</strong> Transparent notice &amp; consent architecture.</span>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  <span><strong>ISO 9001:2015 Certified:</strong> Standardized sampling and audit control systems.</span>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  <span><strong>Q2A UK Board Validated:</strong> International research quality benchmark.</span>
                </li>
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  <span><strong>Centralized Data Vault:</strong> AES-256 encrypted storage with restricted role-based access.</span>
                </li>
              </ul>

              <Link to="/company/quality" className="net-btn-primary" style={{ padding: "12px 20px", fontSize: "0.88rem" }}>
                <span>Review FactCheck Framework</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="16" height="16" aria-hidden="true">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>


      {/* 5. VERIFIED METRICS STATS BAND */}
      <section className="net-metrics-band" aria-labelledby="metrics-title">
        <div className="net-shell">
          <div className="net-metrics-header">
            <div className="net-kicker">Fieldwork Network By The Numbers</div>
            <h2 id="metrics-title">Infrastructure Engineered for Scale &amp; Speed</h2>
          </div>

          <div className="net-metrics-grid">
            <div className="net-metric-box">
              <span className="net-metric-val">200+</span>
              <p className="net-metric-lbl">Cities Covered Across India</p>
            </div>
            <div className="net-metric-box">
              <span className="net-metric-val">3</span>
              <p className="net-metric-lbl">Strategic Operating Hubs</p>
            </div>
            <div className="net-metric-box">
              <span className="net-metric-val">1,000+</span>
              <p className="net-metric-lbl">Freelance Field Researchers</p>
            </div>
            <div className="net-metric-box">
              <span className="net-metric-val">8M+</span>
              <p className="net-metric-lbl">Verified B2C Consumer Panel</p>
            </div>
            <div className="net-metric-box">
              <span className="net-metric-val">~1.2M</span>
              <p className="net-metric-lbl">Doctors &amp; HCP Panel</p>
            </div>
            <div className="net-metric-box">
              <span className="net-metric-val">100+</span>
              <p className="net-metric-lbl">Universities &amp; Colleges Supported</p>
            </div>
          </div>
        </div>
      </section>


      {/* 6. CALL TO ACTION */}
      <PageCTA
        eyebrow="Nationwide Reach · Local Ground Truth"
        title="Ready to deploy empirical market research across Tier I, Tier II, III or rural India?"
        action="Consult our fieldwork experts"
      />
    </main>
  )
}

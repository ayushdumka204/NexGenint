import { useEffect } from "react"
import { Link } from "react-router"
import { setPageMetadata } from "@/lib/seo"

type Leader = {
  name: string
  role: string
  image: string
  points: string[]
  tags?: string[]
}

const leadership: Leader[] = [
  {
    name: "Mahesh Mahtolia",
    role: "Founder Director",
    image: "/images/leadership/mahesh.png",
    points: [
      "25+ years in market research across industry verticals.",
      "Designs and runs quantitative and qualitative projects for national and international clients.",
      "Previously at ORG-MARG, Nielsen and IDC.",
      "Postgraduate in science from Kumaun University, with a management degree from IPM.",
    ],
    tags: ["ORG-MARG", "Nielsen", "IDC", "IPM"],
  },
  {
    name: "Prof S Arunachalam",
    role: "Advisor",
    image: "/images/leadership/arunachalam.png",
    points: [
      "Marketing faculty at Rawls College of Business, Texas Tech University.",
      "Former Assistant Professor and academic director at ISB.",
      "Ph.D. from Iowa State University, with industry experience at Godrej and TCS.",
      "2020 Sheth Foundation Best Paper Award winner and multiple Professor of the Year awardee at ISB.",
    ],
    tags: ["Texas Tech", "ISB", "Iowa State", "TCS"],
  },
  {
    name: "Prof Jayant Sai Shiva",
    role: "Advisor",
    image: "/images/leadership/jayant.png",
    points: [
      "Assistant Professor and Young Faculty Research Chair at IIM Visakhapatnam, holding a PhD in Economics from IIM Kozhikode, along with CA and CS qualifications.",
      "Specialises in Development Economics, Public Policy, Agricultural Economics, Impact Assessment and Experimental Research, with expertise in technology adoption and rural development.",
    ],
    tags: ["IIM", "CA", "CS", "Public Policy"],
  },
]

const management: Leader[] = [
  {
    name: "Devendra Bhatt",
    role: "Chief Operating Officer",
    image: "/images/leadership/devendra.png",
    points: [
      "A seasoned market research professional with extensive experience in research operations, secondary research and academic studies.",
      "Brings valuable industry expertise from HCL Technologies and 3D Research.",
      "Demonstrates strong capabilities in managing complex research projects, leading teams and ensuring operational excellence.",
    ],
  },
  {
    name: "Tarun Mahtoliya",
    role: "Manager Technical",
    image: "/images/leadership/tarun.png",
    points: [
      "Drives technological innovation and digital transformation at NexGen, leveraging strong technical expertise to lead key departments.",
      "Excels in client relationship management, cross-functional coordination and delivering high-quality research solutions aligned with client expectations.",
    ],
  },
  {
    name: "Nisha Joshi",
    role: "Manager Projects",
    image: "/images/leadership/nisha.png",
    points: [
      "A dynamic research and operations professional with 5+ years of experience in managing field operations and research projects across India.",
      "Skilled in coordinating pan-India teams, regional team leaders and field partners to ensure seamless project execution, timely delivery and quality outcomes.",
    ],
  },
]

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}

function ProfileCard({
  person,
  compact = false,
}: {
  person: Leader
  compact?: boolean
}) {
  return (
    <article
      className={`leadership-card ${compact ? "leadership-card--compact" : ""}`}
    >
      <div className="leadership-card__identity">
        <div className="leadership-card__portrait">
          <img src={person.image} alt={person.name} />
        </div>
        <div>
          <h3>{person.name}</h3>
          <span className="leadership-role-badge">{person.role}</span>
        </div>
      </div>
      <ul>
        {person.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      {person.tags && (
        <div className="leadership-card__tags">
          {person.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      )}
    </article>
  )
}

export default function LeadershipPage() {
  useEffect(() => {
    setPageMetadata(
      "Leadership Team | NexGen Market Research Services",
      "Meet the senior research and operations leadership guiding NexGen's methodology standards, PAN-India fieldwork, and client delivery.",
      "/company/leadership",
      "NexGen Market Research leadership, market research directors India, senior research consultants"
    )
    window.scrollTo({ top: 0, behavior: "auto" })
  }, [])

  return (
    <main className="leadership-page">
      <style>{styles}</style>

      <header className="leadership-hero">
        <div className="leadership-hero__content">
          <span className="leadership-eyebrow">NexGen Market Research</span>
          <h1>
            Leadership that turns
            <br />
            <em>insight into impact.</em>
          </h1>
          <p>
            Our leadership brings together seasoned{" "}
            <Link to="/market-research-solutions-provider" className="inline-keyword-link">
              market research consulting
            </Link>{" "}
            expertise, academic rigour, technology and field operations to help organisations understand people, markets and opportunities across India.
          </p>
          <Link className="leadership-button" to="/contact">
            Connect with leadership <ArrowIcon />
          </Link>
        </div>
      </header>

      {/* Pillars strip - in normal flow overlapping hero, never cut off! */}
      <div
        className="leadership-pillars-wrap"
        aria-label="NexGen leadership strengths"
      >
        <div className="leadership-pillars">
          <article>
            <span>01</span>
            <div>
              <strong>Research expertise</strong>
              <p>Decades of quantitative and qualitative research experience.</p>
            </div>
          </article>
          <article>
            <span>02</span>
            <div>
              <strong>Academic rigour</strong>
              <p>
                Advisory insight grounded in evidence, economics and business.
              </p>
            </div>
          </article>
          <article>
            <span>03</span>
            <div>
              <strong>Field excellence</strong>
              <p>
                Technology-led delivery supported by our{" "}
                <Link to="/company/pan-india-network" className="inline-keyword-link">
                  PAN-India fieldwork network
                </Link>{" "}
                and rigorous quality standards.
              </p>
            </div>
          </article>
        </div>
      </div>

      <section className="leadership-section" id="leadership-team">
        <div className="leadership-section__heading">
          <div>
            <span className="leadership-eyebrow leadership-eyebrow--dark">
              Leadership
            </span>
            <h2>Experience that leads the way</h2>
          </div>
          <p>
            Strategic direction grounded in research practice, industry knowledge
            and academic rigour.
          </p>
        </div>
        <div className="leadership-grid">
          {leadership.map((person) => (
            <ProfileCard person={person} key={person.name} />
          ))}
        </div>
      </section>

      <section className="leadership-section leadership-section--management">
        <div className="leadership-section__heading">
          <div>
            <span className="leadership-eyebrow">The team</span>
            <h2>Core team — Management</h2>
          </div>
          <p>
            The people coordinating technology, projects and{" "}
            <Link to="/field-data-work-services" className="inline-keyword-link">
              fieldwork operations
            </Link>{" "}
            across India.
          </p>
        </div>
        <div className="leadership-grid leadership-grid--management">
          {management.map((person) => (
            <ProfileCard person={person} compact key={person.name} />
          ))}
        </div>
      </section>

      <footer className="leadership-footer">
        <div>
          <span className="leadership-eyebrow leadership-eyebrow--dark">
            Join NexGen
          </span>
          <h2>Build your research career with us.</h2>
        </div>
        <Link to="/careers">
          Explore careers <ArrowIcon />
        </Link>
      </footer>
    </main>
  )
}

const styles = `
.leadership-page {
  min-height: 100vh;
  overflow-x: clip;
  background: #fcfbf8;
}

/* Hero Section with exact old Unsplash background image */
.leadership-hero {
  position: relative;
  min-height: 600px;
  display: flex;
  align-items: center;
  padding: 60px max(40px, calc((100vw - var(--max, 1400px)) / 2)) 120px;
  color: white;
  background-color: #180a36;
  background-image: linear-gradient(90deg, rgba(24,10,54,.98) 0%, rgba(24,10,54,.9) 42%, rgba(24,10,54,.34) 78%, rgba(24,10,54,.2) 100%), linear-gradient(0deg, rgba(24,10,54,.72), transparent 65%), url('https://images.unsplash.com/photo-1758873271761-6cfe9b4f000c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=88&w=1920');
  background-position: center;
  background-size: cover;
}
.leadership-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  opacity: .13;
  background-image: linear-gradient(rgba(255,255,255,.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.2) 1px, transparent 1px);
  background-size: 54px 54px;
  mask-image: linear-gradient(90deg, #000 0%, transparent 68%);
}
.leadership-hero::after {
  content: '';
  position: absolute;
  right: 0;
  bottom: 80px;
  width: 18vw;
  min-width: 150px;
  height: 260px;
  background: linear-gradient(135deg, transparent 0 24%, rgba(128,203,41,.78) 24% 34%, transparent 34% 46%, rgba(128,203,41,.35) 46% 56%, transparent 56%);
  clip-path: polygon(36% 0, 100% 0, 100% 100%, 0 100%);
  pointer-events: none;
}
.leadership-hero__content {
  position: relative;
  z-index: 2;
  width: min(850px, 72%);
}
.leadership-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 11px;
  margin-bottom: 22px;
  color: var(--green-500, #80cb29);
  font-size: 11px;
  font-weight: 800;
  letter-spacing: .16em;
  text-transform: uppercase;
}
.leadership-eyebrow::before {
  content: '';
  width: 24px;
  height: 2px;
  background: var(--green-500, #80cb29);
}
.leadership-eyebrow--dark {
  color: var(--purple-800, #2c1161);
}
.leadership-hero h1 {
  max-width: 900px;
  margin: 0;
  font-size: clamp(48px, 6.2vw, 86px);
  line-height: .96;
  letter-spacing: -.055em;
  font-weight: 700;
}
.leadership-hero h1 em {
  color: var(--green-300, #a7e269);
  font-style: normal;
}
.leadership-hero__content > p {
  max-width: 680px;
  margin: 26px 0 34px;
  color: rgba(255,255,255,.82);
  font-size: 16px;
  line-height: 1.7;
}
.leadership-button {
  min-height: 52px;
  padding: 0 24px;
  margin-left: 70px;
  display: inline-flex;
  align-items: center;
  gap: 16px;
  color: var(--purple-950, #180a36);
  background: var(--green-500, #80cb29);
  border-radius: 6px;
  font-size: 13px;
  font-weight: 700;
  transition: transform .25s ease, background .25s ease;
}
.leadership-button:hover {
  transform: translateY(-2px);
  background: var(--green-300, #a7e269);
}
.leadership-button svg, .leadership-footer a svg {
  width: 17px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform .25s ease;
}
.leadership-button:hover svg, .leadership-footer a:hover svg {
  transform: translateX(4px);
}

/* Pillars Wrapper - overlapping hero naturally, never cut off! */
.leadership-pillars-wrap {
  position: relative;
  z-index: 5;
  padding: 0 max(40px, calc((100vw - var(--max, 1400px)) / 2));
  margin-top: -55px;
}
.leadership-pillars {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
}
.leadership-pillars article {
  min-height: 120px;
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 18px;
  padding: 22px 26px;
  color: var(--purple-950, #180a36);
  background: white;
  border: 1px solid #e5e2e8;
  border-top: 3px solid var(--green-500, #80cb29);
  border-radius: 8px;
  box-shadow: 0 16px 40px rgba(24, 10, 54, 0.12);
}
.leadership-pillars article > span {
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  color: var(--purple-950, #180a36);
  background: var(--green-100, #ddf3c2);
  border-radius: 50%;
  font-size: 11px;
  font-weight: 800;
}
.leadership-pillars strong {
  display: block;
  margin-bottom: 6px;
  color: var(--purple-950, #180a36);
  font-size: 15px;
}
.leadership-pillars p {
  margin: 0;
  color: #625d68;
  font-size: 12px;
  line-height: 1.5;
}

/* Leadership Team Sections with pixel-perfect left alignment matching header & breadcrumb */
.leadership-section {
  padding: 85px max(40px, calc((100vw - var(--max, 1400px)) / 2)) 75px;
}
.leadership-section--management {
  padding-top: 80px;
  color: white;
  background: var(--purple-800, #2c1161);
  background-image: radial-gradient(circle at 85% 15%, rgba(128,203,41,.18), transparent 26%);
}
.leadership-section__heading {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(280px, .52fr);
  align-items: end;
  gap: 50px;
  margin-bottom: 44px;
}
.leadership-section__heading h2, .leadership-footer h2 {
  max-width: 800px;
  margin: 0;
  color: var(--purple-950, #180a36);
  font-size: clamp(36px, 4.4vw, 56px);
  line-height: 1.02;
  letter-spacing: -.05em;
}
.leadership-section--management .leadership-section__heading h2 {
  color: white;
}
.leadership-section__heading > p {
  max-width: 460px;
  margin: 0 0 6px;
  color: #5a5660;
  font-size: 15px;
  line-height: 1.7;
}
.leadership-section--management .leadership-section__heading > p {
  color: rgba(255,255,255,.72);
}
.leadership-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 22px;
  align-items: stretch;
}
.leadership-grid--management {
  gap: 22px;
}
.leadership-card {
  display: flex;
  flex-direction: column;
  padding: 26px;
  background: white;
  border: 1px solid #e2dfe7;
  border-top: 3px solid var(--purple-800, #2c1161);
  border-radius: 8px;
  box-shadow: 0 6px 20px rgba(24,10,54,.04);
  transition: transform .25s ease, box-shadow .25s ease;
}
.leadership-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 36px rgba(24,10,54,.1);
}
.leadership-card__identity {
  display: grid;
  grid-template-columns: 96px 1fr;
  align-items: center;
  gap: 18px;
  min-height: 98px;
}
.leadership-card__portrait {
  width: 96px;
  height: 96px;
  padding: 3px;
  overflow: hidden;
  background: #fff;
  border: 2px solid var(--green-500, #80cb29);
  border-radius: 50%;
  box-shadow: 0 0 0 4px var(--green-100, #ddf3c2);
  flex-shrink: 0;
}
.leadership-card__portrait img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  object-position: center;
  border-radius: 50%;
}
.leadership-card__identity h3 {
  margin: 0 0 8px;
  color: var(--purple-950, #180a36);
  font-size: 18px;
  line-height: 1.2;
  letter-spacing: -.025em;
  font-weight: 700;
}
.leadership-role-badge {
  display: inline-flex;
  align-items: center;
  padding: 5px 13px;
  color: #275611;
  background: var(--green-100, #ddf3c2);
  border: 1px solid #c8e8a6;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: .02em;
}
.leadership-card ul {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin: 18px 0 16px;
  padding: 0 0 0 16px;
  color: #44404a;
}
.leadership-card li {
  padding-left: 4px;
  font-size: 13px;
  line-height: 1.55;
}
.leadership-card li::marker {
  color: var(--green-500, #80cb29);
}
.leadership-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: auto;
  padding-top: 14px;
  border-top: 1px solid #ece9f0;
}
.leadership-card__tags span {
  padding: 5px 12px;
  color: white;
  background: var(--purple-800, #2c1161);
  border-radius: 999px;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: .02em;
}
.leadership-card--compact {
  border-top-color: var(--green-500, #80cb29);
  box-shadow: none;
}
.leadership-card--compact .leadership-card__identity {
  grid-template-columns: 88px 1fr;
  gap: 16px;
}
.leadership-card--compact .leadership-card__portrait {
  width: 88px;
  height: 88px;
}
.leadership-card--compact .leadership-card__identity h3 {
  font-size: 17px;
}
.leadership-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
  padding: clamp(60px, 7vw, 90px) max(40px, calc((100vw - var(--max, 1400px)) / 2));
  background: var(--green-50, #f1f9e8);
  border-top: 1px solid var(--green-100, #ddf3c2);
}
.leadership-footer h2 {
  max-width: 750px;
  font-size: clamp(34px, 4vw, 50px);
}
.leadership-footer a {
  min-height: 52px;
  display: inline-flex;
  align-items: center;
  gap: 20px;
  padding: 0 24px;
  color: white;
  background: var(--purple-800, #2c1161);
  border-radius: 999px;
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
  transition: background .2s ease, transform .2s ease;
}
.leadership-footer a:hover {
  background: var(--purple-950, #180a36);
  transform: translateY(-2px);
}

@media (max-width: 980px) {
  .leadership-hero {
    min-height: auto;
    padding-bottom: 90px;
  }
  .leadership-hero__content {
    width: 90%;
  }
  .leadership-section__heading {
    grid-template-columns: 1fr;
    gap: 18px;
  }
  .leadership-grid {
    grid-template-columns: 1fr;
  }
  .leadership-footer {
    align-items: start;
    flex-direction: column;
  }
}
@media (max-width: 800px) {
  .leadership-hero {
    min-height: auto;
    padding: 44px 20px 60px;
    background-image: linear-gradient(180deg, rgba(24,10,54,.94) 0%, rgba(24,10,54,.96) 100%), url('https://images.unsplash.com/photo-1758873271761-6cfe9b4f000c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixlib=rb-4.1.0&q=88&w=1920');
    background-position: 62% center;
  }
  .leadership-hero__content {
    width: 100%;
  }
  .leadership-hero h1 {
    font-size: clamp(36px, 8.5vw, 50px);
    line-height: 1.04;
  }
  .leadership-hero__content > p {
    font-size: 15px;
  }
  .leadership-hero::after {
    display: none;
  }
  .leadership-pillars-wrap {
    margin-top: 0;
    padding: 24px 20px 0;
  }
  .leadership-pillars {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  .leadership-pillars article {
    min-height: auto;
    padding: 18px 20px;
  }
  .leadership-section {
    padding: 50px 20px;
  }
  .leadership-section--management {
    padding: 50px 20px;
  }
  .leadership-card {
    padding: 22px 18px;
  }
  .leadership-card__identity {
    grid-template-columns: 82px 1fr;
    gap: 14px;
    min-height: 82px;
  }
  .leadership-card__portrait {
    width: 80px;
    height: 80px;
  }
  .leadership-card--compact .leadership-card__identity {
    grid-template-columns: 82px 1fr;
  }
  .leadership-card--compact .leadership-card__portrait {
    width: 80px;
    height: 80px;
  }
  .leadership-footer {
    padding: 50px 20px;
  }
  .leadership-footer a {
    width: 100%;
    justify-content: space-between;
  }
}
`

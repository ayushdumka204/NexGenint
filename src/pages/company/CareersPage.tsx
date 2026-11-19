import { useEffect, ReactNode } from "react"
import { Link } from "react-router"
import ResearchForm from "@/components/forms/ResearchForm"
import PageCTA from "@/components/content/PageCTA"
import { setPageMetadata } from "@/lib/seo"

export default function CareersPage() {
  useEffect(
    () =>
      setPageMetadata(
        "Careers in Market Research & Field Operations | NexGen",
        "Join NexGen Market Research across qualitative moderation, quantitative analysis, survey programming, and PAN-India field operations.",
        "/company/careers",
        "market research jobs India, careers at NexGen, qualitative researcher jobs, fieldwork operations careers"
      ),
    [],
  )
  return (
    <main className="careers-page">
      <section className="careers-hero">
        <div>
          <span className="eyebrow">Careers at NexGen</span>
          <h1>Build better research. Build better decisions.</h1>
          <p>
            Join work that connects people, markets and evidence through nationwide{" "}
            <Link to="/data-collection-services" className="inline-keyword-link">
              data collection services
            </Link>{" "}
            and advanced research analytics—helping organisations understand what to do next.
          </p>
          <Link to="/contact" className="button button--light">
            Submit your profile
          </Link>
        </div>
        <div className="career-collage">
          <img
            src="/images/research/workshop.jpg"
            alt="People collaborating in a workshop"
          />
          <img src="/images/academic.png" alt="Learning and research" />
        </div>
      </section>
      <section className="career-pillars">
        {[
          {
            title: "Why join NexGen",
            body: (
              <>
                Work across high-impact research questions, audiences, and methodologies. Learn more{" "}
                <Link to="/company/about" className="inline-keyword-link">
                  about NexGen Market Research
                </Link>{" "}
                and our mission.
              </>
            ),
          },
          {
            title: "What you may work on",
            body: (
              <>
                Assignments span{" "}
                <Link to="/healthcare-market-research" className="inline-keyword-link">
                  healthcare research
                </Link>
                , consumer insights, social studies, and nationwide survey operations.
              </>
            ),
          },
          {
            title: "Who we look for",
            body: "Curious, disciplined people who value evidence, communication and responsible execution.",
          },
          {
            title: "How you can grow",
            body: (
              <>
                Learn through exposure to complex{" "}
                <Link to="/b2b-market-research" className="inline-keyword-link">
                  B2B market research
                </Link>{" "}
                projects, field realities, and experienced leadership.
              </>
            ),
          },
        ].map(({ title, body }) => (
          <article key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </article>
        ))}
      </section>
      <section className="openings">
        <span className="annotation">Current opportunities</span>
        <h2>No current openings are listed.</h2>
        <p>
          Submit your profile for future opportunities. The team can review your
          area of interest when a relevant requirement becomes available.
        </p>
      </section>
      <section className="career-form" id="career-application">
        <div>
          <span className="eyebrow">Career application</span>
          <h2>Tell us where you could contribute.</h2>
          <p>
            Share your background, interests and resume for future
            opportunities.
          </p>
        </div>
        <ResearchForm mode="career" />
      </section>
      <PageCTA
        eyebrow="People + growth"
        title="Good research begins with thoughtful people."
        action="Submit your application"
        href="/contact"
      />
    </main>
  )
}

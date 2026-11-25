import { clientLogosRow1, clientLogosRow2 } from "@/data/clients"
import { useState } from "react"

export default function ClientLogoRail() {
  const [paused, setPaused] = useState(false)

  // Duplicate rows to guarantee a seamless, continuous infinite scroll on all screen widths
  const row1Repeated = [
    ...clientLogosRow1,
    ...clientLogosRow1,
  ]
  const row2Repeated = [
    ...clientLogosRow2,
    ...clientLogosRow2,
  ]

  return (
    <section
      className={`client-rail${paused ? " is-paused" : ""}`}
      aria-labelledby="clients-heading"
    >
      <div className="client-rail-heading">
        <div className="client-rail-title-wrap">
          <span className="eyebrow">Trusted by Industry Leaders</span>
          <h2 id="clients-heading">
            Trusted by Leading Brands & Global Enterprises
          </h2>
          <p className="client-rail-subtitle">
            From multinational corporations to high-growth innovators, world-class organizations partner with NexGen for strategic consumer intelligence and decision-grade research.
          </p>
        </div>
        <div className="client-rail-actions">
          <button
            className="client-rail-control"
            aria-pressed={paused}
            onClick={() => setPaused((current) => !current)}
            aria-label={
              paused
                ? "Resume client logo animation"
                : "Pause client logo animation"
            }
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" width="16" height="16">
              {paused ? (
                <path fill="currentColor" d="m9 5 10 7-10 7Z" />
              ) : (
                <path fill="currentColor" d="M8 5v14h3V5H8zm5 0v14h3V5h-3z" />
              )}
            </svg>
            <span>{paused ? "Resume" : "Pause"}</span>
          </button>
        </div>
      </div>

      <div className="client-marquee-container">
        {/* Row 1 - scrolling left */}
        <div className="client-marquee client-marquee--row-1">
          <div className="client-marquee-track client-marquee-track--left">
            {row1Repeated.map((client, index) => (
              <div
                className="client-logo-card"
                key={`row1-${client.name}-${index}`}
                aria-hidden={index >= clientLogosRow1.length}
              >
                <img
                  src={`${client.image}?v=4k`}
                  alt={index < clientLogosRow1.length ? client.name : ""}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 - scrolling right */}
        <div className="client-marquee client-marquee--row-2">
          <div className="client-marquee-track client-marquee-track--right">
            {row2Repeated.map((client, index) => (
              <div
                className="client-logo-card"
                key={`row2-${client.name}-${index}`}
                aria-hidden={index >= clientLogosRow2.length}
              >
                <img
                  src={`${client.image}?v=4k`}
                  alt={index < clientLogosRow2.length ? client.name : ""}
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

import { useEffect } from "react"
import { Link } from "react-router"
import { setPageMetadata } from "@/lib/seo"

const clientLogos = [
  ["Florida International University", "/clients/florida-international-university.png"],
  ["Nottingham Trent University", "/clients/ntu.png"],
  ["University of Illinois Urbana-Champaign", "/clients/university-of-illinois.png"],
  ["Relaxo", "/clients/relaxo.png"],
  ["Cello", "/clients/cello.png"],
  ["Somfy", "/clients/somfy.png"],
  ["ChildFund International", "/clients/childfund-international.png"],
  ["DTDC", "/clients/dtdc.png"],
] as const

export default function ThankYouPage() {
  useEffect(() => {
    setPageMetadata(
      "Thank You | NexGen Market Research",
      "Thank you for connecting with NexGen Market Research.",
      "/thank-you",
    )
  }, [])

  return (
    <main className="thank-you-page">
      <section className="thank-you-hero">
        <div className="thank-you-grid" aria-hidden="true" />
        <div className="thank-you-shell">
          <div className="thank-you-copy-column">
            <p className="thank-you-eyebrow">We value your trust</p>
            <h1>
              Thank <em>You!</em>
            </h1>
            <h2>
              <span>Happy to hear from you !</span>
              <br />
            </h2>
            <p className="thank-you-copy">
              We will get back to you shortly. If you require immediate assistance, please call us at +91 98731 77449.
            </p>
            <Link className="thank-you-button" to="/">
              Home <span aria-hidden="true">→</span>
            </Link>
          </div>
          <figure className="thank-you-visual">
            <div className="thank-you-image-frame">
              <img
                src="/images/conversation.png"
                alt="Research partners having a conversation"
              />
            </div>
            <div className="thank-you-trust-note">
              <span>Since</span>
              <strong>2007</strong>
              <small>Research partnerships built on trust</small>
            </div>
          </figure>
        </div>
      </section>

      <section className="thank-you-clients" id="clients">
        <div className="thank-you-shell">
          <p className="thank-you-eyebrow">Clients &amp; partners</p>
          <h2>
            Trusted by businesses. <em>Driven by partnerships.</em>
          </h2>
          <p className="thank-you-section-copy">
            We are proud to be associated with a diverse group of organisations
            and partners. Every collaboration reflects the trust, commitment
            and shared vision that drive us forward.
          </p>
          <div className="thank-you-logo-grid">
            {clientLogos.map(([name, src]) => (
              <div className="thank-you-logo-card" key={name}>
                <div>
                  <img src={src} alt={`${name} logo`} />
                </div>
                <span>{name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        .thank-you-page { --ty-purple: #2c1161; --ty-deep: #211044; --ty-green: #80cb26; color: #172b43; background: #fff; }
        .thank-you-shell { width: min(1180px, calc(100% - 48px)); margin: 0 auto; }
        .thank-you-hero { position: relative; overflow: hidden; min-height: 640px; display: grid; align-items: center; background: #fff; }
        .thank-you-grid { position: absolute; inset: 0; opacity: .38; background-image: linear-gradient(#e9edf0 1px, transparent 1px), linear-gradient(90deg, #e9edf0 1px, transparent 1px); background-size: 52px 52px; mask-image: linear-gradient(90deg, black 0%, transparent 76%); }
        .thank-you-hero::after { content: ""; position: absolute; right: -150px; top: -190px; width: 560px; height: 560px; border-radius: 50%; background: #f0eef6; }
        .thank-you-hero .thank-you-shell { position: relative; z-index: 1; display: grid; grid-template-columns: minmax(0, 1fr) minmax(420px, .85fr); gap: 60px; align-items: center; padding-block: 80px; }
        .thank-you-copy-column { position: relative; z-index: 2; }
        .thank-you-eyebrow { margin: 0 0 22px; color: var(--ty-purple); font-size: 12px; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; }
        .thank-you-eyebrow::before { content: ""; display: inline-block; width: 28px; height: 2px; margin: 0 10px 4px 0; background: currentColor; }
        .thank-you-hero h1 { max-width: 700px; margin: 0; color: #172b43; font-family: Georgia, "Times New Roman", serif; font-size: clamp(64px, 9vw, 116px); font-weight: 500; letter-spacing: -.075em; line-height: .9; }
        .thank-you-hero h1 em, .thank-you-clients h2 em { color: var(--ty-green); font-style: normal; }
        .thank-you-hero h2 { max-width: 620px; margin: 35px 0 16px; color: var(--ty-purple); font-size: clamp(24px, 3vw, 40px); font-weight: 700; line-height: 1.1; }
        .thank-you-copy, .thank-you-section-copy { max-width: 620px; color: #64748b; font-size: 17px; line-height: 1.75; }
        .thank-you-button { display: inline-flex; gap: 25px; align-items: center; margin-top: 20px; padding: 15px 32px; border-radius: 7px; color: #fff; background: var(--ty-purple); font-weight: 700; text-decoration: none; box-shadow: 0 12px 25px rgba(44,17,97,.16); }
        .thank-you-button span { font-size: 22px; }
        .thank-you-visual { position: relative; min-height: 450px; margin: 0; }
        .thank-you-visual::before { content: ""; position: absolute; right: 0; top: 0; width: 90%; height: 82%; background: var(--ty-green); }
        .thank-you-image-frame { position: absolute; top: 28px; left: 0; width: 86%; height: 78%; overflow: hidden; clip-path: polygon(20% 0, 82% 0, 100% 24%, 100% 78%, 80% 100%, 20% 100%, 0 78%, 0 24%); }
        .thank-you-image-frame img { width: 100%; height: 100%; object-fit: cover; filter: saturate(.9); }
        .thank-you-trust-note { position: absolute; right: -8px; bottom: 28px; display: grid; gap: 5px; width: 175px; padding: 20px; border-radius: 8px; color: #fff; background: var(--ty-purple); box-shadow: 0 14px 28px rgba(44,17,97,.2); }
        .thank-you-trust-note span { color: var(--ty-green); font-size: 10px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; }
        .thank-you-trust-note strong { font-family: Georgia, serif; font-size: 26px; font-weight: 500; }
        .thank-you-trust-note small { font-size: 10px; line-height: 1.4; }
        .thank-you-clients { padding: 100px 0 120px; background: #fbfcfa; }
        .thank-you-clients h2 { max-width: 700px; margin: 0 0 18px; color: var(--ty-purple); font-size: clamp(36px, 5vw, 68px); font-weight: 500; letter-spacing: -.06em; line-height: 1; }
        .thank-you-clients .thank-you-eyebrow { color: #4d8617; }
        .thank-you-section-copy { max-width: 680px; color: #687385; margin-bottom: 48px; }
        .thank-you-logo-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 18px; }
        .thank-you-logo-card { min-height: 160px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; padding: 20px; border: 1px solid #e3e7eb; border-radius: 14px; background: #fff; box-shadow: 0 10px 24px rgba(23,43,67,.05); text-align: center; }
        .thank-you-logo-card div { display: grid; width: 100%; height: 72px; place-items: center; }
        .thank-you-logo-card img { max-width: 90%; max-height: 64px; object-fit: contain; }
        .thank-you-logo-card span { color: #475569; font-size: 12px; font-weight: 600; }
        @media (max-width: 760px) { .thank-you-hero { min-height: auto; } .thank-you-hero .thank-you-shell { grid-template-columns: 1fr; gap: 30px; padding-block: 70px; } .thank-you-visual { min-height: 360px; } .thank-you-logo-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
        @media (max-width: 420px) { .thank-you-shell { width: min(100% - 32px, 1180px); } .thank-you-logo-grid { gap: 10px; } .thank-you-logo-card { min-height: 140px; padding: 12px; } }
      `}</style>
    </main>
  )
}

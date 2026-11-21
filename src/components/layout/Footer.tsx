import { useState } from "react"
import { Link } from "react-router"
import { navigation } from "@/data/navigation"
import { ArrowIcon, PlusIcon } from "@/components/ui/Icons"
import {
  faTwitter,
  faFacebookF,
  faInstagram,
  faLinkedinIn,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons"
import "@/styles/footer.css"

const isExternal = (url: string) =>
  url.startsWith("http://") || url.startsWith("https://")

const dedupeItems = (items: Array<{ label: string; path: string }>) => {
  const seen = new Set<string>()
  return items.filter(({ label }) => {
    const key = label.trim().toLowerCase()
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

const philosophy = [
  "Research",
  "Understanding",
  "Insight",
  "Decision",
  "Growth",
]

const footerSocials = [
  {
    name: "Twitter",
    href: "https://twitter.com/ResearchNexgen",
    icon: faTwitter,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/nexgenresearchint",
    icon: faFacebookF,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/nexgen_official_360/",
    icon: faInstagram,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/1084022/",
    icon: faLinkedinIn,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@NexGenMarketResearch",
    icon: faYoutube,
  },
]

export default function Footer() {
  const [expanded, setExpanded] = useState<string | null>(null)
  const seenGroups = new Set<string>()
  const groups = [
    ...navigation.map((group) => {
      if (group.label === "Company") {
        return {
          ...group,
          items: [
            ...group.items,
            { label: "Privacy Policy", path: "/privacy-policy" },
            { label: "Terms & Conditions", path: "/terms-and-conditions" },
            { label: "Confidentiality Policy", path: "/confidentiality-policy" },
          ],
        }
      }
      return group
    }),
    { label: "Contact Us", path: "/contact", items: [] },
  ]
    .filter((group) => {
      const key = group.label.trim().toLowerCase()
      if (seenGroups.has(key)) return false
      seenGroups.add(key)
      return true
    })
    .map((group) => ({
      ...group,
      items: dedupeItems(group.items),
    }))

  return (
    <footer className="site-footer clean-footer">
      <div className="nf-inner">
        <div className="nf-main">
          <div className="nf-brand">
            <Link className="nf-company-title" to="/">
              NexGen Market Research Services Pvt. Ltd.
            </Link>
            <p className="nf-brand-desc">
              Incorporated since 2007 and operating from Delhi, NexGen Market Research Services Pvt Ltd is a leading multidisciplinary market research agency with 1,000+ clients served and 5,000+ projects delivered, offering high-quality marketing research, field intelligence and consulting services across India and internationally.
            </p>
            <div className="nf-brand-contact" aria-label="Contact details">
              <a href="mailto:mail@nexgenint.com">mail@nexgenint.com</a>
              <a href="tel:+919873177449">+91-98731 77449</a>
            </div>
            <div className="nf-social-row" aria-label="NexGen Social Media">
              {footerSocials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit NexGen on ${social.name}`}
                  className="nf-social-link"
                >
                  <svg
                    viewBox={`0 0 ${social.icon.icon[0]} ${social.icon.icon[1]}`}
                    aria-hidden="true"
                  >
                    <path
                      d={
                        Array.isArray(social.icon.icon[4])
                          ? social.icon.icon[4].join(" ")
                          : social.icon.icon[4]
                      }
                    />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <nav className="nf-directory" aria-label="Footer navigation">
            {groups.map((group, index) => {
              const isContact =
                group.label === "Contact Us" || group.label === "Contact"

              if (isContact) {
                return (
                  <section
                    className="nf-group nf-contact-group is-expanded"
                    data-group="Contact"
                    key={group.label}
                  >
                    <h2>
                      <Link className="nf-desktop-heading" to="/contact">
                        {group.label}
                      </Link>
                      <Link className="nf-mobile-heading" to="/contact">
                        {group.label}
                      </Link>
                    </h2>
                    <div className="nf-contact-body">
                      <div className="nf-offices">
                        <div className="nf-office">
                          <strong className="nf-office-name">
                            Delhi Office:
                          </strong>
                          <address className="nf-office-address">
                            A 26, Block B, Mohan Cooperative Industrial Estate,
                            New Delhi, Delhi 110044
                          </address>
                        </div>
                        <div className="nf-office">
                          <strong className="nf-office-name">
                            Haldwani Office:
                          </strong>
                          <address className="nf-office-address">
                            Bareilly - Nainital Rd, near Mahaveer Flour Mill,
                            Gorapadao, Haldwani, Uttarakhand 263139
                          </address>
                        </div>
                      </div>
                    </div>
                  </section>
                )
              }

              const isExpanded = expanded === group.label
              const listId = `footer-group-${index}`

              return (
                <section
                  className={`nf-group${isExpanded ? " is-expanded" : ""}`}
                  data-group={group.label}
                  key={group.label}
                >
                  <h2>
                    {isExternal(group.path) ? (
                      <a className="nf-desktop-heading" href={group.path}>
                        {group.label}
                      </a>
                    ) : (
                      <Link className="nf-desktop-heading" to={group.path}>
                        {group.label}
                      </Link>
                    )}
                    <button
                      className="nf-group-toggle"
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={listId}
                      onClick={() => {
                        setExpanded((current) =>
                          current === group.label ? null : group.label,
                        )
                      }}
                    >
                      {group.label}
                      <PlusIcon />
                    </button>
                  </h2>
                  <ul id={listId} className="nf-group-links">
                    {group.items.map((item) => (
                      <li key={`${group.label}-${item.label}`}>
                        {isExternal(item.path) ? (
                          <a href={item.path}>{item.label}</a>
                        ) : (
                          <Link to={item.path}>{item.label}</Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              )
            })}
          </nav>
        </div>

        <ol className="nf-philosophy" aria-label="Research philosophy">
          {philosophy.map((step, index) => (
            <li key={step}>
              <span>{step}</span>
              {index < philosophy.length - 1 && <ArrowIcon />}
            </li>
          ))}
        </ol>

        <div className="nf-bottom">
          <span>
            © {new Date().getFullYear()} NexGen Market Research Services Pvt.
            Ltd.
          </span>
          <div className="nf-legal-links">
            <Link to="/privacy-policy" className="nf-legal-link">
              Privacy Policy
            </Link>
            <span className="nf-legal-sep" aria-hidden="true">•</span>
            <Link to="/terms-and-conditions" className="nf-legal-link">
              Terms &amp; Conditions
            </Link>
            <span className="nf-legal-sep" aria-hidden="true">•</span>
            <Link to="/confidentiality-policy" className="nf-legal-link">
              Confidentiality Policy
            </Link>
            <span className="nf-legal-sep" aria-hidden="true">•</span>
            <span>India &amp; International</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

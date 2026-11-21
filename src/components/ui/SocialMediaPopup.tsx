import { useState } from "react"

const socialLinks = [
  {
    name: "WhatsApp",
    url: "https://wa.me/919873177449",
    className: "social-popup__whatsapp",
    viewBox: "0 0 448 512",
    path: "M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/nexgen_official_360/",
    className: "social-popup__instagram",
    viewBox: "0 0 24 24",
    path: "M7.8 2H16.2C19.4 2 22 4.6 22 7.8V16.2A5.8 5.8 0 0 1 16.2 22H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2M7.6 4A3.6 3.6 0 0 0 4 7.6V16.4C4 18.39 5.61 20 7.6 20H16.4A3.6 3.6 0 0 0 20 16.4V7.6C20 5.61 18.39 4 16.4 4H7.6M12 7A5 5 0 0 1 17 12A5 5 0 0 1 12 17A5 5 0 0 1 7 12A5 5 0 0 1 12 7M12 9A3 3 0 1 0 12 15A3 3 0 0 0 12 9M18 5A1 1 0 1 0 18 7A1 1 0 0 0 18 5",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/company/1084022/",
    className: "social-popup__linkedin",
    viewBox: "0 0 24 24",
    path: "M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45a1.63 1.63 0 0 0-1.63 1.63 1.63 1.63 0 0 0 1.63 1.63 1.63 1.63 0 0 0 1.63-1.63A1.63 1.63 0 0 0 7.83 6.45z",
  },
  {
    name: "X (Twitter)",
    url: "https://twitter.com/ResearchNexgen",
    className: "social-popup__twitter",
    viewBox: "0 0 24 24",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/@NexGenMarketResearch",
    className: "social-popup__youtube",
    viewBox: "0 0 24 24",
    path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/nexgenresearchint",
    className: "social-popup__facebook",
    viewBox: "0 0 24 24",
    path: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036c-2.148 0-2.797 1.657-2.797 2.895v1.077h3.616l-.55 3.667h-3.066v7.982c5.056-.434 9.077-4.706 9.077-9.874 0-5.457-4.432-9.884-9.884-9.884-5.452 0-9.884 4.427-9.884 9.884a9.88 9.88 0 0 0 8.676 9.874z",
  },
]

function SocialIcon({
  path,
  viewBox,
}: {
  path: string
  viewBox: string
}) {
  return (
    <svg viewBox={viewBox} aria-hidden="true">
      <path d={path} />
    </svg>
  )
}

function ShareIcon({ close }: { close: boolean }) {
  return close ? (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="18" cy="5" r="2" />
      <circle cx="6" cy="12" r="2" />
      <circle cx="18" cy="19" r="2" />
      <path d="m8 11 8-5M8 13l8 5" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 0 0-1.01.24l-1.57 1.97c-2.83-1.44-5.15-3.75-6.59-6.59l1.97-1.57c.28-.28.36-.67.25-1.02A11.36 11.36 0 0 1 8.97 4c0-.55-.45-1-1-1H4.42c-.55 0-1 .45-1 1 0 9.39 7.63 17.02 17.02 17.02.55 0 1-.45 1-1v-3.64c0-.55-.45-1-1-1z" />
    </svg>
  )
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
      <path d={socialLinks[0].path} />
    </svg>
  )
}

export default function SocialMediaPopup() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Desktop Social Media Popup */}
      <div
        className={`social-popup${isOpen ? " is-open" : ""}`}
        onMouseLeave={() => setIsOpen(false)}
      >
        <div className="social-popup__links" aria-label="Social media links">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              className={`social-popup__link ${link.className}`}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit our ${link.name}`}
            >
              <SocialIcon path={link.path} viewBox={link.viewBox} />
              <span>{link.name}</span>
            </a>
          ))}
        </div>
        <div className="social-popup__row">
          <button
            type="button"
            className="social-popup__toggle"
            aria-expanded={isOpen}
            aria-label={
              isOpen ? "Close social media links" : "Open social media links"
            }
            onClick={() => setIsOpen((open) => !open)}
            onMouseEnter={() => setIsOpen(true)}
          >
            <span className="social-popup__share">
              <ShareIcon close={isOpen} />
            </span>
          </button>
          {!isOpen}
        </div>
      </div>

      {/* Mobile Floating Quick Contact: Call (above) and WhatsApp (below) */}
      <div className="mobile-contact-bar" aria-label="Quick contact">
        <a
          href="tel:+919873177449"
          className="mobile-contact-circle mobile-contact-circle--call"
          aria-label="Call NexGen"
        >
          <PhoneIcon />
        </a>
        <a
          href="https://wa.me/919873177449"
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-contact-circle mobile-contact-circle--whatsapp"
          aria-label="Chat on WhatsApp"
        >
          <WhatsAppIcon />
        </a>
      </div>
    </>
  )
}

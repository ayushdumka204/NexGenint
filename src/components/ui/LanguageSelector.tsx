import { useEffect, useRef, useState } from "react"

declare global {
  interface Window {
    googleTranslateElementInit?: () => void
    google?: {
      translate: {
        TranslateElement: new (
          options: {
            pageLanguage: string
            includedLanguages: string
            autoDisplay: boolean
          },
          elementId: string,
        ) => void
      }
    }
  }
}

const languages = [
  ["en", "English", "English"],
  ["hi", "Hindi", "हिन्दी"],
  ["ja", "Japanese", "日本語"],
  ["fr", "French", "Français"],
  ["de", "German", "Deutsch"],
  ["es", "Spanish", "Español"],
  ["it", "Italian", "Italiano"],
  ["pt", "Portuguese", "Português"],
  ["ar", "Arabic", "العربية"],
  ["zh-CN", "Chinese", "简体中文"],
  ["ko", "Korean", "한국어"],
  ["ru", "Russian", "Русский"],
  ["nl", "Dutch", "Nederlands"],
  ["tr", "Turkish", "Türkçe"],
  ["id", "Indonesian", "Bahasa Indonesia"],
  ["vi", "Vietnamese", "Tiếng Việt"],
  ["th", "Thai", "ไทย"],
  ["bn", "Bengali", "বাংলা"],
  ["ta", "Tamil", "தமிழ்"],
  ["te", "Telugu", "తెలుగు"],
  ["mr", "Marathi", "मराठी"],
  ["gu", "Gujarati", "ગુજરાતી"],
  ["kn", "Kannada", "ಕನ್ನಡ"],
  ["ml", "Malayalam", "മലയാളം"],
  ["pa", "Punjabi", "ਪੰਜਾਬੀ"],
  ["ur", "Urdu", "اردو"],
] as const

export default function LanguageSelector({
  placement = "footer",
  compact = false,
}: {
  placement?: "header" | "footer"
  compact?: boolean
}) {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState("en")
  const rootRef = useRef<HTMLDivElement>(null)
  const [error, setError] = useState("")
  const retryRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    window.googleTranslateElementInit = () => {
      if (
        !window.google ||
        document.querySelector("#google_translate_element select")
      )
        return
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: languages.map(([code]) => code).join(","),
          autoDisplay: false,
        },
        "google_translate_element",
      )
    }

    if (window.google) {
      window.googleTranslateElementInit()
    } else if (!document.querySelector("script[data-nexgen-translate]")) {
      const script = document.createElement("script")
      script.src =
        "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
      script.async = true
      script.dataset.nexgenTranslate = "true"
      document.body.appendChild(script)
    }

    const close = (event: MouseEvent | PointerEvent | TouchEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", close)
    document.addEventListener("pointerdown", close)
    document.addEventListener("touchstart", close)
    const sync = () => {
      const match = document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([a-zA-Z-]+)/)
      const cookieLang = match ? match[1] : null
      setSelected(cookieLang || document.documentElement.dataset.language || "en")
    }
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false)
    }
    sync()
    window.addEventListener("nexgen-language", sync)
    document.addEventListener("keydown", escape)

    // MutationObserver to prevent Google Translate from adding inline top: 40px to body or showing banner frame
    const observer = new MutationObserver(() => {
      if (document.body.style.top && document.body.style.top !== "0px") {
        document.body.style.top = "0px"
      }
      const banner = document.querySelector<HTMLElement>(".goog-te-banner-frame")
      if (banner && banner.style.display !== "none") {
        banner.style.display = "none"
      }
    })
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["style"],
      childList: true,
    })

    return () => {
      observer.disconnect()
      document.removeEventListener("mousedown", close)
      document.removeEventListener("pointerdown", close)
      document.removeEventListener("touchstart", close)
      document.removeEventListener("keydown", escape)
      window.removeEventListener("nexgen-language", sync)
      if (retryRef.current) clearInterval(retryRef.current)
    }
  }, [])

  const selectLanguage = (code: string) => {
    setOpen(false)
    setError("")
    if (retryRef.current) clearInterval(retryRef.current)
    const apply = () => {
      const googleSelect =
        document.querySelector<HTMLSelectElement>(".goog-te-combo")
      if (!googleSelect) return false
      if (code === "en") {
        const hasEn = Array.from(googleSelect.options).some(
          (opt) => opt.value === "en",
        )
        googleSelect.value = hasEn ? "en" : ""
      } else {
        googleSelect.value = code
      }
      googleSelect.dispatchEvent(new Event("change", { bubbles: true }))
      document.documentElement.dataset.language = code

      // Persist language via googtrans cookie so translation stays seamless across pages
      document.cookie = `googtrans=/en/${code}; path=/;`
      const hostname = window.location.hostname
      if (hostname && hostname !== "localhost") {
        document.cookie = `googtrans=/en/${code}; path=/; domain=.${hostname};`
      }

      window.dispatchEvent(new Event("nexgen-language"))
      if (document.body.style.top && document.body.style.top !== "0px") {
        document.body.style.top = "0px"
      }
      return true
    }
    if (apply()) return
    let attempts = 0
    retryRef.current = setInterval(() => {
      attempts += 1
      if (apply() || attempts >= 20) {
        if (retryRef.current) clearInterval(retryRef.current)
        retryRef.current = null
        if (attempts >= 20 && !document.querySelector(".goog-te-combo"))
          setError("Translation unavailable. Please try again.")
      }
    }, 400)
  }

  const selectedLanguage =
    languages.find(([code]) => code === selected) ?? languages[0]
  return (
    <div
      className={`language-selector language-selector--${placement} notranslate`}
      ref={rootRef}
    >
      <button
        type="button"
        className="language-trigger"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={`Change language. Current language: ${selectedLanguage[1]}`}
      >
        {compact ? (
          <>
            <svg
              className="compact-language-globe"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3a17 17 0 0 1 0 18 17 17 0 0 1 0-18Z" />
            </svg>
            <span>{selectedLanguage[0].split("-")[0].toUpperCase()}</span>
            <svg
              className="compact-language-chevron"
              viewBox="0 0 12 12"
              aria-hidden="true"
            >
              <path d="m3 4.5 3 3 3-3" />
            </svg>
          </>
        ) : (
          <>
            <span className="language-globe">文</span>
            {selectedLanguage[1]}
            <span aria-hidden="true">⌄</span>
          </>
        )}
      </button>
      {open && (
        <div
          className="language-menu"
          role="listbox"
          aria-label="Select language"
        >
          <strong className="language-heading">Select language</strong>
          <div className="language-list">
            {languages.map(([code, label, native]) => (
              <button
                key={code}
                type="button"
                role="option"
                className={`language-item ${selected === code ? "selected active" : ""}`}
                aria-selected={selected === code}
                onClick={() => selectLanguage(code)}
              >
                <span className="language-name">{label}</span>
                <small className="language-native">{native}</small>
                {selected === code && (
                  <b className="language-check" aria-hidden="true">
                    ✓
                  </b>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
      {error && (
        <span className="language-error" role="status">
          {error}
        </span>
      )}
    </div>
  )
}

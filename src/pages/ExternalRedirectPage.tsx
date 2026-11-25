import { useEffect } from "react"

const ACADEMIC_RESEARCH_URL = "https://nexgenacademicresearch.com/"

export default function ExternalRedirectPage() {
  useEffect(() => {
    window.location.replace(ACADEMIC_RESEARCH_URL)
  }, [])

  return null
}

import { Outlet, ScrollRestoration, useLocation, useNavigation } from "react-router"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import Breadcrumb from "@/components/layout/Breadcrumb"
import ScrollEffects from "@/components/motion/ScrollEffects"
import ScrollToTop from "@/components/ui/ScrollToTop"
import SocialMediaPopup from "@/components/ui/SocialMediaPopup"

export default function RootLayout() {
  const navigation = useNavigation()
  const { pathname } = useLocation()
  const isThankYouPage = pathname === "/thank-you"

  if (isThankYouPage) {
    return (
      <>
        <div id="main-content">
          <Outlet />
        </div>
        <ScrollRestoration />
      </>
    )
  }

  return (
    <>
      <button
        type="button"
        className="skip-link"
        onClick={() => {
          const el = document.getElementById("main-content")
          el?.focus()
          window.scrollTo({ top: 0, behavior: "smooth" })
        }}
      >
        Skip to content
      </button>
      <ScrollEffects />
      <Header />
      {navigation.state !== "idle" && (
        <div className="route-progress" aria-label="Loading page" />
      )}
      <Breadcrumb />
      <div id="main-content">
        <Outlet />
      </div>
      <Footer />
      <ScrollToTop />
      <SocialMediaPopup />
      <div id="google_translate_element" aria-hidden="true" />
      <ScrollRestoration />
    </>
  )
}

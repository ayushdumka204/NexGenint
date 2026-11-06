import { createBrowserRouter, Navigate } from "react-router"
import RootLayout from "@/components/layout/RootLayout"
import HomePage from "@/pages/HomePage"
import CollectionPage from "@/pages/CollectionPage"
import NotFoundPage from "@/pages/NotFoundPage"
import ErrorPage from "@/pages/ErrorPage"
import ExternalRedirectPage from "@/pages/ExternalRedirectPage"
import CanonicalContentRoute from "@/app/CanonicalContentRoute"
import {
  caseStudies,
  fieldwork,
  guides,
  industries,
  methodologies,
  reports,
  resourceCategories,
  resources,
  solutions,
} from "@/data/catalog"

const lazyDefault =
  (load: () => Promise<{ default: React.ComponentType }>) => async () => ({
    Component: (await load()).default,
  })
const contentRoute = async () => import("@/app/ContentRoutes")

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    ErrorBoundary: ErrorPage,
    children: [
      { index: true, Component: HomePage },
      { path: "solutions", element: <Navigate to="/market-research-solutions-provider" replace /> },
      { path: "market-research-solution-provider", element: <Navigate to="/market-research-solutions-provider" replace /> },
      { path: "methodologies", element: <Navigate to="/research-methodologies" replace /> },
      { path: "data-fieldwork", element: <Navigate to="/field-data-work-services" replace /> },
      {
        path: "market-research-solutions-provider",
        element: (
          <CollectionPage
            title="Research Solutions"
            eyebrow="What NexGen can help solve"
            description="Business-focused research capabilities designed around the decision at stake."
            entries={solutions}
            path="/market-research-solutions-provider"
          />
        ),
      },
      {
        path: "startup-market-research",
        lazy: lazyDefault(() => import("@/pages/solutions/StartupMarketResearchPage")),
      },
      {
        path: "solutions/startup-market-research",
        lazy: lazyDefault(() => import("@/pages/solutions/StartupMarketResearchPage")),
      },
      {
        path: "academic-research",
        lazy: lazyDefault(() => import("@/pages/solutions/AcademicResearchPage")),
      },
      {
        path: "solutions/academic-research",
        lazy: lazyDefault(() => import("@/pages/solutions/AcademicResearchPage")),
      },
      {
        path: "solutions/:slug",
        lazy: async () => ({ Component: (await contentRoute()).SolutionRoute }),
      },
      {
        path: "research-methodologies",
        element: (
          <CollectionPage
            title="Research Methodologies"
            eyebrow="How NexGen conducts research"
            description="Technical and human methods selected for the question, audience and evidence required."
            entries={methodologies}
            path="/research-methodologies"
          />
        ),
      },
      {
        path: "methodologies/:slug",
        lazy: async () => ({
          Component: (await contentRoute()).MethodologyRoute,
        }),
      },
      {
        path: "industries",
        element: (
          <CollectionPage
            title="Industry Expertise"
            eyebrow="Sector context"
            description="Research grounded in the stakeholders, channels and decisions shaping each industry."
            entries={industries}
            path="/industries"
          />
        ),
      },
      {
        path: "industries/:slug",
        lazy: async () => ({ Component: (await contentRoute()).IndustryRoute }),
      },
      {
        path: "field-data-work-services",
        element: (
          <CollectionPage
            title="Data & Fieldwork"
            eyebrow="People + process + technology"
            description="Operational research capability from recruitment and programming to validation and delivery."
            entries={fieldwork}
            path="/field-data-work-services"
          />
        ),
      },
      {
        path: "data-fieldwork/:slug",
        lazy: async () => ({
          Component: (await contentRoute()).FieldworkRoute,
        }),
      },
      {
        path: "field-data-work-services/:slug",
        lazy: async () => ({
          Component: (await contentRoute()).FieldworkRoute,
        }),
      },
      {
        path: "*",
        Component: CanonicalContentRoute,
      },
      {
        path: "resources",
        element: (
          <CollectionPage
            title="Research Resources"
            eyebrow="Evidence + perspective + education"
            description="Move between research in action, expert perspectives, illustrative reports and practical guides."
            entries={resourceCategories}
            path="/resources"
          />
        ),
      },
      {
        path: "resources/success-stories",
        lazy: lazyDefault(() => import("@/pages/resources/SuccessStoriesPage")),
      },
      {
        path: "success-stories",
        lazy: lazyDefault(() => import("@/pages/resources/SuccessStoriesPage")),
      },
      {
        path: "resources/insights",
        lazy: lazyDefault(() => import("@/pages/resources/InsightsPage")),
      },
      {
        path: "insights",
        lazy: lazyDefault(() => import("@/pages/resources/InsightsPage")),
      },
      {
        path: "resources/reports",
        lazy: lazyDefault(() => import("@/pages/resources/ReportsPage")),
      },
      {
        path: "reports",
        lazy: lazyDefault(() => import("@/pages/resources/ReportsPage")),
      },
      {
        path: "resources/research-guides",
        lazy: lazyDefault(() => import("@/pages/resources/GuidesPage")),
      },
      {
        path: "research-guides",
        lazy: lazyDefault(() => import("@/pages/resources/GuidesPage")),
      },
      {
        path: "company/about",
        lazy: lazyDefault(() => import("@/pages/company/AboutPage")),
      },
      {
        path: "about",
        lazy: lazyDefault(() => import("@/pages/company/AboutPage")),
      },
      { path: "company", element: <Navigate to="/company/about" replace /> },
      {
        path: "company/leadership",
        lazy: lazyDefault(() => import("@/pages/company/LeadershipPage")),
      },
      {
        path: "leadership",
        lazy: lazyDefault(() => import("@/pages/company/LeadershipPage")),
      },
      {
        path: "company/why-nexgen",
        lazy: lazyDefault(() => import("@/pages/company/WhyNexGenPage")),
      },
      {
        path: "why-nexgen",
        lazy: lazyDefault(() => import("@/pages/company/WhyNexGenPage")),
      },
      {
        path: "company/pan-india-network",
        lazy: lazyDefault(() => import("@/pages/company/NetworkPage")),
      },
      {
        path: "pan-india-network",
        lazy: lazyDefault(() => import("@/pages/company/NetworkPage")),
      },
      {
        path: "company/quality",
        lazy: lazyDefault(() => import("@/pages/company/QualityPage")),
      },
      {
        path: "quality",
        lazy: lazyDefault(() => import("@/pages/company/QualityPage")),
      },
      {
        path: "company/careers",
        lazy: lazyDefault(() => import("@/pages/company/CareersPage")),
      },
      {
        path: "careers",
        lazy: lazyDefault(() => import("@/pages/company/CareersPage")),
      },
      {
        path: "contact",
        lazy: lazyDefault(() => import("@/pages/ContactPage")),
      },
      {
        path: "thank-you",
        lazy: lazyDefault(() => import("@/pages/ThankYouPage")),
      },
      {
        path: "request-proposal",
        lazy: lazyDefault(() => import("@/pages/ContactPage")),
      },
      {
        path: "privacy-policy",
        lazy: lazyDefault(() => import("@/pages/PrivacyPolicy")),
      },
      {
        path: "privacy",
        lazy: lazyDefault(() => import("@/pages/PrivacyPolicy")),
      },
      {
        path: "terms-and-conditions",
        lazy: lazyDefault(() => import("@/pages/TermsConditions")),
      },
      {
        path: "terms",
        lazy: lazyDefault(() => import("@/pages/TermsConditions")),
      },
      {
        path: "confidentiality-policy",
        lazy: lazyDefault(() => import("@/pages/ConfidentialInfo")),
      },
      {
        path: "confidentiality-commitments",
        lazy: lazyDefault(() => import("@/pages/ConfidentialInfo")),
      },
      {
        path: "confidential-information",
        lazy: lazyDefault(() => import("@/pages/ConfidentialInfo")),
      },
    ],
  },
])

import { useEffect, type CSSProperties, type ReactNode } from "react";
import { Link } from "react-router";
import { setPageMetadata } from "@/lib/seo";

export type ContentSection = { title: string; items: string[] };
export type ResearchPageData = {
  slug: string;
  title: string;
  serviceTitle: string;
  tagline: string;
  image: string;
  supportingImages?: [string, string] | string[];
  intro: string[];
  sections: ContentSection[];
};
export type PageSummary = Pick<ResearchPageData, "slug" | "title">;

const legacyIndustryPaths: Record<string, string> = {
  "fmcg-market-research": "/fmcg-market-research",
  "healthcare-market-research": "/healthcare-market-research",
  "automobile-market-research": "/automobile-market-research",
  "bfsi-market-research": "/bfsi-market-research",
  "retail-ecommerce-market-research": "/retail-ecommerce-market-research",
  "technology-market-research": "/technology-market-research",
  "consumer-durables-research": "/consumer-durables-research",
  "education-research": "/industries/education-research",
  "manufacturing-research": "/manufacturing-research",
  "agriculture-research": "/agriculture-research",
  "real-estate-research": "/real-estate-research",
  "hospitality-research": "/hospitality-research",
  "public-sector-research": "/public-sector-research",
};

const legacyFieldworkPaths: Record<string, string> = {
  "data-collection-services": "/data-collection-services",
  "respondent-recruitment": "/recruitment-services",
  "survey-programming": "/survey-programming",
  "translation-services": "/translation-services",
  "transcription-services": "/transcription-services",
  "data-processing-services": "/data-processing-services",
};

function pagePath(slug: string, basePath: string) {
  return basePath.includes("data-fieldwork")
    ? legacyFieldworkPaths[slug] ?? `/data-fieldwork/${slug}`
    : legacyIndustryPaths[slug] ?? `${basePath}/${slug}`;
}

const palette = {
  deep: "#180a36",
  purple: "#2c1161",
  purpleLight: "#eee9f6",
  green: "#80cb29",
  greenSoft: "#ddf3c2",
  ink: "#202124",
  text: "#4b4f54",
  warm: "#fcfbf8",
  line: "#e5e2e8",
  white: "#ffffff",
};

const iconPaths = [
  "M5 12h14M12 5l7 7-7 7",
  "M4 19V9m6 10V5m6 14v-7m4 7H2",
  "M4 4h16v12H8l-4 4V4Z",
  "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v4l3 2",
];

const pageThemes = [
  { accent: "#80cb29", accentSoft: "#ddf3c2", secondary: "#2c1161" },
  { accent: "#80cb29", accentSoft: "#ddf3c2", secondary: "#2c1161" },
  { accent: "#80cb29", accentSoft: "#ddf3c2", secondary: "#2c1161" },
  { accent: "#80cb29", accentSoft: "#ddf3c2", secondary: "#2c1161" },
  { accent: "#80cb29", accentSoft: "#ddf3c2", secondary: "#2c1161" },
] as const;

function Icon({ index = 0, size = 22 }: { index?: number; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={iconPaths[index % iconPaths.length]} />
    </svg>
  );
}

function splitItem(item: string) {
  const colon = item.indexOf(":");
  if (colon > 0 && colon < 58)
    return { label: item.slice(0, colon), text: item.slice(colon + 1).trim() };
  return { label: "", text: item };
}

function renderRichText(text: string): ReactNode {
  if (!text || !text.includes("[")) return text;
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = linkRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const [_, anchorText, url] = match;
    parts.push(
      <Link key={match.index} to={url} className="ng-inline-link">
        {anchorText}
      </Link>
    );
    lastIndex = linkRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

function SectionVisual({ index, isFieldwork }: { index: number; isFieldwork: boolean }) {
  if ((index + Number(isFieldwork)) % 3 === 0) {
    return (
      <div
        className="ng-mini-visual ng-mini-visual--bars"
        aria-label="Comparative research signals"
      >
        {[58, 84, 68, 94, 76].map((value, itemIndex) => (
          <span key={value} style={{ "--bar": `${value}%` } as CSSProperties}>
            <i />
            <small>{String.fromCharCode(65 + itemIndex)}</small>
          </span>
        ))}
      </div>
    );
  }
  if ((index + Number(isFieldwork)) % 3 === 1) {
    return (
      <div className="ng-mini-visual ng-mini-visual--donut" aria-label="Research evidence mix">
        <div>
          <strong>72%</strong>
          <span>signal fit</span>
        </div>
        <p>Primary evidence</p>
      </div>
    );
  }
  return (
    <div className="ng-mini-visual ng-mini-visual--pulse" aria-label="Research signal trend">
      <svg viewBox="0 0 260 82" role="img">
        <path d="M3 68 C34 62 44 34 73 43 S119 67 145 35 S194 44 218 21 S246 15 257 5" />
        {[
          ["3", "68"],
          ["73", "43"],
          ["145", "35"],
          ["218", "21"],
          ["257", "5"],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="3.5" />
        ))}
      </svg>
      <span>Evidence strength over time</span>
    </div>
  );
}

function SectionContent({
  section,
  index,
  isFieldwork,
}: {
  section: ContentSection;
  index: number;
  isFieldwork: boolean;
}) {
  const firstIsLead =
    section.items.length > 1 && (section.items[0].length > 125 || section.items[0].endsWith(":"));
  const lead = firstIsLead ? section.items[0] : "";
  const content = section.items
    .slice(firstIsLead ? 1 : 0)
    .filter(
      (item) =>
        !/^(Our key research areas include|We use different research methods, including|Our research services include|Our process includes|Our fieldwork support includes):?$/.test(
          item,
        ),
    );
  const hasLabels = content.some((item) => splitItem(item).label);
  const sectionSize =
    content.length === 1 ? "ng-section--single" : content.length > 4 ? "ng-section--dense" : "";

  return (
    <section
      className={`ng-section ng-section--layout-${index % 3} ${index % 2 ? "ng-section--soft" : ""} ${sectionSize}`}
    >
      <div className="ng-section__head">
        <span className="ng-kicker">Research focus</span>
        <h2>{section.title}</h2>
        {lead && <p>{renderRichText(lead)}</p>}
        <SectionVisual index={index} isFieldwork={isFieldwork} />
      </div>
      {content.length > 0 && (
        <div className={hasLabels ? "ng-method-grid" : "ng-list-grid"}>
          {content.map((item, itemIndex) => {
            const { label, text } = splitItem(item);
            return (
              <article
                className={`ng-card ${itemIndex === 0 && index % 3 === 1 ? "ng-card--wide" : ""}`}
                key={`${item}-${itemIndex}`}
              >
                <span className="ng-card__icon">
                  <Icon index={itemIndex + index} />
                </span>
                {label && <h3>{renderRichText(label)}</h3>}
                <p>{renderRichText(text)}</p>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

function InsightGraphic({ page }: { page: ResearchPageData }) {
  const seed = page.slug.split("").reduce((total, character) => total + character.charCodeAt(0), 0);
  const values = [0, 1, 2, 3].map((offset) => 61 + ((seed + offset * 17) % 34));
  return (
    <div className="ng-graphic" aria-label={`Research insight framework for ${page.title}`}>
      <div className="ng-graphic__top">
        <span>Decision signal</span>
        <strong>Active study</strong>
      </div>
      <svg viewBox="0 0 460 205" role="img" aria-label="Four-stage research signal chart">
        <defs>
          <linearGradient id={`signalFill-${page.slug}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--accent)" stopOpacity=".08" />
            <stop offset="1" stopColor="var(--accent)" stopOpacity=".42" />
          </linearGradient>
        </defs>
        {[45, 85, 125, 165].map((y) => (
          <line key={y} x1="18" x2="442" y1={y} y2={y} stroke="rgba(255,255,255,.14)" />
        ))}
        <path
          d="M20 164 C86 148 99 93 156 111 S245 42 301 72 S381 38 440 27 L440 184 L20 184Z"
          fill={`url(#signalFill-${page.slug})`}
        />
        <path
          d="M20 164 C86 148 99 93 156 111 S245 42 301 72 S381 38 440 27"
          stroke="var(--accent)"
          strokeWidth="3"
          fill="none"
        />
        {[
          ["20", "164"],
          ["156", "111"],
          ["301", "72"],
          ["440", "27"],
        ].map(([x, y]) => (
          <circle
            key={x}
            cx={x}
            cy={y}
            r="5"
            fill="var(--accent)"
            stroke="#180a36"
            strokeWidth="3"
          />
        ))}
      </svg>
      <div className="ng-graphic__legend">
        {values.map((value, index) => (
          <div key={value}>
            <span>{["Context", "People", "Market", "Action"][index]}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

function ResearchScenes({
  page,
  navigation,
  isFieldwork,
}: {
  page: ResearchPageData;
  navigation: PageSummary[];
  isFieldwork: boolean;
}) {
  const defaultSupportingImages = [
    "conversation.png",
    "fieldwork-context.jpg",
    "research-document.jpg",
    "group-discussion.png",
    "research/conversation.jpg",
    "research/workshop.jpg",
  ];
  const pageIndex = Math.max(
    0,
    navigation.findIndex((item) => item.slug === page.slug),
  );
  const firstImage = page.supportingImages?.[0] ?? defaultSupportingImages[pageIndex % defaultSupportingImages.length];
  const secondImage = page.supportingImages?.[1] ?? defaultSupportingImages[(pageIndex + 3) % defaultSupportingImages.length];

  const toImagePath = (path: string) => (path.startsWith("/") ? path : `/images/${path}`);

  return (
    <section
      className={`ng-scenes ng-scenes--${pageIndex % 3} ${isFieldwork ? "ng-scenes--fieldwork" : ""}`}
      aria-label={`${page.title} research settings`}
    >
      <figure className="ng-scenes__lead">
        <img src={toImagePath(page.image)} alt={`${page.title} market environment`} />
        <figcaption>
          <span>01</span> {isFieldwork ? "Live operations" : "Category context"}
        </figcaption>
      </figure>
      <div className="ng-scenes__side">
        <figure>
          <img
            src={toImagePath(firstImage)}
            alt="Research conversation and observation"
          />
          <figcaption>
            <span>02</span> {isFieldwork ? "Team in action" : "People & behaviour"}
          </figcaption>
        </figure>
        <figure>
          <img src={toImagePath(secondImage)} alt="Fieldwork and market setting" />
          <figcaption>
            <span>03</span> {isFieldwork ? "Quality evidence" : "Evidence in the field"}
          </figcaption>
        </figure>
      </div>
      <div className="ng-scenes__note">
        <span className="ng-kicker">
          {isFieldwork ? "Delivery in the real world" : "Research in the real world"}
        </span>
        <p>
          We look beyond responses to understand the people, places and decisions shaping the
          category.
        </p>
      </div>
    </section>
  );
}

export default function ResearchPageLayout({
  page,
  navigation,
  label,
  basePath,
}: {
  page: ResearchPageData;
  navigation: PageSummary[];
  label: string;
  basePath: string;
}) {
  useEffect(() => {
    const canonicalPath = pagePath(page.slug, basePath);
    setPageMetadata(page.serviceTitle, page.intro?.[0] || "", canonicalPath);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [page.slug, page.serviceTitle, basePath, page.intro]);

  const ctaIndex = page.sections.findIndex((section) =>
    /^(Need|Planning|Make Better)/i.test(section.title),
  );
  const contentSections =
    ctaIndex >= 0 ? page.sections.filter((_, index) => index !== ctaIndex) : page.sections;
  const cta = ctaIndex >= 0 ? page.sections[ctaIndex] : null;
  const isFieldwork = basePath.includes("data-fieldwork");
  const pageIndex = Math.max(
    0,
    navigation.findIndex((item) => item.slug === page.slug),
  );
  const theme = pageThemes[pageIndex % pageThemes.length];
  const pageVariables = {
    "--accent": theme.accent,
    "--accent-soft": theme.accentSoft,
    "--secondary": theme.secondary,
  } as CSSProperties;

  return (
    <main
      className={`ng-page ${isFieldwork ? "ng-page--fieldwork" : "ng-page--industry"} ng-variant-${pageIndex % 4}`}
      style={pageVariables}
    >
      <style>{pageStyles}</style>
      <section className="ng-hero">
        <img
          className="ng-hero__image"
          src={page.image.startsWith("/") ? page.image : `/images/${page.image}`}
          alt={`${page.title} research context`}
        />
        <div className="ng-hero__veil" />
        <div className="ng-hero__content">
          <h1>{page.title}</h1>
          <p className="ng-hero__service">{page.serviceTitle}</p>
          <p className="ng-hero__tagline">{page.tagline}</p>
        </div>
      </section>

      <section className="ng-intro" id="research-content">
        <div className="ng-intro__copy">
          <span className="ng-kicker">Understanding before action</span>
          <h2>{page.tagline}</h2>
          {page.intro.map((paragraph, pIndex) => (
            <p key={pIndex}>{renderRichText(paragraph)}</p>
          ))}
          <div className="ng-facts">
            <div>
              <strong>01</strong>
              <span>Define the question</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Reach the right people</span>
            </div>
            <div>
              <strong>03</strong>
              <span>Turn evidence into action</span>
            </div>
          </div>
        </div>
        <InsightGraphic page={page} />
      </section>

      <ResearchScenes page={page} navigation={navigation} isFieldwork={isFieldwork} />

      {contentSections.map((section, index) => (
        <SectionContent
          key={section.title}
          section={section}
          index={index}
          isFieldwork={isFieldwork}
        />
      ))}

      <section className="ng-process">
        <div className="ng-process__title">
          <span className="ng-kicker">FactCheck quality process</span>
          <h2>Clarity at every hand-off.</h2>
        </div>
        <div className="ng-process__steps">
          {["Define", "Design", "Collect", "Validate", "Deliver"].map((step, index) => (
            <div key={step}>
              <span>{index + 1}</span>
              <strong>{step}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="ng-cta-wrap">
        <div className="ng-cta">
          <div className="ng-cta__icon" aria-hidden="true">
            <svg
              viewBox="0 0 32 32"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            >
              <circle cx="12" cy="11" r="4" />
              <path d="M5.5 25v-2.2c0-3.2 2.7-5.8 6-5.8h1c3.3 0 6 2.6 6 5.8V25M21 7.5a4 4 0 0 1 0 7.5M21 18c3.1.2 5.5 2.7 5.5 5.8V25" />
            </svg>
          </div>
          <div className="ng-cta__copy">
            <span className="ng-cta__label">{cta?.title ?? `${page.title} research`}</span>
            <h2>Let’s discuss your research requirements.</h2>
            <p>
              {cta?.items[0] ??
                `Talk to NexGen about your ${page.title.toLowerCase()} research requirements.`}
            </p>
            <div className="ng-cta__contacts">
              <a href="mailto:mail@nexgenint.com">mail@nexgenint.com</a>
              <a href="tel:+919873177449">+91-98731 77449</a>
            </div>
          </div>
          <a className="ng-cta__button" href="mailto:mail@nexgenint.com?subject=Research%20brief">
            Share your research brief <Icon size={17} />
          </a>
        </div>
      </section>
    </main>
  );
}

const pageStyles = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
:root { color-scheme: light; }
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; background: ${palette.warm}; color: ${palette.ink}; font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; -webkit-font-smoothing: antialiased; }
a { color: inherit; text-decoration: none; }
:is(h1,h2,h3,h4,h5,h6) { font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; text-wrap: pretty; }
.ng-page { min-height: 100vh; overflow-x: clip; background: ${palette.warm}; font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
.ng-hero { position: relative; min-height: clamp(500px, calc(100vh - 140px), 640px); display: flex; align-items: center; color: white; background: ${palette.deep}; }
.ng-hero__image { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.ng-hero__veil { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(24,10,54,.96) 0%, rgba(44,17,97,.87) 46%, rgba(24,10,54,.22) 100%), linear-gradient(0deg, rgba(24,10,54,.72), transparent 60%); }
.ng-hero::after { content: ''; position: absolute; inset: 0; opacity: .14; background-image: linear-gradient(rgba(255,255,255,.25) 1px, transparent 1px), linear-gradient(90deg,rgba(255,255,255,.25) 1px,transparent 1px); background-size: 52px 52px; mask-image: linear-gradient(90deg,#000,transparent 80%); }
.ng-hero__content { position: relative; z-index: 2; width: min(780px, calc(100% - 96px)); margin-left: max(40px, calc((100vw - var(--max, 1400px))/2)); padding: clamp(40px, 5vh, 60px) 0; }
.ng-eyebrow,.ng-kicker { display: inline-flex; align-items: center; gap: 10px; margin: 0 0 20px; font-size: 11px; line-height: 1.4; letter-spacing: .12em; text-transform: uppercase; font-weight: 600; color: ${palette.purple}; }
.ng-eyebrow::before,.ng-kicker::before { content: ''; width: 24px; height: 2px; background: ${palette.green}; }
.ng-hero h1 { max-width: 820px; margin: 0 0 16px; font-size: clamp(38px, 4.4vw, 58px); line-height: 1.08; letter-spacing: -.045em; font-weight: 650; }
.ng-hero__service { max-width: 650px; margin: 0 0 10px; font-size: clamp(17px, 1.6vw, 20px); font-weight: 550; line-height: 1.45; letter-spacing: -.02em; }
.ng-hero__tagline { max-width: 610px; margin: 0 0 28px; color: rgba(255,255,255,.82); font-size: 16px; line-height: 1.65; font-weight: 400; }
.ng-button { min-height: 52px; padding: 0 22px; display: inline-flex; align-items: center; justify-content: center; gap: 20px; border: 0; border-radius: 6px; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer; transition: transform .25s ease,background .25s ease; }
.ng-button:hover { transform: translateY(-3px); }
.ng-button--light { color: ${palette.deep}; background: ${palette.green}; }
.ng-button--dark { color: white; background: ${palette.purple}; }
.ng-intro,.ng-scenes,.ng-section,.ng-process,.ng-cta-wrap { padding: clamp(72px,8vw,118px) max(40px, calc((100vw - var(--max, 1400px))/2)); }
.ng-intro { display: grid; grid-template-columns: minmax(0,1.1fr) minmax(380px,.9fr); gap: clamp(50px,8vw,120px); align-items: center; }
.ng-kicker { color: ${palette.purple}; }
.ng-intro h2,.ng-section h2,.ng-process h2,.ng-cta h2 { margin: 0 0 22px; color: ${palette.deep}; font-size: clamp(28px, 2.8vw, 40px); line-height: 1.18; letter-spacing: -.04em; font-weight: 600; }
.ng-intro__copy > p,.ng-section__head > p,.ng-cta p { max-width: 720px; margin: 0 0 18px; color: #5a625f; font-size: 16px; line-height: 1.75; font-weight: 400; }
.ng-facts { display: grid; grid-template-columns: repeat(3,1fr); margin-top: 38px; border-top: 1px solid ${palette.line}; }
.ng-facts div { padding: 20px 15px 0 0; display: grid; gap: 8px; }
.ng-facts strong { color: ${palette.purple}; font-size: 20px; font-weight: 650; letter-spacing: -.02em; }
.ng-facts span { color: #6a706a; font-size: 11px; font-weight: 600; line-height: 1.45; text-transform: uppercase; letter-spacing: .08em; }
.ng-graphic { padding: 30px; color: white; background: ${palette.deep}; border-radius: 7px; box-shadow: 18px 18px 0 ${palette.greenSoft}; }
.ng-graphic__top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; font-size: 11px; text-transform: uppercase; letter-spacing: .1em; }
.ng-graphic__top strong { color: ${palette.green}; }
.ng-graphic svg { display: block; width: 100%; height: auto; }
.ng-graphic__legend { display: grid; grid-template-columns: repeat(4,1fr); gap: 10px; border-top: 1px solid rgba(255,255,255,.16); padding-top: 15px; }
.ng-graphic__legend div { display: grid; gap: 5px; }
.ng-graphic__legend span { color: rgba(255,255,255,.54); font-size: 9px; text-transform: uppercase; letter-spacing: .1em; }
.ng-graphic__legend strong { font-size: 17px; }
.ng-scenes { position: relative; display: grid; grid-template-columns: minmax(0,1.55fr) minmax(260px,.7fr); grid-template-rows: auto auto; gap: 16px; padding-top: 26px; padding-bottom: clamp(72px,8vw,118px); background: white; }
.ng-scenes figure { position: relative; margin: 0; overflow: hidden; background: ${palette.deep}; }
.ng-scenes img { width: 100%; height: 100%; display: block; object-fit: cover; transition: transform .7s ease; }
.ng-scenes figure:hover img { transform: scale(1.025); }
.ng-scenes__lead { min-height: 570px; grid-row: span 2; }
.ng-scenes__side { display: grid; grid-template-rows: 1fr 1fr; gap: 16px; }
.ng-scenes__side figure { min-height: 276px; }
.ng-scenes figcaption { position: absolute; left: 0; right: 0; bottom: 0; display: flex; align-items: center; gap: 14px; padding: 25px; color: white; background: linear-gradient(transparent,rgba(24,10,54,.88)); font-size: 12px; font-weight: 700; letter-spacing: .07em; text-transform: uppercase; }
.ng-scenes figcaption span { color: ${palette.green}; }
.ng-scenes__note { position: absolute; left: max(40px, calc((100vw - var(--max, 1400px))/2)); bottom: 72px; z-index: 2; width: min(390px,calc(100% - 88px)); padding: 24px 28px; background: white; box-shadow: 0 18px 45px rgba(24,10,54,.16); }
.ng-scenes__note .ng-kicker { margin-bottom: 11px; }
.ng-scenes__note p { margin: 0; color: ${palette.text}; font-size: 13px; line-height: 1.65; }

.ng-section { display: grid; grid-template-columns: minmax(280px,.72fr) minmax(0,1.28fr); gap: clamp(50px,7vw,110px); align-items: start; border-top: 1px solid ${palette.line}; }
.ng-section--soft { background: #f6f3fa; }
.ng-section__head { position: sticky; top: 104px; align-self: start; }
.ng-section__head h2 { font-size: clamp(26px, 2.6vw, 36px); line-height: 1.2; letter-spacing: -.035em; font-weight: 600; }
.ng-list-grid,.ng-method-grid { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 14px; }
.ng-method-grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
.ng-section--dense .ng-list-grid,.ng-section--dense .ng-method-grid { align-self: start; }
.ng-section--single { min-height: min(680px,82vh); align-items: center; }
.ng-section--single .ng-section__head { top: 104px; }
.ng-section--single .ng-list-grid,.ng-section--single .ng-method-grid { grid-template-columns: 1fr; align-self: center; }
.ng-section--single .ng-card { min-height: 260px; display: flex; flex-direction: column; justify-content: center; padding: clamp(30px,4vw,52px); }
.ng-section--single .ng-card__icon { margin-bottom: 30px; }
.ng-card { min-height: 174px; padding: 25px; background: white; border: 1px solid ${palette.line}; border-top: 3px solid ${palette.purple}; border-radius: 6px; transition: transform .25s ease,box-shadow .25s ease; }
.ng-card:hover { transform: translateY(-4px); box-shadow: 0 16px 35px rgba(44,17,97,.09); }
.ng-card--wide { grid-column: 1 / -1; min-height: 150px; background: ${palette.deep}; border-color: ${palette.deep}; color: white; }
.ng-card--wide .ng-card__icon { color: ${palette.deep}; background: ${palette.green}; }
.ng-card--wide h3,.ng-card--wide p { color: white; }
.ng-section--layout-2 .ng-card { border-top: 1px solid ${palette.line}; border-left: 3px solid ${palette.green}; box-shadow: none; }
.ng-section--layout-2 .ng-card__icon { border-radius: 7px; }
.ng-section--layout-0 .ng-list-grid .ng-card:nth-child(3n + 2) { background: ${palette.purpleLight}; }
.ng-card__icon { width: 42px; height: 42px; display: grid; place-items: center; margin-bottom: 24px; color: ${palette.purple}; background: ${palette.greenSoft}; border-radius: 50%; }
.ng-card h3 { margin: 0 0 8px; color: ${palette.deep}; font-size: 17px; font-weight: 600; line-height: 1.4; letter-spacing: -.025em; }
.ng-card p { margin: 0; color: #5a625f; font-size: 14px; line-height: 1.65; font-weight: 400; }
.ng-inline-link { color: var(--secondary); font-weight: 600; text-decoration: underline; text-decoration-color: var(--accent); text-underline-offset: 3px; transition: color .2s ease, text-decoration-color .2s ease; }
.ng-inline-link:hover { color: var(--accent); text-decoration-color: var(--secondary); }
.ng-process { color: white; background: ${palette.deep}; }
.ng-process__title { max-width: 700px; }
.ng-process .ng-kicker,.ng-process h2 { color: white; }
.ng-process__steps { position: relative; display: grid; grid-template-columns: repeat(5,1fr); gap: 0; margin-top: 62px; }
.ng-process__steps::before { content: ''; position: absolute; left: 5%; right: 5%; top: 24px; height: 1px; background: linear-gradient(90deg,${palette.purple},${palette.green},${palette.purple}); }
.ng-process__steps div { position: relative; display: grid; justify-items: center; gap: 17px; }
.ng-process__steps span { z-index: 1; width: 49px; height: 49px; display: grid; place-items: center; color: ${palette.deep}; background: ${palette.green}; border: 6px solid ${palette.deep}; border-radius: 50%; font-size: 11px; font-weight: 800; }
.ng-process__steps strong { font-size: 12px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; }
.ng-cta-wrap { background: white; }
.ng-cta { display: grid; grid-template-columns: 74px minmax(0,1fr) auto; align-items: center; gap: 30px; padding: 34px 36px; background: #f1f6e9; border: 1px solid #d8e6c8; border-radius: 11px; }
.ng-cta__icon { width: 72px; height: 72px; display: grid; place-items: center; color: #4d7627; border: 1px solid #cfe0b8; border-radius: 50%; }
.ng-cta__icon svg { width: 34px; height: 34px; }
.ng-cta__label { display: block; margin-bottom: 7px; color: #657559; font-size: 10px; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; }
.ng-cta h2 { max-width: 530px; margin: 0 0 12px; font-size: clamp(24px, 2.4vw, 32px); line-height: 1.15; letter-spacing: -.035em; font-weight: 600; }
.ng-cta__copy > p { max-width: 680px; margin: 0 0 10px; color: #5a625f; font-size: 14px; line-height: 1.6; font-weight: 400; }
.ng-cta__contacts { display: flex; flex-wrap: wrap; gap: 5px 18px; color: #4f593f; font-size: 13px; line-height: 1.6; }
.ng-cta__button { min-height: 52px; padding: 0 27px; display: inline-flex; align-items: center; justify-content: center; gap: 28px; color: white; background: ${palette.purple}; border-radius: 999px; font-size: 13px; font-weight: 600; white-space: nowrap; transition: transform .25s ease,background .25s ease; }
.ng-cta__button:hover { transform: translateY(-2px); background: ${palette.deep}; }

/* Page identities: the content model stays shared while colour, composition and data motifs rotate. */
.ng-page { --accent: ${palette.green}; --accent-soft: ${palette.greenSoft}; --secondary: ${palette.purple}; }
.ng-page .ng-eyebrow::before,.ng-page .ng-kicker::before { background: var(--accent); }
.ng-page .ng-industry-sector,.ng-page .ng-button--light { background: var(--accent); }
.ng-page .ng-kicker,.ng-page .ng-facts strong { color: var(--secondary); }
.ng-page .ng-graphic { box-shadow: 18px 18px 0 var(--accent-soft); }
.ng-page .ng-graphic__top strong { color: var(--accent); }
.ng-page .ng-scenes figcaption span { color: var(--accent); }
.ng-page .ng-card { border-top-color: var(--secondary); }
.ng-page .ng-card__icon { color: var(--secondary); background: var(--accent-soft); }
.ng-page .ng-section--layout-2 .ng-card { border-top-color: ${palette.line}; border-left-color: var(--accent); }
.ng-page .ng-section--layout-0 .ng-list-grid .ng-card:nth-child(3n + 2) { background: color-mix(in srgb,var(--accent-soft) 54%,white); }
.ng-page .ng-card--wide { background: var(--secondary); border-color: var(--secondary); }
.ng-page .ng-card--wide .ng-card__icon,.ng-page .ng-process__steps span { background: var(--accent); }
.ng-page .ng-card.ng-card--wide h3,.ng-page .ng-card.ng-card--wide p { color: #fff; }
.ng-page .ng-process__steps::before { background: linear-gradient(90deg,var(--secondary),var(--accent),var(--secondary)); }
.ng-page .ng-cta { background: color-mix(in srgb,var(--accent-soft) 48%,white); border-color: color-mix(in srgb,var(--accent) 35%,white); }
.ng-page .ng-cta__button { background: var(--secondary); }

.ng-mini-visual { width: min(100%,340px); min-height: 118px; margin-top: 30px; overflow: hidden; border: 1px solid color-mix(in srgb,var(--secondary) 15%,white); border-radius: 8px; background: white; }
.ng-mini-visual--bars { height: 138px; display: flex; align-items: flex-end; gap: 10px; padding: 18px 20px 14px; }
.ng-mini-visual--bars span { height: 100%; flex: 1; display: flex; flex-direction: column; justify-content: flex-end; align-items: center; gap: 7px; }
.ng-mini-visual--bars i { width: 100%; height: var(--bar); min-height: 12px; display: block; border-radius: 3px 3px 0 0; background: linear-gradient(180deg,var(--accent),color-mix(in srgb,var(--accent) 56%,var(--secondary))); }
.ng-mini-visual--bars small { color: #8a858e; font-size: 8px; font-weight: 700; }
.ng-mini-visual--donut { display: flex; align-items: center; gap: 20px; padding: 17px 20px; }
.ng-mini-visual--donut > div { width: 82px; height: 82px; flex: 0 0 82px; display: grid; place-content: center; text-align: center; border-radius: 50%; background: radial-gradient(circle at center,white 54%,transparent 55%),conic-gradient(var(--accent) 0 72%,var(--accent-soft) 72%); }
.ng-mini-visual--donut strong { color: var(--secondary); font-size: 18px; line-height: 1; }
.ng-mini-visual--donut span { color: #77717d; font-size: 7px; text-transform: uppercase; letter-spacing: .08em; }
.ng-mini-visual--donut p { margin: 0; color: var(--secondary); font-size: 11px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; }
.ng-mini-visual--pulse { padding: 17px 20px 13px; background: var(--secondary); }
.ng-mini-visual--pulse svg { width: 100%; display: block; overflow: visible; }
.ng-mini-visual--pulse path { fill: none; stroke: var(--accent); stroke-width: 2.5; }
.ng-mini-visual--pulse circle { fill: var(--accent); stroke: var(--secondary); stroke-width: 2; }
.ng-mini-visual--pulse span { color: rgba(255,255,255,.58); font-size: 8px; text-transform: uppercase; letter-spacing: .1em; }

.ng-page--fieldwork .ng-section { background-image: linear-gradient(90deg,transparent 0 49.95%,rgba(44,17,97,.045) 50%,transparent 50.05%); }
.ng-page--fieldwork .ng-card { border-top-width: 1px; border-left: 3px solid var(--accent); border-radius: 2px; }
.ng-page--fieldwork .ng-mini-visual { border-radius: 2px; }

.ng-scenes--1 { grid-template-columns: minmax(260px,.72fr) minmax(0,1.5fr); }
.ng-scenes--1 .ng-scenes__lead { grid-column: 2; }
.ng-scenes--1 .ng-scenes__side { grid-column: 1; grid-row: 1 / span 2; }
.ng-scenes--2 { grid-template-columns: repeat(12,1fr); grid-template-rows: 250px 320px; }
.ng-scenes--2 .ng-scenes__lead { grid-column: 1 / 9; grid-row: 1 / 3; min-height: 570px; }
.ng-scenes--2 .ng-scenes__side { grid-column: 9 / 13; grid-row: 1 / 3; }
.ng-scenes--fieldwork figure { border-radius: 8px; }
.ng-scenes--fieldwork .ng-scenes__lead img { filter: saturate(.85) contrast(1.06); }

@media (max-width: 900px) {
  .ng-hero { min-height: 520px; }
  .ng-hero__veil { background: linear-gradient(90deg,rgba(24,10,54,.96),rgba(24,10,54,.66)); }
  .ng-hero__content { margin-left: max(32px, calc((100vw - var(--max, 1400px))/2)); width: min(760px, calc(100% - 64px)); padding: 40px 0; }
  .ng-hero h1 { font-size: clamp(32px, 5.5vw, 44px); line-height: 1.1; }
  .ng-intro,.ng-scenes,.ng-section,.ng-process,.ng-cta-wrap { padding: clamp(52px,6vw,84px) max(32px, calc((100vw - var(--max, 1400px))/2)); }
  .ng-intro h2,.ng-section h2,.ng-process h2,.ng-cta h2 { font-size: clamp(25px, 3.8vw, 32px); line-height: 1.2; }
  .ng-intro { grid-template-columns: 1fr; }
  .ng-section { grid-template-columns: 1fr; }
  .ng-section__head { position: static; }
  .ng-graphic { max-width: 620px; }
  .ng-scenes { grid-template-columns: 1fr; }
  .ng-scenes__lead { min-height: 480px; grid-row: auto; }
  .ng-scenes__side { grid-template-columns: 1fr 1fr; grid-template-rows: auto; }
  .ng-scenes__side figure { min-height: 250px; }
  .ng-cta { grid-template-columns: 72px 1fr; }
  .ng-cta__button { grid-column: 1 / -1; justify-self: stretch; }
  .ng-scenes--1,.ng-scenes--2 { grid-template-columns: 1fr; grid-template-rows: auto; }
  .ng-scenes--1 .ng-scenes__lead,.ng-scenes--1 .ng-scenes__side,.ng-scenes--2 .ng-scenes__lead,.ng-scenes--2 .ng-scenes__side { grid-column: auto; grid-row: auto; }
  .ng-section--single { min-height: 0; }
  .ng-section--single .ng-card { min-height: 220px; }
}
@media (max-width: 600px) {
  .ng-hero { min-height: 480px; }
  .ng-hero__content { margin-left: 20px; width: calc(100% - 40px); padding: 36px 0 72px; }
  .ng-hero h1 { font-size: clamp(28px, 8vw, 36px); line-height: 1.12; }
  .ng-intro h2,.ng-section h2,.ng-process h2,.ng-cta h2 { font-size: clamp(23px, 6vw, 28px); line-height: 1.22; }
  .ng-intro,.ng-scenes,.ng-section,.ng-process,.ng-cta-wrap { padding: 48px 20px; }
  .ng-intro,.ng-section,.ng-process,.ng-cta { padding-block: 68px; }
  .ng-facts { grid-template-columns: 1fr; }
  .ng-facts div { grid-template-columns: 45px 1fr; align-items: center; }
  .ng-graphic { padding: 20px; box-shadow: 10px 10px 0 ${palette.greenSoft}; }
  .ng-scenes { padding-top: 18px; }
  .ng-scenes__lead { min-height: 400px; }
  .ng-scenes__side { grid-template-columns: 1fr; }
  .ng-scenes__side figure { min-height: 240px; }
  .ng-scenes__note { position: relative; left: auto; bottom: auto; width: 100%; box-shadow: none; border: 1px solid ${palette.line}; }
  .ng-list-grid,.ng-method-grid { grid-template-columns: 1fr; }
  .ng-card--wide { grid-column: auto; }
  .ng-cta { grid-template-columns: 1fr; padding: 28px 24px; }
  .ng-cta__icon { width: 62px; height: 62px; }
  .ng-cta__button { grid-column: auto; width: 100%; white-space: normal; }
  .ng-process__steps { grid-template-columns: 1fr; gap: 18px; margin-top: 38px; }
  .ng-process__steps::before { left: 24px; right: auto; top: 5%; bottom: 5%; width: 1px; height: auto; }
  .ng-process__steps div { grid-template-columns: 49px 1fr; justify-items: start; align-items: center; }
  .ng-mini-visual { width: 100%; }
}
`;

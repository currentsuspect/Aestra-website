import type { SignUpPurpose } from "./components/SignUpModal";

export interface PageProps {
  setPage: (page: string) => void;
  topOffset?: number;
  /** Open a sign-up dialog (Pricing: Supporter news, the Founding Supporter list). */
  onSignUp?: (purpose: SignUpPurpose) => void;
  /** Home hero reports whether its CTA is on screen; the nav button hides while it is. */
  onHeroCtaVisibility?: (visible: boolean) => void;
  /** A beta download button was pressed: the donate page follows once the download has started (App.handleDownloaded). */
  onDownloaded?: (os: "windows" | "linux") => void;
}

export interface NavbarProps extends PageProps {
  /** Collapse the Download button (the hero's own is on screen, or this is the download page). */
  hideDownload?: boolean;
  activePage: string;
  topOffset?: number;
}

export interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "outline";
  className?: string;
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg" | "icon";
  className?: string;
  icon?: React.ComponentType<{ className?: string }>;
  iconPosition?: "left" | "right";
}

export interface FeatureCardProps {
  label: string;
  title: string;
  description: string;
  visual: React.ReactNode;
  /** Tracklist position, rendered as a zero-padded readout. */
  index?: number;
  delay?: number;
}

export interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** Render as another element, e.g. "li" inside a list. */
  as?: "div" | "li";
}

export interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export type PageId =
  | "home"
  | "features"
  | "pricing"
  | "changelog"
  | "docs"
  | "download"
  | "plugins"
  | "login"
  | "account"
  | "privacy"
  | "terms"
  | "about"
  | "roadmap"
  | "recovery"
  | "donate"
  | "404";

type SEOConstants = Record<PageId, string>;

const asSEO = <T extends SEOConstants>(c: T): T => c;

export const PAGE_PATHS = asSEO({
  home: "/",
  features: "/features",
  pricing: "/pricing",
  changelog: "/changelog",
  docs: "/docs",
  download: "/download",
  plugins: "/plugins",
  login: "/login",
  account: "/account",
  privacy: "/privacy",
  terms: "/terms",
  about: "/about",
  roadmap: "/roadmap",
  recovery: "/recovery",
  donate: "/donate",
  "404": "/404",
});

export const PAGE_TITLES = asSEO({
  home: "Aestra: a free DAW for Windows and Linux",
  features: "Features · Aestra",
  pricing: "Pricing · Aestra",
  changelog: "Changelog · Aestra",
  docs: "Documentation · Aestra",
  download: "Download · Aestra",
  plugins: "Plugins · Aestra",
  login: "Accounts · Aestra",
  account: "Accounts · Aestra",
  privacy: "Privacy Policy · Aestra",
  terms: "Terms of Service · Aestra",
  about: "About · Aestra",
  roadmap: "Roadmap · Aestra",
  recovery: "Recovery Center · Aestra",
  donate: "Donate · Aestra",
  "404": "Not Found · Aestra",
});

export const PAGE_DESCRIPTIONS = asSEO({
  home: "Make music, not excuses. A download under 8 MB that runs on old laptops with 4 GB of RAM: sampler, piano roll and 11 effects built in. The free beta is out now.",
  features: "Create, understand and finish in Aestra: loop-first workflow, an inspectable native engine, routing you can see, translation previews and mix history.",
  pricing: "Aestra pricing: the whole DAW and every Aestra plugin free; Supporter at $5/month, $50/year or KES 300/month by M-Pesa pays for hosted features like shared projects; the first 500 people to back Aestra, by donation or as Supporters, are Founding Supporters.",
  changelog: "Every Aestra release, newest first: what's new, fixed and faster in each version, with the screenshots that shipped with it.",
  docs: "Learn Aestra step by step: install it, make your first beat, write melodies, record, mix and export a song. With screenshots, shortcuts and what to do when something goes wrong.",
  download: "Get Aestra for Windows or Linux. The public beta is free to download, or build it from source.",
  plugins: "Eleven effects free in every copy of Aestra: EQ, Compressor, Verb, Delay, Limit, OTT, Transient, Sat, Filter, Drift and LFO, shown as they look in the current build.",
  login: "Aestra accounts aren't built yet. There is nothing to sign in to.",
  account: "Aestra accounts aren't built yet. There are no licenses or downloads to manage.",
  privacy: "Aestra privacy policy: what we count, what Aestra sends, and what stays on your computer.",
  terms: "Aestra terms of service: ASSAL v1.2 license, your music is yours, Supporter and Founding Supporter details.",
  about: "About Aestra Studios: building a DAW that keeps up with producers instead of getting in their way.",
  roadmap: "Aestra's public roadmap. What works today, what's being built, what comes next, and what's still just an idea.",
  recovery: "Report a bug, investigate it with a coding agent, contribute a fix upstream, or recover a damaged project. Aestra's debugging protocol, published and versioned.",
  donate: "Aestra is free, with no limits. Donate any amount through Paystack to help keep it going.",
  "404": "Page not found — Aestra",
});

export const PAGE_KEYWORDS = asSEO({
  home: "DAW, digital audio workstation, free DAW, music production software, native DAW, producer workflow, VST3, CLAP, beat making, mixing, recording, Aestra",
  features: "DAW features, native audio engine, pattern workflow, signal routing, audition mode, version control, music production tools",
  pricing: "DAW pricing, free DAW, free plugins, music software subscription, founding supporter, supporter plan, M-Pesa",
  changelog: "DAW changelog, release notes, Aestra updates, music software updates, version history",
  docs: "Aestra documentation, how to use Aestra, Aestra timeline, DAW for beginners, build Aestra from source, architecture, contributing",
  download: "download Aestra, free DAW download, Windows DAW, Linux DAW, build from source, native audio workstation",
  plugins: "AestraVerb, AestraEQ, AestraComp, AestraDrift, AestraDelay, AestraFilter, AestraSat, AestraOTT, AestraLFO, AestraLimit, free plugins, built-in plugins, native audio plugins, EQ plugin, reverb plugin, compressor plugin, saturation plugin, limiter plugin",
  login: "Aestra accounts",
  account: "Aestra accounts",
  privacy: "Aestra privacy policy, data handling, anonymous counts, crash reports",
  terms: "Aestra terms of service, ASSAL license, source available, your music is yours",
  about: "about Aestra Studios, Dylan Makori, founder, mission, Aestra team",
  roadmap: "Aestra roadmap, Aestra public roadmap, upcoming features, DAW development",
  recovery: "Aestra bug report, DAW crash, corrupted project recovery, agent debugging protocol, contribute fix, Aestra support, project won't open",
  donate: "donate to Aestra, support Aestra, free DAW, Paystack",
  "404": "page not found, 404, Aestra",
});

export const PAGE_OG_TYPES = asSEO({
  home: "website",
  features: "website",
  pricing: "product",
  changelog: "article",
  docs: "article",
  download: "website",
  plugins: "website",
  login: "website",
  account: "website",
  privacy: "article",
  terms: "article",
  about: "profile",
  roadmap: "article",
  recovery: "article",
  donate: "website",
  "404": "website",
});

export const PAGE_OG_IMAGES = asSEO({
  home: "/og-image-2026-12b.png",
  features: "/og-image-2026-12b.png",
  pricing: "/og-image-2026-12b.png",
  changelog: "/og-image-2026-12b.png",
  docs: "/og-image-2026-12b.png",
  download: "/og-image-2026-12b.png",
  plugins: "/og-image-2026-12b.png",
  login: "/og-image-2026-12b.png",
  account: "/og-image-2026-12b.png",
  privacy: "/og-image-2026-12b.png",
  terms: "/og-image-2026-12b.png",
  about: "/og-image-2026-12b.png",
  roadmap: "/og-image-2026-12b.png",
  recovery: "/og-image-2026-12b.png",
  donate: "/og-image-2026-12b.png",
  "404": "/og-image-2026-12b.png",
});

export const PAGE_ROBOTS = asSEO({
  home: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
  features: "index, follow, max-snippet:-1, max-image-preview:large",
  pricing: "index, follow, max-snippet:-1",
  changelog: "index, follow, max-snippet:-1, max-image-preview:large",
  docs: "index, follow, max-snippet:-1",
  download: "index, follow",
  plugins: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
  login: "noindex, nofollow",
  account: "noindex, nofollow",
  privacy: "index, follow, max-snippet:-1",
  terms: "index, follow, max-snippet:-1",
  about: "index, follow",
  roadmap: "index, follow, max-snippet:-1",
  recovery: "index, follow, max-snippet:-1",
  donate: "index, follow",
  "404": "noindex, nofollow",
});

export const PAGE_SECTION_TITLES = asSEO({
  home: "Home",
  features: "Features",
  pricing: "Pricing",
  changelog: "Changelog",
  docs: "Documentation",
  download: "Download",
  plugins: "Plugins",
  login: "Accounts",
  account: "Accounts",
  privacy: "Privacy Policy",
  terms: "Terms of Service",
  about: "About",
  roadmap: "Roadmap",
  recovery: "Recovery Center",
  donate: "Donate",
  "404": "Not Found",
});

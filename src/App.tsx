import React, { useState, useEffect, useCallback, useRef, lazy, Suspense } from "react";
import { Navbar } from "./components/Navbar";
import { SignUpModal } from "./components/SignUpModal";
import { ToastProvider } from "./components/Toast";
import { Footer } from "./components/Footer";
import { LoadingFallback } from "./components/ui";
import { Hero, Details, Principles, Status, Cost, FAQ as HomeFAQ, FounderCountdown, ClosingCTA } from "./pages/Home";
import { routeLoaders } from "./routes";
import { resolvePage, prefersReducedMotion } from "./lib";
import { groupOf, guidePageOf } from "./docs/guide/pages";
import type { PageProps } from "./types";
import type { SignUpPurpose } from "./components/SignUpModal";
import {
  PAGE_TITLES,
  PAGE_DESCRIPTIONS,
  PAGE_KEYWORDS,
  PAGE_PATHS,
  PAGE_OG_TYPES,
  PAGE_OG_IMAGES,
  PAGE_ROBOTS,
  PAGE_SECTION_TITLES,
} from "./types";
import { buildPageStructuredData, updateMetaTag } from "./seo";
import { useTheme } from "./hooks/useTheme";

const Features = lazy(() => routeLoaders.features().then(m => ({ default: m.Features })));
const Downloads = lazy(() => routeLoaders.download().then(m => ({ default: m.Downloads })));
const Pricing = lazy(() => routeLoaders.pricing().then(m => ({ default: m.Pricing })));
const Changelog = lazy(() => routeLoaders.changelog().then(m => ({ default: m.Changelog })));
const Docs = lazy(() => routeLoaders.docs().then(m => ({ default: m.Docs })));
const Dashboard = lazy(() => import("./pages/Dashboard").then(m => ({ default: m.Dashboard })));
const Privacy = lazy(() => routeLoaders.privacy().then(m => ({ default: m.Privacy })));
const Terms = lazy(() => routeLoaders.terms().then(m => ({ default: m.Terms })));
const About = lazy(() => routeLoaders.about().then(m => ({ default: m.About })));
const Roadmap = lazy(() => routeLoaders.roadmap().then(m => ({ default: m.Roadmap })));
const PluginsPage = lazy(() => routeLoaders.plugins().then(m => ({ default: m.Plugins })));
const Recovery = lazy(() => routeLoaders.recovery().then(m => ({ default: m.Recovery })));
const Donate = lazy(() => routeLoaders.donate().then(m => ({ default: m.Donate })));
const NotFound = lazy(() => import("./pages/NotFound").then(m => ({ default: m.NotFound })));

const PageLoader = () => <LoadingFallback />;

const LazyPage = ({ children }: { children: React.ReactNode }) => (
  <Suspense fallback={<PageLoader />}>{children}</Suspense>
);

const scrollOpts: ScrollIntoViewOptions = prefersReducedMotion() ? { behavior: "auto" } : { behavior: "smooth" };

const queryHash = (hash: string) => {
  try {
    return document.querySelector(hash);
  } catch {
    return null;
  }
};

export const App = () => {
  const [page, setPage] = useState(() => resolvePage(window.location.pathname));
  useTheme();

  // Enable native browser scroll restoration. We only force scrollTo(0, 0)
  // for top-level page transitions, not for popstate (back/forward) which
  // should restore the user's previous scroll position automatically.
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'auto';
    }
  }, []);

  // Update document title, SEO meta, and per-page structured data on navigation
  useEffect(() => {
    // A page of the guide ("docs/mixer") is a docs page with a title, summary and address of its own.
    const guide = guidePageOf(page);
    const pageId = (guide ? "docs" : page in PAGE_TITLES ? page : "404") as keyof typeof PAGE_TITLES;
    const title = guide ? `${guide.title} · Aestra guide` : PAGE_TITLES[pageId] || PAGE_TITLES["404"];
    const desc = guide ? guide.summary : PAGE_DESCRIPTIONS[pageId] || PAGE_DESCRIPTIONS["home"];
    const keywords = PAGE_KEYWORDS[pageId] || PAGE_KEYWORDS["home"];
    const path = guide ? `/${page}` : PAGE_PATHS[pageId] || "/";
    const url = `https://www.aestra.studio${path === "/" ? "/" : path}`;
    const ogType = PAGE_OG_TYPES[pageId] || "website";
    const ogImage = PAGE_OG_IMAGES[pageId] || "/og-image-2026-12b.png";
    const ogImageAbs = `https://www.aestra.studio${ogImage}`;
    const robots = PAGE_ROBOTS[pageId] || "index, follow";
    const sectionTitle = PAGE_SECTION_TITLES[pageId] || "Home";

    document.title = title;
    document.documentElement.lang = "en";

    updateMetaTag("description", desc, true);
    updateMetaTag("keywords", keywords, true);
    updateMetaTag("robots", robots, true);
    updateMetaTag("author", "Aestra Studios", true);

    const setOg = (property: string, content: string) => {
      let el = document.querySelector(`meta[property="${property}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("property", property);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setOg("og:title", title);
    setOg("og:description", desc);
    setOg("og:url", url);
    setOg("og:type", ogType);
    setOg("og:image", ogImageAbs);
    setOg("og:image:secure_url", ogImageAbs);
    setOg("og:site_name", "Aestra");

    const setTwitter = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("name", name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    setTwitter("twitter:title", title);
    setTwitter("twitter:description", desc);
    setTwitter("twitter:image", ogImageAbs);
    setTwitter("twitter:card", "summary_large_image");

    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", url);

    // Every page, home included, gets its own graph: the static graph in
    // index.html carries only what is true on every page (site, studio,
    // founder), so nothing here repeats it.
    const pageStructuredData = buildPageStructuredData(pageId, sectionTitle, url, guide && { ...guide, group: groupOf(guide.slug)?.title ?? "" });
    let ldScript = document.getElementById("page-structured-data") as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement("script");
      ldScript.type = "application/ld+json";
      ldScript.id = "page-structured-data";
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(pageStructuredData);
  }, [page]);

  // Track whether the next page change is the result of a popstate (back/forward).
  // If so, we don't force scrollTo(0, 0) — let the browser restore position.
  const isPopState = useRef(false);

  useEffect(() => {
    const onPopState = () => {
      isPopState.current = true;
      setPage(resolvePage(window.location.pathname));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // Handle hash scrolling + scroll-to-top on page change
  useEffect(() => {
    const hash = window.location.hash;
    if (hash && hash.length > 1) {
      // Retry until the lazy-loaded target exists.
      let attempts = 0;
      const tryScroll = () => {
        const target = queryHash(hash);
        if (target) {
          target.scrollIntoView(scrollOpts);
          (target as HTMLElement).focus?.({ preventScroll: true });
        } else if (attempts++ < 20) {
          setTimeout(tryScroll, 100);
        }
      };
      tryScroll();
    } else if (!isPopState.current) {
      window.scrollTo(0, 0);
    }
    isPopState.current = false;
  }, [page]);

  // Handle anchor clicks (in-page navigation)
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest("a[href^='#']");
      if (!target) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      const hash = target.getAttribute("href");
      if (!hash || hash === "#") return;
      e.preventDefault();
      const dest = queryHash(hash);
      if (dest) {
        dest.scrollIntoView(scrollOpts);
        (dest as HTMLElement).focus?.({ preventScroll: true });
      }
      window.history.pushState(null, "", hash);
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  const handleSetPage = useCallback((newPage: string) => {
    setPage(newPage.split("#")[0]); // a link may name a section: "docs/mixer#balance"
    const path = newPage === "home" ? "/" : `/${newPage}`;
    window.history.pushState(null, "", path);
  }, []);

  // Right after a download button is pressed, the donate page takes over (the download carries on in the background).
  // The short wait lets the browser start the download before the page changes.
  const handleDownloaded = useCallback((os: "windows" | "linux") => {
    window.setTimeout(() => {
      window.history.pushState(null, "", `/donate?from=${os}`);
      setPage("donate");
      window.scrollTo(0, 0);
    }, 400);
  }, []);

  const [signUpOpen, setSignUpOpen] = useState(false);
  const [signUpPurpose, setSignUpPurpose] = useState<SignUpPurpose>("supporter-notify");
  const [heroCtaVisible, setHeroCtaVisible] = useState(page === "home"); // the hero is on screen first; it corrects this once mounted
  const handleSignUp = useCallback((purpose: SignUpPurpose) => {
    setSignUpPurpose(purpose);
    setSignUpOpen(true);
  }, []);

  // Links shared before the beta asked for early access (aestra.studio/?alpha, or #early-access). It is a download now.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.has("alpha") || window.location.hash === "#early-access") {
      window.history.replaceState(null, "", "/download");
      setPage("download");
    }
  }, []);

  const withShell = (content: React.ReactNode, navPage: string) => (
    <>
      <Navbar activePage={navPage} setPage={handleSetPage} hideDownload={navPage === "download"} />
      {content}
      <Footer setPage={handleSetPage} />
    </>
  );

  const renderPage = () => {
    switch (page.startsWith("docs/") ? "docs" : page) {
      case "home":
        return (
          <>
            <Navbar activePage="home" setPage={handleSetPage} hideDownload={heroCtaVisible} />
            <Hero setPage={handleSetPage} onHeroCtaVisibility={setHeroCtaVisible} />
            <Details setPage={handleSetPage} />
            <Status setPage={handleSetPage} />
            <Principles />
            <Cost setPage={handleSetPage} />
            <HomeFAQ setPage={handleSetPage} />
            <FounderCountdown />
            <ClosingCTA setPage={handleSetPage} />
            <Footer setPage={handleSetPage} />
          </>
        );
      case "features":
        return (
          <LazyPage>
            <Features setPage={handleSetPage} />
          </LazyPage>
        );
      case "pricing":
        return withShell(<LazyPage><Pricing setPage={handleSetPage} onSignUp={handleSignUp} /></LazyPage>, "pricing");
      case "changelog":
        return withShell(<LazyPage><Changelog setPage={handleSetPage} /></LazyPage>, "changelog");
      case "docs":
        return withShell(<LazyPage><Docs page={page} setPage={handleSetPage} /></LazyPage>, "docs");
      case "download":
        return withShell(<LazyPage><Downloads setPage={handleSetPage} onDownloaded={handleDownloaded} /></LazyPage>, "download");
      case "login":
      case "account":
        return withShell(<LazyPage><Dashboard setPage={handleSetPage} /></LazyPage>, "home");
      case "privacy":
        return (
          <>
            <Navbar activePage="" setPage={handleSetPage} />
            <LazyPage><Privacy setPage={handleSetPage} /></LazyPage>
            <Footer setPage={handleSetPage} />
          </>
        );
      case "terms":
        return (
          <>
            <Navbar activePage="" setPage={handleSetPage} />
            <LazyPage><Terms setPage={handleSetPage} /></LazyPage>
            <Footer setPage={handleSetPage} />
          </>
        );
      case "about":
        return withShell(<LazyPage><About setPage={handleSetPage} /></LazyPage>, "");
      case "roadmap":
        return withShell(<LazyPage><Roadmap setPage={handleSetPage} /></LazyPage>, "roadmap");
      case "plugins":
        return withShell(<LazyPage><PluginsPage setPage={handleSetPage} /></LazyPage>, "plugins");
      case "recovery":
        return withShell(<LazyPage><Recovery setPage={handleSetPage} /></LazyPage>, "");
      case "donate":
        return withShell(<LazyPage><Donate setPage={handleSetPage} /></LazyPage>, "");
      default:
        return (
          <LazyPage>
            <div className="flex flex-col min-h-screen">
              <Navbar activePage="" setPage={handleSetPage} />
              <div className="flex-1">
                <NotFound setPage={handleSetPage} />
              </div>
              <Footer setPage={handleSetPage} />
            </div>
          </LazyPage>
        );
    }
  };

  return (
    <ToastProvider>
      <div className="site-shell min-h-screen text-fg font-sans selection:bg-accent-soft">
        <SignUpModal open={signUpOpen} onClose={() => setSignUpOpen(false)} purpose={signUpPurpose} />
        <main className="outline-none" id="main-content" tabIndex={-1}>
          {renderPage()}
        </main>
      </div>
    </ToastProvider>
  );
};

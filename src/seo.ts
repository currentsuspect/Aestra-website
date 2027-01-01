import { useEffect } from "react";
import { RELEASES } from "./changelogData";

/** The one public origin. The apex redirects here; every absolute URL we emit uses it. */
export const ORIGIN = "https://www.aestra.studio";
export const ORG_ID = `${ORIGIN}/#organization`;
export const SOFTWARE_ID = `${ORIGIN}/#software`;

export const SITE = {
  name: "Aestra",
  url: ORIGIN,
  description:
    "Aestra is a free DAW for Windows and Linux: a download under 8 MB that runs on old laptops with 4 GB of RAM, with a sampler, piano roll and 11 effects built in. The free beta is out now.",
  twitter: "@aestrastudios",
  twitterUrl: "https://x.com/aestrastudios",
  github: "https://github.com/currentsuspect/Aestra",
  organization: {
    "@context": "https://schema.org",
    "@id": ORG_ID,
    name: "Aestra Studios",
  },
};

const LATEST = RELEASES.find((r) => r.status !== "active") ?? RELEASES[0];
/** "Sep 12, 2026" → "2026-09-12", read as a calendar date (no timezone shift). */
const isoDate = (d: string) => {
  const t = new Date(d);
  if (Number.isNaN(t.getTime())) return undefined;
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`;
};

/** Aestra itself, with its version and date taken from the newest shipped release. */
export const softwareApplication = () => ({
  "@type": "SoftwareApplication",
  "@id": SOFTWARE_ID,
  name: "Aestra",
  alternateName: "Aestra DAW",
  description: SITE.description,
  url: `${ORIGIN}/`,
  applicationCategory: "MultimediaApplication",
  applicationSubCategory: "Digital Audio Workstation",
  operatingSystem: "Linux, Windows",
  softwareVersion: LATEST.version.replace(/^v/, ""),
  datePublished: "2026-12-25",
  dateModified: isoDate(LATEST.date),
  downloadUrl: `${ORIGIN}/download`,
  softwareRequirements:
    "Windows or Linux. A free beta download, or build it from source. macOS isn't supported yet; aiming for early 2027 if enough people need it.",
  screenshot: `${ORIGIN}/og-image-2026-12b.png`,
  featureList: [
    "Runs light on modest hardware",
    "Loop-first workflow with patterns and an Arsenal step sequencer",
    "Visual signal routing",
    "Eleven built-in effects: EQ, Compressor, Verb, Delay, Limit, OTT, Transient, Sat, Filter, Drift and LFO",
    "VST3 and CLAP plugin hosting in a separate process, on Linux and Windows (beta)",
  ],
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
    description: "The whole DAW and every Aestra plugin are free.",
    url: `${ORIGIN}/pricing`,
    availability: "https://schema.org/InStock",
  },
  author: { "@id": `${ORIGIN}/#founder` },
  publisher: { "@id": ORG_ID },
});

/**
 * Puts one JSON-LD block in <head> while the calling page is mounted.
 * Pages own their structured data so it always describes what the page
 * shows; the prerender snapshots it into the static HTML.
 */
export const useStructuredData = (id: string, data: object | null) => {
  const json = data ? JSON.stringify(data) : "";
  useEffect(() => {
    if (!json) return;
    let el = document.getElementById(id) as HTMLScriptElement | null;
    if (!el) {
      el = document.createElement("script");
      el.type = "application/ld+json";
      el.id = id;
      document.head.appendChild(el);
    }
    el.textContent = json;
    return () => { document.getElementById(id)?.remove(); };
  }, [id, json]);
};

export const setMeta = (selector: string, attr: string, value: string) => {
  const el = document.querySelector(selector) as HTMLMetaElement | HTMLLinkElement | null;
  if (el) el.setAttribute(attr, value);
};

export const updateMetaTag = (name: string, content: string, useName: boolean = true) => {
  const selector = useName ? `meta[name="${name}"]` : `meta[property="${name}"]`;
  let el = document.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    if (useName) el.setAttribute("name", name);
    else el.setAttribute("property", name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

export const buildPageStructuredData = (
  page: string,
  sectionTitle: string,
  url: string,
  guide?: { title: string; summary: string; group: string }
) => {
  const base = {
    "@context": "https://schema.org",
    "@graph": [] as object[],
  };

  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${ORIGIN}/`,
      },
    ],
  };

  if (page !== "home") {
    (breadcrumb.itemListElement as { "@type": string; position: number; name: string; item: string }[]).push({
      "@type": "ListItem",
      position: 2,
      name: sectionTitle,
      item: guide ? `${ORIGIN}/docs` : url,
    });
  }
  if (guide) {
    (breadcrumb.itemListElement as { "@type": string; position: number; name: string; item: string }[]).push({
      "@type": "ListItem",
      position: 3,
      name: guide.title,
      item: url,
    });
  }

  if (page !== "home") base["@graph"].push(breadcrumb);

  // Note: the changelog ItemList was previously pushed empty (no
  // itemListElement), which Google drops. The full release data lives
  // in Changelog.tsx; not duplicating it here to keep a single source
  // of truth. The static index.html graph already covers the home page.

  if (page === "pricing") {
    base["@graph"].push({
      "@type": "Product",
      "@id": `${url}#product`,
      name: "Aestra",
      description:
        "A free digital audio workstation for producers, with every Aestra plugin free and an optional Supporter plan for hosted features.",
      brand: { "@id": ORG_ID },
      offers: [
        {
          "@type": "Offer",
          "@id": `${url}#core`,
          name: "Core",
          price: "0",
          priceCurrency: "USD",
          description: "The whole DAW and every Aestra plugin, free.",
          url,
          availability: "https://schema.org/InStock",
        },
        {
          "@type": "Offer",
          "@id": `${url}#supporter`,
          name: "Supporter",
          price: "5",
          priceCurrency: "USD",
          description: "Monthly or annual subscription that pays for hosted features: shared projects, work kept online and sync. KES 300/month by M-Pesa in Kenya.",
          url,
          availability: "https://schema.org/PreOrder",
        },
      ],
    });
  }

  if (page === "home" || page === "download") {
    base["@graph"].push(softwareApplication());
  }

  if (page === "about") {
    base["@graph"].push({
      "@type": "AboutPage",
      "@id": `${url}#about`,
      name: "About Aestra Studios",
      url,
      mainEntity: { "@id": ORG_ID },
    });
  }

  if (page === "docs") {
    base["@graph"].push({
      "@type": "TechArticle",
      "@id": `${url}#docs`,
      name: guide?.title ?? "Aestra documentation",
      headline: guide?.title ?? "Aestra documentation",
      ...(guide ? { articleSection: guide.group } : {}),
      description: guide?.summary ??
        "Documentation for the Aestra DAW: a guide from installing it to exporting a song, shortcuts, troubleshooting, and the build and technical docs.",
      author: { "@id": `${ORIGIN}/#founder` },
      publisher: { "@id": ORG_ID },
      inLanguage: "en-US",
    });
  }

  if (page === "recovery") {
    base["@graph"].push({
      "@type": "TechArticle",
      "@id": `${url}#recovery`,
      name: "Aestra Recovery Center",
      headline: "Report. Investigate. Recover.",
      description:
        "How to report an Aestra bug, investigate it with a coding agent under a versioned protocol, contribute a fix upstream, or recover a damaged project.",
      author: { "@id": `${ORIGIN}/#founder` },
      publisher: { "@id": ORG_ID },
      inLanguage: "en-US",
    });
  }

  if (page === "privacy" || page === "terms" || page === "404") {
    base["@graph"].push({
      "@type": "WebPage",
      "@id": url,
      name: sectionTitle,
      url,
      isPartOf: { "@id": `${ORIGIN}/#website` },
      inLanguage: "en-US",
    });
  }

  return base;
};

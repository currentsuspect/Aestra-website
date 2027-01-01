import data from "./pages.json";

/* The list of guide pages: order, titles and which are written. scripts/prerender.mjs reads the same file, so a page
   marked "written" is built, linked, searched and put in the sitemap, and one that isn't shows as "Soon". */

export type GuidePage = { slug: string; title: string; summary: string; written: boolean };
export type GuideGroup = { title: string; lede: string; pages: GuidePage[] };

export const GUIDE_VERSION: string = data.version;
export const GUIDE: GuideGroup[] = data.groups;
export const WRITTEN: GuidePage[] = GUIDE.flatMap((g) => g.pages).filter((p) => p.written);

export const guidePath = (slug: string) => `/docs/${slug}`;

/** The guide page a site page id ("docs/mixer") stands for, if it is one. */
export const guidePageOf = (page: string): GuidePage | undefined =>
  page.startsWith("docs/") ? WRITTEN.find((p) => p.slug === page.slice(5)) : undefined;

export const groupOf = (slug: string) => GUIDE.find((g) => g.pages.some((p) => p.slug === slug));

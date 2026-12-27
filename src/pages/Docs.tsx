import React, { memo, useState } from "react";
import { FadeIn } from "../components/ui";
import { withTerms } from "../components/Term";
import { Article } from "../docs/guide/Article";
import { GUIDE, GUIDE_VERSION, guidePageOf, guidePath } from "../docs/guide/pages";
import { Num, Rich, Shot } from "../docs/guide/parts";
import { GuideSearch } from "../docs/guide/search";
import { TOUR, TOUR_SHOT } from "../docs/guide/tour";
import type { PageProps } from "../types";

/* ─────────────────────────────────────────────────────────────────
   Docs: a welcome, the app with its parts numbered, and the guide.

   /docs is this page; /docs/<slug> is one page of the guide (src/docs/guide,
   see docs/docs-guide.md). Below the guide is the technical documentation,
   which still lives in the Aestra repository next to the code ("the website
   orchestrates, the repos own truth"). Every repository link points at a file
   on main; when a file moves, fix the link rather than copying its text.
   ───────────────────────────────────────────────────────────────── */

const REPO = "https://github.com/currentsuspect/Aestra/blob/main";

type Item = { title: string; note?: string; href?: string; page?: string; soon?: boolean };
type Group = { n: string; title: string; lede: string; items?: Item[]; sub?: { title: string; items: Item[] }[] };

/* The guide's own groups come from pages.json; the site's other pages join "Look things up". */
const SITE_PAGES: Item[] = [
  { title: "Recovery Center", note: "Recover a project, or write a bug report with the details filled in.", href: "/recovery", page: "recovery" },
  { title: "Changelog", note: "Every release, with animated previews for many changes.", href: "/changelog", page: "changelog" },
  { title: "Roadmap", note: "What works, what's being built, what's next.", href: "/roadmap", page: "roadmap" },
];

const GROUPS: Group[] = [
  ...GUIDE.map((g, i) => ({
    n: String(i + 1).padStart(2, "0"),
    title: g.title,
    lede: g.lede,
    items: [
      ...g.pages.map((p): Item => ({
        title: p.title,
        note: p.summary,
        ...(p.written ? { href: guidePath(p.slug), page: guidePath(p.slug).slice(1) } : { soon: true }),
      })),
      ...(i === GUIDE.length - 1 ? SITE_PAGES : []),
    ],
  })),
  {
    n: String(GUIDE.length + 1).padStart(2, "0"),
    title: "Under the hood",
    lede: "How Aestra is built and how it works inside. These docs live in the repository, next to the code they describe, so the two change together.",
    sub: [
      {
        title: "Build it",
        items: [
          { title: "Building Aestra", note: "The build guide for Linux and Windows.", href: `${REPO}/docs/getting-started/building.md` },
          { title: "Quickstart", note: "Your first session, once it's built.", href: `${REPO}/docs/getting-started/quickstart.md` },
          { title: "Check your build", note: "A quick test that the public build works on your machine.", href: `${REPO}/docs/getting-started/validate-core-build.md` },
        ],
      },
      {
        title: "How it works",
        items: [
          { title: "Architecture overview", note: "The core, audio, UI and platform layers.", href: `${REPO}/docs/architecture/overview.md` },
          { title: "Threading model", note: "Which thread does what, and why audio gets its own.", href: `${REPO}/docs/technical/THREADING_MODEL.md` },
          { title: "Code glossary", note: "The audio and programming terms used in the code.", href: `${REPO}/docs/technical/glossary.md` },
          { title: "FAQ", note: "Questions from people building and contributing.", href: `${REPO}/docs/technical/faq.md` },
        ],
      },
      {
        title: "Something broke",
        items: [
          { title: "Bug reports guide", note: "What a useful report contains.", href: `${REPO}/docs/developer/bug-reports.md` },
          { title: "Debugging guide", note: "Reproduce a bug and gather logs before you file it.", href: `${REPO}/docs/developer/debugging.md` },
          { title: "Security", note: "How to report a vulnerability privately.", href: `${REPO}/SECURITY.md` },
        ],
      },
      {
        title: "Help build it",
        items: [
          { title: "Contributing", note: "How to set up and send a change.", href: `${REPO}/CONTRIBUTING.md` },
          { title: "Coding style", note: "How the C++ is written.", href: `${REPO}/docs/developer/coding-style.md` },
          { title: "Design rules", note: "The visual language the app follows.", href: `${REPO}/DESIGN.md` },
          { title: "Philosophy", note: "What Aestra is for, in its own words.", href: `${REPO}/philosophy.md` },
          { title: "License", note: "ASSAL v1.2: what you can do with the software. Your music is always yours.", href: `${REPO}/LICENSING.md` },
        ],
      },
    ],
  },
];

const tag = (it: Item) =>
  it.soon ? "Soon" : it.page?.startsWith("docs/") ? "Read" : it.page ? "On this site" : "GitHub";

// Title and tag share the first line on phones, with the note full width below; three columns from sm up.
const rowCls =
  "relative grid grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[minmax(0,13rem)_minmax(0,1fr)_auto] gap-x-6 gap-y-1 py-3.5 items-baseline";

/* A linked row is clickable across its width through the title link's ::after, but the note
   stays outside the link, so a term in it opens its meaning without following the row. */
const Row = ({ item, setPage }: { item: Item; setPage: PageProps["setPage"] }) => {
  const external = item.href?.startsWith("http");
  const title = item.href ? (
    <a
      href={item.href}
      className="text-fg text-[16px] font-semibold group-hover:text-accent transition-colors after:absolute after:inset-0 after:content-['']"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onClick={item.page ? (ev) => {
        if (ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.button !== 0) return;
        ev.preventDefault();
        setPage(item.page!);
      } : undefined}
    >
      {item.title}
    </a>
  ) : (
    <span className="text-fg text-[16px] font-semibold">{item.title}</span>
  );
  return (
    <li className="list-none border-b border-border">
      <div className={`${rowCls}${item.href ? " group" : ""}`}>
        {title}
        {item.note ? (
          <span className="col-span-2 row-start-2 sm:col-span-1 sm:row-start-auto text-muted text-[14.5px] leading-relaxed [&_.term]:relative [&_.term]:z-[1]">
            {withTerms(item.note)}
          </span>
        ) : <span className="hidden sm:block" aria-hidden="true" />}
        <span className={`col-start-2 row-start-1 sm:col-start-auto sm:row-start-auto ${item.soon ? "readout text-dim" : "readout text-accent"}`}>{tag(item)}</span>
      </div>
    </li>
  );
};

const List = ({ items, setPage }: { items: Item[]; setPage: PageProps["setPage"] }) => (
  <ul className="m-0 p-0 border-t border-border-2">
    {items.map((it) => <Row key={it.title} item={it} setPage={setPage} />)}
  </ul>
);

/* The whole window at once, with a number on each part. Pointing at a line lights its number in the picture. */
const Tour = ({ setPage }: { setPage: PageProps["setPage"] }) => {
  const [on, setOn] = useState<number | null>(null);
  return (
    <div className="guide">
      <Shot shot={TOUR_SHOT} on={on} eager />
      <ol className="g-tour m-0 mt-8 p-0 list-none grid sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-2 -mx-3" onPointerLeave={() => setOn(null)}>
        {TOUR.map((t, i) => (
          <li key={t.title} className="flex gap-3.5 p-3" onPointerEnter={() => setOn(i)}>
            <span className="pt-px"><Num n={i + 1} /></span>
            <span className="min-w-0">
              <b className="block text-[16px] font-semibold text-fg">{t.title}</b>
              <span className="block mt-1 text-[15px] leading-relaxed text-muted"><Rich text={t.body} setPage={setPage} /></span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
};

const DocsIndex = ({ setPage }: PageProps) => (
  <div className="pt-32 sm:pt-40 pb-24 sm:pb-32 min-h-screen px-5 sm:px-6">
    <div className="max-w-[1320px] mx-auto">
      {/* Welcome: short, and in one voice. */}
      <FadeIn>
        <p className="readout mb-5">Docs</p>
        <h1 className="display text-[clamp(3.4rem,1.8rem+5.4vw,7.5rem)]">Welcome.</h1>
        <div className="mt-8 max-w-[34rem] space-y-3 text-[17px] leading-relaxed text-fg-muted">
          <p className="text-left">Thanks for choosing Aestra, and for taking the time to understand how it works.</p>
          <p className="text-fg">Let's find our way around.</p>
        </div>
        <div className="mt-8 max-w-[34rem]"><GuideSearch setPage={setPage} /></div>
      </FadeIn>

      {/* The app, with its parts numbered. */}
      <section id="explore" className="pt-16 sm:pt-20 scroll-mt-20" aria-labelledby="explore-title">
        <FadeIn>
          <div className="flex items-baseline justify-between gap-6 border-t border-border-2 pt-4 mb-8">
            <h2 id="explore-title" className="readout m-0">Explore Aestra</h2>
            <span className="readout text-dim">{GUIDE_VERSION}</span>
          </div>
          <Tour setPage={setPage} />
        </FadeIn>
      </section>

      {/* The guide, then everything else, as a map. */}
      <section className="pt-24 sm:pt-32" aria-label="Contents">
        {GROUPS.map((g) => (
          <div key={g.n} className="pt-12 sm:pt-16 first:pt-0 grid lg:grid-cols-12 gap-8 lg:gap-6">
            <FadeIn className="lg:col-span-4">
              <p className="readout mb-4">{g.n}</p>
              <h2 className="display-2 text-[clamp(2rem,1.2rem+2.6vw,3.2rem)]">{g.title}</h2>
              <p className="mt-5 text-left text-muted text-[15px] leading-relaxed max-w-sm">{g.lede}</p>
            </FadeIn>
            <FadeIn delay={0.05} className="lg:col-span-8">
              {g.items && <List items={g.items} setPage={setPage} />}
              {g.sub?.map((s, i) => (
                <div key={s.title} className={i > 0 ? "pt-8" : undefined}>
                  <p className="readout text-dim mb-3">{s.title}</p>
                  <List items={s.items} setPage={setPage} />
                </div>
              ))}
            </FadeIn>
          </div>
        ))}
      </section>
    </div>
  </div>
);

export const Docs = memo(({ page, setPage }: PageProps & { page: string }) => {
  const guide = guidePageOf(page);
  return guide ? <Article key={guide.slug} page={guide} setPage={setPage} /> : <DocsIndex setPage={setPage} />;
});

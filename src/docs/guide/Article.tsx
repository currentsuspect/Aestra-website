import React, { useLayoutEffect, useRef } from "react";
import type { PageProps } from "../../types";
import { CONTENT } from "./content";
import { GUIDE, GUIDE_VERSION, WRITTEN, groupOf, guidePath, type GuidePage } from "./pages";
import { Blocks, DocLink, Rich } from "./parts";
import { GuideSearch } from "./search";

/* One page of the guide. The words are in content/, the order and titles in pages.json. */

type SetPage = PageProps["setPage"];

const PageList = ({ slug, setPage }: { slug: string; setPage: SetPage }) => (
  <nav className="g-nav pt-3 space-y-6" aria-label="Guide pages">
    <DocLink to="/docs" setPage={setPage}>All of the docs</DocLink>
    {GUIDE.map((g) => (
      <div key={g.title}>
        <p className="readout m-0 mb-2">{g.title}</p>
        <ul className="m-0 p-0 list-none">
          {g.pages.map((p) => (
            <li key={p.slug}>
              {p.written ? (
                <DocLink to={guidePath(p.slug)} setPage={setPage} aria-current={p.slug === slug ? "page" : undefined}>{p.title}</DocLink>
              ) : (
                <span className="g-soon">{p.title}<span className="readout !text-dim">Soon</span></span>
              )}
            </li>
          ))}
        </ul>
      </div>
    ))}
  </nav>
);

const Turn = ({ page, label, right, setPage }: { page?: GuidePage; label: string; right?: boolean; setPage: SetPage }) =>
  page ? (
    <DocLink to={guidePath(page.slug)} setPage={setPage} className={`g-turn${right ? " sm:text-right sm:col-start-2" : ""}`}>
      <span className="readout block mb-1.5">{label}</span>
      <b className="text-[17px] font-semibold text-fg">{page.title}</b>
    </DocLink>
  ) : null;

export const Article = ({ page, setPage }: { page: GuidePage; setPage: SetPage }) => {
  const c = CONTENT[page.slug];
  // The list beside the page scrolls on its own: start it where the open page is in view.
  const side = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const box = side.current;
    const here = box?.querySelector<HTMLElement>('[aria-current="page"]');
    if (box && here) box.scrollTop = Math.max(0, here.offsetTop - box.clientHeight / 2);
  }, []);
  const at = WRITTEN.findIndex((p) => p.slug === page.slug);
  const marks = [...c.sections.map((s) => ({ id: s.id, title: s.title })), ...(c.fixes ? [{ id: "fixes", title: "If it doesn't work" }] : [])];
  return (
    <div className="guide pt-28 sm:pt-32 pb-24 min-h-screen px-5 sm:px-6">
      <div className="max-w-[1320px] mx-auto lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] xl:grid-cols-[15rem_minmax(0,46rem)_12rem] lg:gap-x-14 xl:justify-between">
        {/* Page list: beside the page on a wide screen, folded above it on a small one. */}
        <aside className="hidden lg:block">
          <div className="g-side sticky top-24 pt-1">
            <GuideSearch setPage={setPage}>
              <div ref={side} className="g-scroll"><PageList slug={page.slug} setPage={setPage} /></div>
            </GuideSearch>
          </div>
        </aside>
        <details key={page.slug} className="lg:hidden mb-10 border-y border-border-2">
          <summary className="cursor-pointer py-3.5 text-[15px] font-semibold text-fg">All guide pages</summary>
          <div className="pt-1 pb-6"><GuideSearch setPage={setPage}><PageList slug={page.slug} setPage={setPage} /></GuideSearch></div>
        </details>

        <article className="min-w-0">
          <header>
            <p className="readout m-0 mb-4">{groupOf(page.slug)?.title}</p>
            <h1 className="display m-0 text-[clamp(2.7rem,1.7rem+3.8vw,5.2rem)]">{page.title}</h1>
            <p className="readout m-0 mt-9 mb-2">What you end up with</p>
            <p className="m-0 text-[19px] leading-relaxed text-fg"><Rich text={c.end} setPage={setPage} /></p>
            {c.need && (
              <>
                <p className="readout m-0 mt-7 mb-2">Before you start</p>
                <p className="m-0 text-[16px] leading-[1.7] text-fg-muted"><Rich text={c.need} setPage={setPage} /></p>
              </>
            )}
          </header>

          {c.sections.map((s) => (
            <section key={s.id} id={s.id} className="pt-14 scroll-mt-14 outline-none" aria-labelledby={`${s.id}-title`} tabIndex={-1}>
              <h2 id={`${s.id}-title`} className="display-2 m-0 mb-6 text-[clamp(1.75rem,1.4rem+1.2vw,2.4rem)]">{s.title}</h2>
              <Blocks blocks={s.blocks} setPage={setPage} />
            </section>
          ))}

          {c.fixes && (
            <section id="fixes" className="pt-14 scroll-mt-14 outline-none" aria-labelledby="fixes-title" tabIndex={-1}>
              <h2 id="fixes-title" className="display-2 m-0 mb-6 text-[clamp(1.75rem,1.4rem+1.2vw,2.4rem)]">If it doesn't work</h2>
              <dl className="m-0 border-t border-border-2">
                {c.fixes.map(([q, a]) => (
                  <div key={q} className="border-b border-border py-4">
                    <dt className="text-[16px] font-semibold text-fg"><Rich text={q} setPage={setPage} /></dt>
                    <dd className="m-0 mt-1.5 text-[15.5px] leading-[1.7] text-fg-muted"><Rich text={a} setPage={setPage} /></dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <p className="mt-14 mb-0 text-[14px] leading-relaxed text-muted">
            Written for Aestra {GUIDE_VERSION}. If something here doesn't match what you see, <DocLink to="/recovery" setPage={setPage} className="g-link">tell me</DocLink>.
          </p>
          <nav className="mt-8 grid sm:grid-cols-2 gap-6" aria-label="Previous and next page">
            <Turn page={WRITTEN[at - 1]} label="Previous" setPage={setPage} />
            <Turn page={WRITTEN[at + 1]} label="Next" right setPage={setPage} />
          </nav>
        </article>

        <aside className="hidden xl:block">
          <nav className="g-nav sticky top-24 pt-1" aria-label="On this page">
            <p className="readout m-0 mb-2">On this page</p>
            <ul className="m-0 p-0 list-none">
              {marks.map((m) => <li key={m.id}><a href={`#${m.id}`}>{m.title}</a></li>)}
            </ul>
          </nav>
        </aside>
      </div>
    </div>
  );
};

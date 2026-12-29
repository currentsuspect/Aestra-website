import React, { useState, useEffect, useRef, memo } from "react";
import { Check, ArrowRight } from "lucide-react";
import { FadeIn } from "../components/ui";
import { useToast } from "../components/Toast";
import { FORM_ERRORS } from "../waitlistCopy";
import { EMAIL_RE } from "../../shared/waitlist";
import { RELEASES, CHANGELOG_SELECT_KEY } from "../changelogData";
import { EntryPreview } from "../components/previews/PreviewStage";
import { previewKey, prefetchPreview } from "../components/previews";

import type { PageProps } from "../types";
import { useStructuredData } from "../seo";
import { BUILD_DOCS, prefersReducedMotion } from "../lib";
import { useTheme } from "../hooks/useTheme";

/* ─────────────────────────────────────────────────────────────────
   Home — the first encounter with Aestra, set as a manual.

   The page does not describe care; it demonstrates it. Every section
   is either the product itself (Fig. 1, the recreated timeline), something
   that shipped and can be found in the changelog, a principle quoted
   from philosophy.md in ~/Dev/Aestra, or a plain statement of status.
   Nothing here should need an asterisk. If a line can't be traced to
   a commit, a release note or that document, it doesn't belong.
   Sections are numbered because a manual's are: 01 is the figure.
   ───────────────────────────────────────────────────────────────── */



/* The newest shipped release, not the in-progress "Unreleased" line. */
const LATEST = RELEASES.find((r) => r.status !== "active") ?? RELEASES[0];

/* Internal link that still behaves like a link (middle-click, copy). */
const PageLink = ({
  to, setPage, className = "", children,
}: { to: string; setPage: (p: string) => void; className?: string; children: React.ReactNode }) => (
  <a
    href={to === "home" ? "/" : `/${to}`}
    onClick={(e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      setPage(to);
    }}
    className={`quiet-link ${className}`}
  >
    {children}
  </a>
);

/* The one accent action on the page: a real link to the download page, which has the
   installers and what to do with them. */
const DownloadButton = ({ setPage, children }: { setPage: (p: string) => void; children: React.ReactNode }) => (
  <a
    href="/download"
    onClick={(e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      setPage("download");
    }}
    className="btn btn-accent h-12 px-6 text-[15px]"
  >
    {children}
  </a>
);

const BuildLink = ({ children }: { children: React.ReactNode }) => (
  <a href={BUILD_DOCS} target="_blank" rel="noopener noreferrer" className="quiet-link">{children}</a>
);

const Wrap = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`max-w-[1320px] mx-auto ${className}`}>{children}</div>
);

/* A manual section: number and title on the left, body under a heavy rule. */
const Section = ({
  title, id, aside, children,
}: { n?: string; title: React.ReactNode; id?: string; aside?: React.ReactNode; children: React.ReactNode }) => (
  <section id={id} className="px-4 sm:px-6 pt-20 sm:pt-28 scroll-mt-20">
    <Wrap>
      <FadeIn>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between border-t border-[var(--color-border-2)] pt-6">
          <h2 className="display-2 text-[clamp(2.2rem,1.2rem+3.2vw,4rem)]">{title}</h2>
          {aside && <div className="lg:max-w-sm shrink-0">{aside}</div>}
        </div>
      </FadeIn>
      <FadeIn delay={0.05} className="sec-body mt-10 min-w-0">
        {children}
      </FadeIn>
    </Wrap>
  </section>
);

/* ── 1 · Hero + Fig. 1 ────────────────────────────────────────── */


/* One fact per cell. Each is checkable: the version from the changelog, the size from the
   published installers (0.9.0-beta.2: Windows 7.6 MB, Linux 7.2 MB). */
const FACTS: { cap: string; value: string; small?: string }[] = [
  { cap: "Status", value: "Beta", small: LATEST.version.replace(/-.*$/, "") },
  { cap: "Public beta since", value: "25 Dec 2026" },
  { cap: "Runs on", value: "Windows · Linux" },
  { cap: "Download", value: "Under 8 MB" },
  { cap: "Price", value: "Free", small: "the whole DAW" },
];

const Hero = ({ setPage, onHeroCtaVisibility }: PageProps) => {
  const { resolved } = useTheme();
  const mode = resolved.endsWith("-light") ? "light" : resolved.endsWith("-hc") ? "hc" : "dark";
  const family = resolved.replace(/-(dark|light|hc)$/, "");
  const variant = `${["ember", "obsidian-moss", "solace", "monolith"].includes(family) ? family : "solace"}-${mode}`;
  const ctaRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ctaRef.current;
    if (!el || !onHeroCtaVisibility) return;
    const r = el.getBoundingClientRect();
    onHeroCtaVisibility(r.bottom > 64 && r.top < window.innerHeight);
    const io = new IntersectionObserver(([e]) => onHeroCtaVisibility(e.isIntersecting), { rootMargin: "-64px 0px 0px 0px", threshold: 0 });
    io.observe(el);
    return () => { io.disconnect(); onHeroCtaVisibility(false); };
  }, [onHeroCtaVisibility]);
  return (
    <section className="px-4 sm:px-6 pt-24 sm:pt-28 lg:pt-32">
      <Wrap>
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center pb-10 sm:pb-12">
          <FadeIn className="lg:col-span-5">
            <p className="readout max-w-[30rem] leading-relaxed">
              A lightweight DAW that respects your time, hardware, and the way you want to create.
            </p>
            <h1 className="display mt-6 text-[clamp(2.9rem,1.1rem+4.6vw,6.25rem)] !leading-[0.98]">
              <span className="block">Make music,</span>
              <span className="block sm:ml-[3.5rem]">not excuses.</span>
            </h1>
            <div className="mt-9" ref={ctaRef}>
              <DownloadButton setPage={setPage}>Download Aestra <ArrowRight className="w-4 h-4" aria-hidden="true" /></DownloadButton>
            </div>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              <PageLink to="changelog" setPage={setPage} className="text-[14px]">
                What changed in {LATEST.version}
              </PageLink>
              <span className="text-[14px]"><BuildLink>Or build it from source</BuildLink></span>
            </div>
            <p className="mt-10 text-[16px] leading-relaxed text-muted max-w-[34rem]">
              Aestra is a DAW built for the laptop you already have. I run it on 4GB of RAM, it's free,
              and it skips the feature bloat so your time goes to making music. Where it doesn't do
              something yet, you can always bend it to fit how you work.
            </p>
          </FadeIn>
          <FadeIn delay={0.1} className="lg:col-span-7 lg:order-first min-w-0">
            <figure className="app-shot">
              <picture className="app-shot-window block">
                <source srcSet={`/sessions/timeline-beta1-${variant}.webp`} type="image/webp" />
                <img
                  src={`/sessions/timeline-beta1-${variant}.png`}
                  alt="Aestra's Timeline holding a whole song, Red Sunflower: keys, bass, pad, strings, harp, music box, kick, knock and hat across 71 bars, with the song's sounds in the browser on the left"
                  width={1366}
                  height={738}
                  className="block w-full h-auto"
                />
              </picture>
              <figcaption className="flex items-center justify-between gap-x-8">
                <span className="readout leading-none">Fig 1: The Timeline.</span>
              </figcaption>
            </figure>
          </FadeIn>
        </div>

        <FadeIn delay={0.15}>
          <dl className="cells m-0">
            {FACTS.map((f) => (
              <div key={f.cap} className="cell">
                <dt className="cap">{f.cap}</dt>
                <dd className="cell-v m-0">{f.value}{f.small && <small>{f.small}</small>}</dd>
              </div>
            ))}
          </dl>
        </FadeIn>
      </Wrap>
    </section>
  );
};

/* ── 2 · Small things — behaviours, each one a real changelog entry you can watch ──
   Every line here points at an entry in a release; the preview is that entry's own
   animated scene. A line whose entry can't be found is dropped rather than shown
   without its proof. */
const SMALL: { line: string; version: string; key: string }[] = [
  { line: "Trim a MIDI clip from the left and its notes still play where they are drawn.", version: "v0.8.0-alpha", key: "left-trimmed-midi-clips-now-play" },
  { line: "Cut an automation clip in two and it sounds exactly the same.", version: "v0.8.0-alpha", key: "automation-clips-a-stretch-of-a" },
  { line: "A volume curve with no points plays at the fader's level instead of going silent.", version: "v0.8.0-alpha", key: "a-volume-curve-with-no-points" },
  { line: "Press stop once and the playhead goes back to the start.", version: "v0.7.1-alpha", key: "pressing-stop-once-now-returns-the" },
  { line: "Recordings line up with the grid. They're not late by your audio interface's delay.", version: "v0.7.1-alpha", key: "recorded-takes-now-land-on-the" },
  { line: "Split, mute or delete while a loop is playing and you hear it straight away, not on the next pass.", version: "v0.7.1-alpha", key: "splitting-clips-or-mutingunmuting-lanes-while" },
  { line: "Sending a track through a mixer channel doesn't make it quieter than sending it straight to the master.", version: "v0.7.0-alpha", key: "routing-audio-through-a-mixer-channel" },
  { line: "Bounce a track on its own and its reverb and delay sends come with it, just like in the full mix.", version: "v0.7.0-alpha", key: "solo-bouncing-a-track-now-includes" },
  { line: "Routing changes can be undone. If you patch a feedback loop, Aestra refuses it instead of breaking your audio.", version: "v0.7.0-alpha", key: "routing-changes-are-now-undoable-ctrlz" },
  { line: "Move your audio files and the project tells you which ones are missing, then lets you point it at the new place.", version: "v0.7.1-alpha", key: "opening-a-project-with-moved-audio" },
];

const SMALL_ROWS = SMALL.flatMap((d) => {
  const release = RELEASES.find((r) => r.version === d.version);
  const entry = release?.entries.find((e) => previewKey(d.version, e.text) === `${d.version}:${d.key}`);
  return release && entry ? [{ ...d, entry, shortVersion: d.version.replace("-alpha", "") }] : [];
});

const Details = memo(({ setPage }: PageProps) => {
  const [open, setOpen] = useState(0);
  const [near, setNear] = useState(false);
  const list = useRef<HTMLOListElement>(null);

  // Fetch the preview scenes only once this section is close to the screen.
  useEffect(() => {
    const el = list.current;
    if (!el || typeof IntersectionObserver === "undefined") { setNear(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: "400px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Warm every scene chunk once the section is near: ~23 KB gz total across the four files, paid during
  // scroll instead of as a blank box after the click (the request itself is the slow part unaided).
  useEffect(() => {
    if (!near) return;
    for (const d of SMALL_ROWS) prefetchPreview(d.version, d.entry.text);
  }, [near]);

  // Opening a row folds the one above it, which slides the page up and can leave
  // the new preview off-screen. After a click (never on first paint) bring the row back.
  const clicked = useRef(false);
  useEffect(() => {
    if (!clicked.current || open < 0) return;
    const row = list.current?.children[open] as HTMLElement | undefined;
    if (!row) return;
    const r = row.getBoundingClientRect();
    if (r.top >= 72 && r.bottom <= window.innerHeight) return;
    row.scrollIntoView({ block: "start", behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, [open]);

  const toChangelog = (version: string, type: string) => {
    try { sessionStorage.setItem(CHANGELOG_SELECT_KEY, JSON.stringify({ version, lane: type === "new" || type === "fix" ? type : null })); } catch { /* opens on the latest */ }
    setPage("changelog");
  };

  return (
    <Section
      n="2"
      id="details"
      title="Tinies"
      aside={
        <p className="text-muted text-[15px] leading-relaxed">
          These are small fixes for when you’re deep in a project, in flow state.
          On their own, tiny, but together they make Aestra what it is today.
        </p>
      }
    >
      {/* Kept so old /#features anchors still land somewhere sensible. */}
      <span id="features" className="block -translate-y-24" aria-hidden="true" />
      <ol ref={list} className="m-0 p-0">
        {SMALL_ROWS.map((d, i) => {
          const isOpen = open === i;
          return (
            <li key={d.key} className="list-none border-b border-border scroll-mt-20">
              <button
                type="button"
                onPointerEnter={() => prefetchPreview(d.version, d.entry.text)}
                onFocus={() => prefetchPreview(d.version, d.entry.text)}
                onClick={() => { clicked.current = true; setOpen(isOpen ? -1 : i); }}
                aria-expanded={isOpen}
                aria-controls={`small-${i}`}
                className="w-full text-left grid grid-cols-[1fr_auto] gap-3 py-4 group"
              >
                <span className="text-fg text-[16px] sm:text-[18px] leading-snug group-hover:text-accent transition-colors">{d.line}</span>
                <span className="readout pt-[5px] whitespace-nowrap">{d.shortVersion} · {isOpen ? "Hide" : "Watch"}</span>
              </button>
              <div id={`small-${i}`} hidden={!isOpen} className="pb-7">
                <div className="tiny grid gap-x-10 gap-y-4 items-center lg:grid-cols-[minmax(0,680px)_minmax(0,1fr)]">
                  {isOpen && near && (<div className="pvs-frame"><EntryPreview version={d.version} text={d.entry.text} id={`small-scene-${i}`} /></div>)}
                  <div className="lg:col-start-2">
                    <p className="m-0 text-[15px] leading-relaxed text-muted max-w-2xl" style={{ textAlign: "left" }}>
                      <span className="readout block mb-2.5">Changelog · {d.shortVersion} · {d.entry.type}</span>
                      {d.entry.text.split(/(?<=\.)\s/)[0]}
                    </p>
                    <button type="button" className="quiet-link mt-3 text-[14px]" onClick={() => toChangelog(d.version, d.entry.type)}>
                      See it in the changelog
                    </button>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
      <div className="mt-5 text-[14px]">
        <PageLink to="changelog" setPage={setPage}>Every release</PageLink>
      </div>
    </Section>
  );
});

/* ── 3 · Specifications — the honest table. Mirrors the FAQ and the
   5 Aug truth pass (835a2af); update both together. ── */
type State = "ready" | "partial" | "absent";
const STATUS: { area: string; state: State; note: React.ReactNode }[] = [
  { area: "Linux", state: "ready", note: "This is the one I use every day, so it's the most stable." },
  { area: "Windows", state: "ready", note: "Constantly tested by our Discord members, and what they find gets fixed fast." },
  { area: "macOS", state: "absent", note: "Not supported yet. I'm aiming for the first quarter of 2027, but we'll see how it goes: the ecosystem is bigger than I thought. If a lot of people need it, I'll put more focus there. For now, I'm focused on making what's already here work as well as it can." },
  { area: "VST3 · CLAP", state: "partial", note: "Since v0.8.2, your plugins run in a separate safe process with their own windows, on Linux and Windows. On Windows this is still new, and some plugins can fail." },
  { area: "Built-in effects", state: "ready", note: "Eleven effects, including reverb, EQ, compressor and delay. Free." },
  { area: "Installers", state: "ready", note: "The public beta is a free download for Windows and Linux." },
  { area: "Collaboration", state: "absent", note: "Doesn't exist yet. No server, no accounts." },
];
const STATE_TAG: Record<State, { label: string; cls: string }> = {
  ready: { label: "Works", cls: "text-success" },
  partial: { label: "Partial", cls: "text-warn" },
  absent: { label: "Not yet", cls: "text-faint" },
};

const Status = memo(({ setPage }: PageProps) => (
  <Section
    n="3"
    title="What works today"
    aside={
      <div>
        <p className="text-[15px] text-fg leading-relaxed mb-5">
          The beta is the essential DAW: what any DAW should do, done with care. The connected
          Aestra, where every part understands the others, is what comes after.
        </p>
        <p className="readout mb-2">Latest · {LATEST.version} · {LATEST.date}</p>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
          <PageLink to="roadmap" setPage={setPage}>Roadmap</PageLink>
          <BuildLink>Build from source</BuildLink>
        </div>
      </div>
    }
  >
    <dl className="m-0">
      {STATUS.map((s) => (
        <div key={s.area} className="grid grid-cols-[1fr_auto] sm:grid-cols-[170px_1fr_auto] gap-x-4 gap-y-1 py-3.5 border-b border-border items-baseline">
          <dt className="text-muted text-[15px]">{s.area}</dt>
          <dd className="m-0 col-span-2 sm:col-span-1 row-start-2 sm:row-start-auto text-fg text-[15px] leading-relaxed">{s.note}</dd>
          <dd className="m-0 row-start-1 col-start-2 sm:col-start-auto sm:row-start-auto">
            <span className={`chip w-[84px] justify-center ${STATE_TAG[s.state].cls}`}>
              {STATE_TAG[s.state].label}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  </Section>
));

/* ── 4 · Philosophy — the owner's own words (Dec 2026 rewrite) ── */
const PRINCIPLES = [
  { title: "Your music is yours.", body: "I don't claim it, sell it, or train AI on it. Your projects stay on your computer unless you share them." },
  { title: "You're never stuck.", body: "Saving, recovery and version history are free, forever. If you want to leave, feel free to, and you can take your music with you." },
  { title: "It runs on what you've got.", body: "If it struggles on your laptop, let me know and send me feedback. I'd love to optimize it for your machine." },
];

const Principles = memo(() => (
  <Section n="4" title="Philosophy">
    <blockquote className="m-0">
      <p className="lead-quote text-fg text-[clamp(1.35rem,1rem+1.4vw,2.25rem)] leading-[1.22] text-balance max-w-[46rem]">
        There are plenty of free DAWs now, and that's a good thing.{" "}
        <span className="text-muted">I'm building this one to look after the people who use it, and the music they make.</span>
      </p>
      <p className="mt-6 text-muted text-[16px] leading-relaxed max-w-[40rem]">
        I also want to learn how these systems work and how people actually make music, and build
        something around that. To me, Aestra isn't just a DAW or a tool. It's a collection of systems
        I've come to understand deeply. Now there are people who want more of it, and I'll keep it
        going for as long as I possibly can.
      </p>
    </blockquote>
    <div className="mt-12 grid md:grid-cols-3 border-t border-border">
      {PRINCIPLES.map((p, i) => (
        <div key={p.title} className={`py-5 md:pr-6 ${i > 0 ? "md:pl-6 md:border-l border-border" : ""} ${i < 2 ? "border-b md:border-b-0 border-border" : ""}`}>
          <h3 className="text-fg text-[16px] font-semibold mb-2">{p.title}</h3>
          <p className="text-muted text-[14.5px] leading-relaxed m-0">{p.body}</p>
        </div>
      ))}
    </div>
  </Section>
));

/* ── 5 · Cost ─────────────────────────────────────────────────── */
const Cost = memo(({ setPage }: PageProps) => (
  <Section
    n="5"
    title="Cost"
    aside={
      <p className="text-muted text-[15px] leading-relaxed">
        The whole DAW is free, with no limits at all. What you download is what you get, and every
        future update is free too. The only things I charge for are services that cost money every
        month while you use them, at a fair price.
      </p>
    }
  >
    <div className="grid sm:grid-cols-3 border-t border-[var(--color-border-2)]">
      {[
        ["Core", "$0", "The whole DAW, and every future update."],
        ["Supporter", "$5/mo", "Online backups, AI features and hosted collaboration as they arrive, plus priority when voting on features. KES 300 by M-Pesa."],
        ["Founding", "500", "The first 500 people to back Aestra, by donating once or as Supporters, get a numbered badge, a place in the hall of fame if they want it, and first go at testing new features."],
      ].map(([tier, price, desc], i) => (
        <div key={tier} className={`py-5 sm:pr-5 grid gap-2 content-start border-b sm:border-b-0 border-border ${i > 0 ? "sm:pl-5 sm:border-l" : ""}`}>
          <span className="readout">{tier}</span>
          <strong className="display text-[3.4rem] leading-none">{price}</strong>
          <p className="m-0 text-muted text-[14px] leading-relaxed">{desc}</p>
        </div>
      ))}
    </div>
    <div className="mt-5 text-[14px]">
      <PageLink to="pricing" setPage={setPage}>How pricing works</PageLink>
    </div>
  </Section>
));

/* ── 6 · Questions ────────────────────────────────────────────── */
const FAQ = memo(({ setPage }: PageProps) => {
  const faqs: { q: string; a: React.ReactNode }[] = [
    {
      q: "Is Aestra really free?",
      a: (
        <>
          Yes. The whole DAW is free, with no limits at all, and every future update is free too.
          The only things I charge for are services that cost money every month while you use
          them. That's{" "}
          <PageLink to="pricing" setPage={setPage} className="text-fg">Supporter</PageLink>.
        </>
      ),
    },
    {
      q: "What's free, and what costs money?",
      a: (
        <div className="space-y-3">
          <p>
            Free: the DAW, its eleven built-in effects (reverb, EQ, compressor, delay and more),
            every plugin Aestra makes, and anything that runs on your own computer.
          </p>
          <p>
            Paid: Supporter, $5/month or KES 300 by M-Pesa, for online backups, AI features on the
            servers and hosted collaboration. It comes with a set amount of AI use and storage, and
            you can buy more on the side if you need it.
          </p>
        </div>
      ),
    },
    {
      q: "Can I work on a project with other people?",
      a: "Not yet. There's no server and no accounts. When it comes, hosting a session will be part of Supporter, because hosting costs money. People you invite join for free: as long as they're on your hosted session, they can use the collab features too. Projects on your own computer are always yours.",
    },
    {
      q: "What platforms does Aestra support?",
      a: "Windows and Linux. The public beta is a free download for both. You can also build Aestra from the source. I use Linux every day, so that one is the most stable. Windows is constantly tested by our Discord members, and what they find gets fixed fast. macOS isn't supported yet. I'm aiming for early 2027, but it depends on how many people need it.",
    },
    {
      q: "Can I use my own VST3 and CLAP plugins?",
      a: "Yes, since v0.8.2. VST3 and CLAP plugins load in a separate safe process on Linux and Windows, with their own windows, parameters and automation. It's still beta: on Windows this is still new, and some plugins can fail. The built-in effects remain the safe choice.",
    },
    {
      q: "Can I use Aestra commercially?",
      a: "Yes. Beats, mixes, stems and full projects are yours to release, sell or make for clients, with no royalties, fees or credit required. The license only limits using the Aestra software itself commercially, for example repackaging it or building a competing DAW.",
    },
    {
      q: "Why not open source Aestra?",
      a: (
        <div className="space-y-3">
          <p>
            I believe in the work I've put into Aestra. If I made it fully open source, anyone could
            take everything I've built and do whatever they want with it, including offering cheaper
            hosting and cheaper AI to put me out of business, using my own tool against me. Keeping
            it source available is a way of protecting myself.
          </p>
          <p>
            It costs you almost nothing. The code is public, so anyone can read it, and if you want
            to contribute, you can. I'll also be adding mods, so you can make the DAW into whatever
            you want it to be.
          </p>
          <p>
            And if Aestra ever stops being supported, the repo is public. You can keep your own copy
            and modify it. The license permits that.
          </p>
        </div>
      ),
    },
    {
      q: "Is Aestra out yet?",
      a: "Yes. The public beta launched on 25 December 2026, and it's a free download for Windows and Linux. You can make a track in it today, but expect rough edges.",
    },
  ];
  // FAQ markup is read back from the rendered answers, so it always says
  // exactly what a visitor can read here, links and all flattened to text.
  const list = useRef<HTMLDivElement>(null);
  const [faqData, setFaqData] = useState<object | null>(null);
  useEffect(() => {
    const rows = [...(list.current?.querySelectorAll("details") ?? [])];
    const text = (el: Element | null) => el?.textContent?.replace(/\s+/g, " ").trim() ?? "";
    setFaqData({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": "https://www.aestra.studio/#faq",
      mainEntity: rows.map((row) => ({
        "@type": "Question",
        name: text(row.querySelector("summary")),
        acceptedAnswer: { "@type": "Answer", text: text(row.querySelector("summary + div")) },
      })),
    });
  }, []);
  useStructuredData("faq-structured-data", faqData);
  return (
    <Section n="6" title="Questions">
      <div ref={list}>
        {faqs.map((item) => (
          <details key={item.q} className="group faq-row border-b border-border">
            <summary className="flex items-start justify-between gap-6 cursor-pointer list-none py-4">
              <span className="text-fg text-[15px] sm:text-base font-medium">{item.q}</span>
              <span aria-hidden="true" className="faq-toggle mt-1.5" />
            </summary>
            <div className="pb-6 -mt-1 max-w-2xl text-muted text-[15px] leading-relaxed">{item.a}</div>
          </details>
        ))}
      </div>
    </Section>
  );
});

/* ── 7 · Founder waitlist ─────────────────────────────────────── */
const FounderCountdown = () => {
  const toast = useToast();
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email)) {
      setError(FORM_ERRORS.email.inline);
      toast.error(FORM_ERRORS.email.toastTitle, FORM_ERRORS.email.toastBody);
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website, source: "founder-waitlist" }),
      });
      if (res.ok) {
        setSubmitted(true);
        toast.success("You're on the Founding Supporter list.", "I'll email you when Supporter opens.");
      } else {
        setError(FORM_ERRORS.server.inline);
        toast.error(FORM_ERRORS.server.toastTitle, FORM_ERRORS.server.toastBody);
      }
    } catch {
      setError(FORM_ERRORS.network.inline);
      toast.error(FORM_ERRORS.network.toastTitle, FORM_ERRORS.network.toastBody);
    } finally {
      setSubmitting(false);
    }
  };

  const formId = "founder-waitlist-email";
  const errorId = "founder-waitlist-error";
  const successId = "founder-waitlist-success";

  return (
    <Section n="7" id="founder-section" title="Founding Supporters.">
      <div>
        <p className="m-0 text-muted text-base sm:text-[17px] leading-relaxed max-w-xl">
          The first 500 people to back Aestra, by donating once or as Supporters, get a numbered
          Founding Supporter badge. Supporters also get their first year at the annual price. This list only emails you when Supporter opens. It doesn't
          hold a number for you.
        </p>
        {!submitted ? (
          <form onSubmit={handleSubmit} className="mt-8 flex flex-col sm:flex-row gap-2.5 max-w-md" aria-label="Founding Supporter waitlist signup" noValidate>
            <label className="sr-only" aria-hidden="true">
              Website
              <input type="text" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" />
            </label>
            <label htmlFor={formId} className="sr-only">Email address</label>
            <input
              id={formId}
              type="email"
              name="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); if (error) setError(""); }}
              placeholder="you@studio.email"
              required
              autoComplete="email"
              inputMode="email"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? errorId : undefined}
              className="well w-full sm:flex-1 h-11 shrink-0 px-4 text-sm"
            />
            <button
              type="submit"
              disabled={submitting}
              aria-busy={submitting}
              className="btn btn-soft h-11 px-5 text-sm"
            >
              {submitting ? "Joining..." : "Notify me"}
            </button>
            {error && <p id={errorId} role="alert" className="text-error text-sm mt-2 sm:basis-full">{error}</p>}
          </form>
        ) : (
          <div id={successId} role="status" aria-live="polite" className="mt-8 flex items-center gap-2 text-fg">
            <Check className="w-4 h-4 text-success" aria-hidden="true" />
            <span className="font-medium">You're on the list.</span>
          </div>
        )}
      </div>
    </Section>
  );
};

/* ── Close ────────────────────────────────────────────────────────── */
const ClosingCTA = memo(({ setPage }: PageProps) => (
  <section className="px-4 sm:px-6 pt-28 sm:pt-36 pb-16">
    <Wrap className="pt-10">
      <FadeIn className="grid lg:grid-cols-12 gap-10 lg:gap-8 lg:items-center">
        <h2 className="display lg:col-span-7 text-[clamp(3rem,1.5rem+5vw,7rem)] max-w-[12ch]">Come break it before everyone else does.</h2>
        <div className="lg:col-span-4 lg:col-start-9">
          <p className="text-muted text-base sm:text-lg leading-relaxed">
            The beta is a free download for Windows and Linux. Tell me what's wrong with it.
            I read all of it.
          </p>
          <div className="mt-8 flex flex-col items-start gap-4">
            <DownloadButton setPage={setPage}>Download Aestra</DownloadButton>
            <PageLink to="recovery" setPage={setPage} className="text-[15px]">
              Found a bug already? Report it properly
            </PageLink>
          </div>
        </div>
      </FadeIn>
    </Wrap>
  </section>
));

export { Hero, Details, Principles, Status, Cost, FAQ, FounderCountdown, ClosingCTA };

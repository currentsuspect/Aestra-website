import React, { useState, useEffect, useRef, memo, lazy, Suspense } from "react";
import { Check, ArrowRight } from "lucide-react";
import { Button, FadeIn } from "../components/ui";
import { useToast } from "../components/Toast";
import { FORM_ERRORS } from "../waitlistCopy";
import { EMAIL_RE } from "../../shared/waitlist";
import { RELEASES } from "../changelogData";
import { CHANGELOG_SELECT_KEY } from "../components/ChangelogArrangement";
import { EntryPreview } from "../components/previews/PreviewStage";
import { previewKey } from "../components/previews";
import type { MockPart } from "../components/mock/EmberMock";
import type { PageProps } from "../types";
import { useStructuredData } from "../seo";
import { prefersReducedMotion } from "../lib";
import { useTheme } from "../hooks/useTheme";
import { FAMILIES, MODE_NAMES } from "../theme/themes";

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

const EmberMock = lazy(() => import("../components/mock/EmberMock").then((m) => ({ default: m.EmberMock })));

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

const Wrap = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`max-w-[1320px] mx-auto ${className}`}>{children}</div>
);

/* A manual section: number and title on the left, body under a heavy rule. */
const Section = ({
  n, title, id, aside, children,
}: { n: string; title: React.ReactNode; id?: string; aside?: React.ReactNode; children: React.ReactNode }) => (
  <section id={id} className="px-4 sm:px-6 pt-20 sm:pt-28 scroll-mt-20">
    <Wrap className="grid lg:grid-cols-12 gap-8 lg:gap-6">
      <FadeIn className="lg:col-span-4">
        <p className="readout mb-4">{n.padStart(2, "0")}</p>
        <h2 className="display-2 text-[clamp(2.2rem,1.2rem+3.2vw,4rem)]">{title}</h2>
        {aside}
      </FadeIn>
      <FadeIn delay={0.05} className="lg:col-span-8 min-w-0 panel px-4 sm:px-6 py-1 sec-body">
        {children}
      </FadeIn>
    </Wrap>
  </section>
);

/* ── 1 · Hero + Fig. 1 ────────────────────────────────────────── */
const PARTS: { part: MockPart; title: string; body: string }[] = [
  { part: "views", title: "Views", body: "Arsenal is a rack of sounds you play, Timeline is the song, Audition is where you listen to your mix next to a reference. One window." },
  { part: "transport", title: "Transport", body: "Play, stop, record. Play lights up while it plays, record goes red when armed." },
  { part: "position", title: "Position", body: "Bars and beats first, clock time next to it. Press stop once and you're back at the start." },
  { part: "record", title: "Record", body: "Count-in, wait-for-input, loop record and the metronome. Each has a lamp so you can see it's on." },
  { part: "output", title: "Output", body: "A live scope and level meter. The DSP load sits beside them: amber when your computer is busy, red before the audio would drop out." },
  { part: "library", title: "Library", body: "Sounds, Patterns and Plugins in one browser. Drag a sound onto the timeline. Long pack names are trimmed so you can read the file." },
  { part: "tracks", title: "Tracks", body: "M, S and R on every track: mute, solo and record-arm. Tracks you haven't touched fold into one row." },
  { part: "clip", title: "Clip", body: "A coloured header with the name, a deep body, and the waveform of what you recorded. Clips take their track's colour." },
];

/* One fact per cell. Each is checkable: the version from the changelog, the beta date
   from FD-56, the size from Aestra's tools/update/size_budget.txt (measured at
   0.8.3-preview.24: Windows 6.3 MB, Linux 5.5 MB, packed). */
const FACTS: { cap: string; value: string; small?: string }[] = [
  { cap: "Status", value: "Alpha", small: LATEST.version.replace("-alpha", "") },
  { cap: "Public beta", value: "25 Dec 2026" },
  { cap: "Runs on", value: "Windows · Linux" },
  { cap: "Download", value: "About 6 MB" },
  { cap: "Price", value: "Free", small: "the whole DAW" },
];

const Hero = ({ setPage, onEarlyAccess }: PageProps) => {
  const { resolved } = useTheme();
  const [family, mode] = [resolved.replace(/-(dark|light|hc)$/, ""), resolved.match(/-(dark|light|hc)$/)?.[1] ?? "dark"];
  const themeName = `${FAMILIES.find((f) => f.id === family)?.name ?? ""} ${MODE_NAMES[mode as keyof typeof MODE_NAMES]}`;
  const [part, setPart] = useState<MockPart | null>(null);
  const [tip, setTip] = useState<{ part: MockPart; x: number; y: number; w: number } | null>(null);
  const figure = useRef<HTMLDivElement>(null);
  // Badges on the mock report hover/focus/tap; the tooltip is drawn here, in page
  // coordinates, so the mock's own overflow clipping can't cut it off.
  const onPartHover = (p: MockPart | null, el: HTMLElement | null) => {
    setPart(p);
    const box = figure.current;
    if (!p || !el || !box) { setTip(null); return; }
    const a = el.getBoundingClientRect();
    const b = box.getBoundingClientRect();
    setTip({ part: p, x: a.left - b.left + a.width / 2, y: a.bottom - b.top + 8, w: b.width });
  };
  const tipPart = tip ? PARTS.find((p) => p.part === tip.part) : null;
  return (
    <section className="px-4 sm:px-6 pt-24 sm:pt-28 lg:pt-32">
      <Wrap>
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-6 items-end pb-10 sm:pb-12">
          <FadeIn className="lg:col-span-8">
            <h1 className="display hero-title">Make music, not excuses.</h1>
            <p className="mt-5 text-[clamp(1.125rem,1rem+0.6vw,1.5rem)] leading-snug max-w-[38rem]">
              A lightweight DAW that respects your time, hardware, and the way you want to create.
            </p>
          </FadeIn>
          <FadeIn delay={0.1} className="lg:col-span-4 xl:col-span-3 xl:col-start-10 grid gap-5">
            <p className="text-[16px] leading-relaxed text-muted max-w-[34rem]">
              Aestra is a digital audio workstation that aims to make sure the people who use it
              feel heard and respected. It tries as hard as it can to avoid feature bloat and focuses
              on workflow and user experience instead. Where it's missing a feature, it makes up for
              it with customizability, and the plan is to let you add or remove almost anything inside
              the DAW. It's free. It's in alpha right now, and I hope you enjoy what I cooked up.
            </p>
            <Button size="lg" onClick={() => onEarlyAccess?.()} className="justify-between">
              Request early access <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <PageLink to="changelog" setPage={setPage} className="text-[14px]">
                What changed in {LATEST.version}
              </PageLink>
              <PageLink to="download" setPage={setPage} className="text-[14px]">
                Or build it from source
              </PageLink>
            </div>
          </FadeIn>
        </div>

        {/* The transport bar's grammar: a caption over a value, one fact per cell. */}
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

        <figure className="m-0">
          <div ref={figure} className="relative" onMouseLeave={() => onPartHover(null, null)} onClick={() => onPartHover(null, null)}>
            <Suspense fallback={<div className="aspect-[1280/543] bg-[var(--daw-bed)]" aria-hidden="true" />}>
              <EmberMock activePart={part} onPartHover={onPartHover} />
            </Suspense>
            {tip && tipPart && (
              <div
                role="tooltip"
                className="tp-card absolute z-20 pointer-events-none w-[250px] max-w-[calc(100%-16px)] px-3.5 py-3 text-fg text-[13.5px] leading-snug"
                style={{ left: Math.min(Math.max(tip.x - 125, 8), tip.w - 258), top: tip.y }}
              >
                <span className="cap mb-1 text-accent">
                  {String(PARTS.indexOf(tipPart) + 1).padStart(2, "0")} · {tipPart.title}
                </span>
                {tipPart.body}
              </div>
            )}
          </div>
          <figcaption className="panel px-4 py-3.5 flex flex-col xl:flex-row xl:items-center justify-between gap-x-8 gap-y-3">
            <span className="text-[13.5px] text-muted leading-snug">
              <span className="text-fg">Fig. 1 — the Timeline, wearing {themeName}.</span>{" "}
              Hover the numbers; press play, mute, solo. The theme button up top re-skins all of it, with the four themes from Aestra's development build.
            </span>
          </figcaption>
        </figure>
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
      title="Small things"
      aside={
        <p className="mt-6 text-muted text-[15px] leading-relaxed max-w-sm">
          The little behaviours that decide whether a DAW gets in your way. Open one to watch it happen.
          Each is a real line in the changelog.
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
                onClick={() => { clicked.current = true; setOpen(isOpen ? -1 : i); }}
                aria-expanded={isOpen}
                aria-controls={`small-${i}`}
                className="w-full text-left grid grid-cols-[40px_1fr_auto] gap-3 py-4 group"
              >
                <span className="font-mono text-[11px] font-semibold text-accent pt-[5px]">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-fg text-[16px] sm:text-[18px] leading-snug group-hover:text-accent transition-colors">{d.line}</span>
                <span className="readout pt-[5px] whitespace-nowrap">{d.shortVersion} · {isOpen ? "Hide" : "Watch"}</span>
              </button>
              <div id={`small-${i}`} hidden={!isOpen} className="pb-6 sm:pl-[52px]">
                {isOpen && near && <EntryPreview version={d.version} text={d.entry.text} id={`small-scene-${i}`} />}
                <p className="m-0 mt-3 text-[13.5px] leading-relaxed text-muted max-w-2xl">
                  <span className="readout mr-2">Changelog · {d.shortVersion} · {d.entry.type}</span>
                  {d.entry.text.split(/(?<=\.)\s/)[0]}
                </p>
                <button type="button" className="quiet-link mt-3 text-[14px]" onClick={() => toChangelog(d.version, d.entry.type)}>
                  See it in the changelog
                </button>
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
  { area: "Linux", state: "ready", note: "Built and tested here. Use this one." },
  { area: "Windows", state: "partial", note: "The app builds and runs. Alpha builds are newer here and have been on fewer machines." },
  { area: "macOS", state: "absent", note: "Not supported yet. I'm aiming for the first quarter of 2027, but we'll see how it goes: the ecosystem is bigger than I thought. If a lot of people need it, I'll put more focus there. For now, I'm focused on making what's already here work as well as it can." },
  { area: "VST3 · CLAP", state: "partial", note: "Since v0.8.2, your plugins run in a separate safe process with their own windows, on Linux and Windows. On Windows, plugin windows have been tested on one real machine so far, a friend's, and they worked." },
  { area: "Built-in effects", state: "ready", note: "Eleven effects, including reverb, EQ, compressor and delay. Free." },
  { area: "Installers", state: "partial", note: "No public download yet. Alpha builds for Windows and Linux go out by email on request." },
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
      <div className="mt-6 max-w-sm">
        <p className="text-[15px] text-fg leading-relaxed mb-5">
          The beta on 25 December is the essential DAW: what any DAW should do, done with care. The connected
          Aestra, where every part understands the others, is what comes after.
        </p>
        <p className="readout mb-2">Latest · {LATEST.version} · {LATEST.date}</p>
        <p className="text-[15px] text-muted leading-relaxed">{LATEST.summary}</p>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
          <PageLink to="roadmap" setPage={setPage}>Roadmap</PageLink>
          <PageLink to="download" setPage={setPage}>Build from source</PageLink>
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
            <span className={`chip ${STATE_TAG[s.state].cls}`}>
              {STATE_TAG[s.state].label}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  </Section>
));

/* ── 4 · Principles — the owner's own words (Dec 2026 rewrite) ── */
const PRINCIPLES = [
  { title: "Your music is yours.", body: "I don't claim it, sell it, or train AI on it. Your projects stay on your computer unless you share them." },
  { title: "You're never stuck.", body: "Saving, recovery and version history are free, forever. If you want to leave, feel free to, and you can take your music with you." },
  { title: "It runs on what you've got.", body: "If it struggles on your laptop, let me know and send me feedback. I'd love to optimize it for your machine." },
];

const Principles = memo(() => (
  <Section n="4" title="Principles">
    <blockquote className="m-0 pt-6">
      <p className="text-fg text-[clamp(1.35rem,1rem+1.4vw,2.25rem)] leading-[1.22] text-balance max-w-[46rem]">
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
      <p className="mt-6 text-muted text-[15px] leading-relaxed max-w-sm">
        The whole DAW is free, with no limits at all. What you download is what you get, and every
        future update is free too. The only things I charge for are services that cost money every
        month while you use them, at a fair price.
      </p>
    }
  >
    <div className="grid sm:grid-cols-3">
      {[
        ["Core", "$0", "The whole DAW, and every future update."],
        ["Supporter", "$5/mo", "Online backups, AI features and hosted collaboration as they arrive, plus priority when voting on features. KES 300 by M-Pesa."],
        ["Founding", "500", "The first 500 Supporters get a numbered badge, a place in the hall of fame if they want it, and first go at testing new features."],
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
      a: "Windows and Linux. Alpha builds for both go out by email in small batches: request one and I'll send it. You can also build Aestra from the source. Linux is where it's built and tested most; Windows builds are newer and have been on fewer machines. macOS isn't supported yet. I'm aiming for early 2027, but it depends on how many people need it.",
    },
    {
      q: "Can I use my own VST3 and CLAP plugins?",
      a: "Yes, since v0.8.2. VST3 and CLAP plugins load in a separate safe process on Linux and Windows, with their own windows, parameters and automation. It's still alpha: on Windows, plugin windows have been tested on one real machine so far, a friend's, and they worked. The built-in effects remain the safe choice.",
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
      q: "When will Aestra be ready?",
      a: "It's in alpha. You can make a track in it today, but expect rough edges. Request early access and I'll email you a build for Windows or Linux. The public beta is set for 25 December 2026, on Windows and Linux, once making a track from start to finish is solid.",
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
        toast.success("You're on the Founding Supporter list.", "We'll email you when Supporter opens.");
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
      <div className="pt-6">
        <p className="m-0 text-muted text-base sm:text-[17px] leading-relaxed max-w-xl">
          The first 500 Supporters get a numbered Founding Supporter badge and their first
          year at the annual price. This list only emails you when Supporter opens. It doesn't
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
const ClosingCTA = memo(({ setPage, onEarlyAccess }: PageProps) => (
  <section className="px-4 sm:px-6 pt-28 sm:pt-36 pb-16">
    <Wrap className="pt-10">
      <FadeIn>
        <h2 className="display text-[clamp(3rem,1.5rem+6vw,8rem)] max-w-[14ch]">Come break it before everyone else does.</h2>
        <p className="mt-8 text-muted text-base sm:text-lg max-w-lg leading-relaxed">
          Early access gets you an email when there are builds, and a direct line to tell me
          what's wrong with them. I read all of it.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-7">
          <Button size="lg" onClick={() => onEarlyAccess?.()}>Request early access</Button>
          <PageLink to="recovery" setPage={setPage} className="text-[15px]">
            Found a bug already? Report it properly
          </PageLink>
        </div>
      </FadeIn>
    </Wrap>
  </section>
));

export { Hero, Details, Principles, Status, Cost, FAQ, FounderCountdown, ClosingCTA };

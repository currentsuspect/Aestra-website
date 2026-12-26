import React, { useEffect, useState } from "react";
import { Navbar } from "../components/Navbar";
import { usePhase } from "../launch/clock";
import { Footer } from "../components/Footer";
import { FadeIn } from "../components/ui";
import { SessionProvider } from "../features/session";
import { Turntable } from "../features/Turntable";
import { NowPlaying } from "../features/NowPlaying";
import { Finale } from "../features/Finale";
import { useSession } from "../features/session";
import { LoopDemo } from "../features/demos/LoopDemo";
import { RoutingDemo } from "../features/demos/RoutingDemo";
import { AuditionDemo } from "../features/demos/AuditionDemo";
import { HistoryDemo } from "../features/demos/HistoryDemo";
import { EngineDemo } from "../features/demos/EngineDemo";
import { ReopenDemo } from "../features/demos/ReopenDemo";
import type { PageProps } from "../types";

/* ─────────────────────────────────────────────────────────────────
   Features, as the inside of a record. The hero is a turntable; scroll
   and you go into the grooves, where each feature is a track with a live
   demo you can touch. All the demos share one loop, so what you change in
   one is heard and seen in the rest.

   The copy for each track is plain description; the demo is the proof.
   Each demo says what it is: an illustration (a browser stand-in), or a
   preview of a design that isn't shipped yet.
   ───────────────────────────────────────────────────────────────── */

type Track = {
  id: string;
  side: "A" | "B" | "C";
  n: number;
  title: string;
  tag: string;
  desc: string;
  points: [string, string][];
  demo: React.ReactNode;
};

const SIDES = {
  A: { name: "Create", line: "Most songs I make don't start at bar one. They start as a loop... usually late, usually tired. This side is about getting that idea down and keeping it alive." },
  B: { name: "Understand", line: "What is the engine doing? Where is the sound actually going? And when a mix sounds wrong, it's usually hiding in here." },
  C: { name: "Finish", line: "Checking your work before it leaves the room. Hear it the way other people will, and keep the version that worked. Aestra also organizes your music as a collection, not a pile of folders: all your projects gathered in one view. Open any one at any time, and link them together however you like." },
} as const;

const TRACKS: Track[] = [
  {
    id: "a1", side: "A", n: 1, title: "Opens into your project", tag: "Startup",
    desc: "I hate waiting for a DAW to wake up. By the time it finishes scanning, the idea has gone cold. Aestra opens straight into your project: where you left it.",
    points: [
      ["No rescan every launch", "Your plugin list is ready before you open the app. No scanning spinner while the idea dies."],
      ["Project first", "No splash screen to sit through. Your song is just there."],
      ["Back where you were", "Same project, same view, same spot in the song."],
    ],
    demo: <ReopenDemo />,
  },
  {
    id: "a2", side: "A", n: 2, title: "Start with a loop", tag: "Workflow",
    desc: "Almost everything I finish starts as a loop, not bar one of a timeline. So Aestra starts there too: you sketch the loop first, then build the song around it.",
    points: [
      ["Loop first", "Get the idea down before you start arranging anything."],
      ["Reuse it anywhere", "Copy it to the second verse, change one copy, leave the first alone."],
      ["Your sounds, not a kit", "Swap any sample or drag your own in. The loop is yours."],
    ],
    demo: <LoopDemo />,
  },
  {
    id: "b1", side: "B", n: 1, title: "Written in C++, readable on GitHub", tag: "Engine",
    desc: "Aestra is one program, written in C++, audio engine included. No browser or Java layer underneath. The code is on GitHub: you can read exactly what runs on your computer.",
    points: [
      ["One native program", "App and engine built together. That's a big part of why it stays light."],
      ["Audio on its own thread", "Playing sound never waits for the screen to redraw."],
      ["Source-available", "You can read it and build it. It's not open source, and the license says what you can do."],
    ],
    demo: <EngineDemo />,
  },
  {
    id: "b2", side: "B", n: 2, title: "See where the sound goes", tag: "Mixing",
    desc: "Most mix problems I've had were routing problems I couldn't see. Aestra draws the signal path and lights it up while it plays: follow a sound from its track, through its buses, to the master.",
    points: [
      ["Watch it move", "Track to master, live, in a busy project."],
      ["Easy to tell apart", "Instruments, buses and outputs each get their own colour."],
      ["Change it on the map", "Re-route by dragging, instead of hunting through menus."],
    ],
    demo: <RoutingDemo />,
  },
  {
    id: "c1", side: "C", n: 1, title: "Check the mix before you share it", tag: "Monitoring",
    desc: "A mix can sound huge in my headphones and fall apart on a phone speaker. Audition lets me hear it the way other people will: while I can still fix it.",
    points: [
      ["Phone, earbuds, car", "Profiles for the places people actually listen."],
      ["Compare at the same level", "Flip between your mix and a reference track, without leaving the project."],
      ["Catch it early", "Hear the thin low end while the project is still open, not after you've sent it out."],
    ],
    demo: <AuditionDemo />,
  },
  {
    id: "c2", side: "C", n: 2, title: "Keep the version that worked", tag: "History",
    desc: "I save checkpoints with names future-me will understand, try the risky thing, and go back if it breaks. Save, experiment, keep the good one.",
    points: [
      ["Names, not final_final_v7", "Checkpoints you can actually recognise next week."],
      ["Try the weird idea", "Take the project somewhere new without losing the mix you already liked."],
      ["Compare, keep one", "Play two versions against each other and keep the better one."],
    ],
    demo: <HistoryDemo />,
  },
];

/* Which track is on screen, for the tracklist beside them. */
const useActiveTrack = () => {
  const [active, setActive] = useState(TRACKS[0].id);
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((entries) => {
      const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (hit) setActive((hit.target as HTMLElement).id);
    }, { rootMargin: "-35% 0px -45% 0px", threshold: [0, 0.1, 0.5, 1] });
    TRACKS.forEach((t) => { const el = document.getElementById(t.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);
  return active;
};

const Tracklist = ({ active }: { active: string }) => (
  <nav aria-label="Tracks" className="hidden lg:block">
    <div className="sticky top-24">
      <p className="dcap m-0 mb-4">Tracklist</p>
      <ol className="m-0 p-0 list-none">
        {TRACKS.map((t, i) => {
          const first = i === 0 || TRACKS[i - 1].side !== t.side;
          const on = t.id === active;
          return (
            <li key={t.id}>
              {first && <p className="dcap m-0 mt-5 mb-2" style={{ color: "var(--daw-accent)" }}>Side {t.side} · {SIDES[t.side].name}</p>}
              <a
                href={`#${t.id}`}
                onClick={(e) => { e.preventDefault(); document.getElementById(t.id)?.scrollIntoView({ behavior: "smooth", block: "start" }); }}
                className="flex items-baseline gap-3 py-1.5 text-[13px] no-underline"
                style={{ color: on ? "var(--daw-t1)" : "var(--daw-t3)", borderLeft: `2px solid ${on ? "var(--daw-accent)" : "var(--daw-border)"}`, paddingLeft: 10, transition: "color .2s" }}
                aria-current={on ? "true" : undefined}
              >
                <span className="font-mono text-[11px]" style={{ color: on ? "var(--daw-accent)" : "var(--daw-t4-text)" }}>{t.side}{t.n}</span>
                {t.title}
              </a>
            </li>
          );
        })}
      </ol>
    </div>
  </nav>
);

const TrackSection = ({ t, first }: { t: Track; first: boolean }) => (
  <section id={t.id} className="scroll-mt-20 pt-16 sm:pt-24 pb-6" aria-labelledby={`${t.id}-h`}>
    {first && (
      <div className="mb-14" style={{ borderTop: "2px solid var(--daw-t1)", paddingTop: 20 }}>
        <p className="dcap m-0" style={{ color: "var(--daw-accent)" }}>Side {t.side}</p>
        <h2 className="m-0 mt-2 text-[clamp(2.4rem,1.4rem+3.4vw,4.4rem)] leading-[0.95]" style={{ fontFamily: "Archivo, sans-serif", fontWeight: 800, fontStretch: "62%", textTransform: "uppercase", letterSpacing: "-0.01em" }}>{SIDES[t.side].name}</h2>
        <p className="m-0 mt-3 text-[15px]" style={{ color: "var(--daw-t2)" }}>{SIDES[t.side].line}</p>
      </div>
    )}
    <div className="flex items-baseline gap-4">
      <span className="font-mono text-[13px] font-semibold" style={{ color: "var(--daw-accent)" }}>{t.side}{t.n}</span>
      <span className="dcap">{t.tag}</span>
    </div>
    <h3 id={`${t.id}-h`} className="m-0 mt-2 text-[clamp(1.7rem,1.1rem+1.8vw,2.6rem)] leading-[1.02]" style={{ fontFamily: "Archivo, sans-serif", fontWeight: 800, fontStretch: "62%", textTransform: "uppercase", letterSpacing: "-0.005em" }}>{t.title}</h3>
    <p className="m-0 mt-4 max-w-[58ch] text-[17px] leading-relaxed" style={{ color: "var(--daw-t1)" }}>{t.desc}</p>
    <dl className="m-0 mt-5 grid sm:grid-cols-3 gap-4 max-w-[900px]">
      {t.points.map(([strong, rest]) => (
        <div key={strong} className="grid gap-1 content-start">
          <dt className="text-[13.5px] font-semibold" style={{ color: "var(--daw-t1)" }}>{strong}</dt>
          <dd className="m-0 text-[13.5px] leading-relaxed" style={{ color: "var(--daw-t3)" }}>{rest}</dd>
        </div>
      ))}
    </dl>
    <div className="mt-7">{t.demo}</div>
  </section>
);

/* The closing row under the pulled-back turntable: what to do next, and a way to play it again. */
const OutroControls = ({ setPage, onEarlyAccess }: Pick<PageProps, "setPage" | "onEarlyAccess">) => {
  const { toggle, playing } = useSession();
  const phase = usePhase();
  return (
    <>
      <button type="button" className="dbtn pri" style={{ minHeight: 44, padding: "0 20px", fontSize: 14 }} onClick={() => onEarlyAccess?.()}>{phase === "out" ? "Download Aestra" : phase === "countdown" ? "Get a note when it opens" : "Request early access"}</button>
      <a
        href="/download"
        onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; e.preventDefault(); setPage("download"); }}
        className="dbtn" style={{ minHeight: 44, padding: "0 20px", fontSize: 14, textDecoration: "none" }}
      >Build it from source</a>
      <button type="button" className="dbtn" style={{ minHeight: 44, padding: "0 16px", fontSize: 14 }} aria-pressed={playing} onClick={() => { void toggle(); }}>
        {playing ? "Lift the needle" : "Play it again"}
      </button>
      <p className="m-0 text-[13px] text-muted max-w-[28ch]">Free, in alpha, on Windows and Linux.</p>
    </>
  );
};

export const Features = ({ setPage, topOffset = 0, onEarlyAccess }: PageProps) => {
  const active = useActiveTrack();
  return (
    <>
      <Navbar activePage="features" setPage={setPage} topOffset={topOffset} onEarlyAccess={onEarlyAccess} />
      <SessionProvider>
        <Turntable>
          <p className="readout m-0 mb-2">Features · 3 sides, 6 tracks</p>
          <h1 className="display tt-h1">Step inside the record.</h1>
        </Turntable>

        <div className="inside">
          <div className="max-w-[1320px] mx-auto px-5 sm:px-6 pb-16 grid lg:grid-cols-[210px_minmax(0,1fr)] gap-x-12">
            <Tracklist active={active} />
            <div className="min-w-0">
              {TRACKS.map((t, i) => (
                <TrackSection key={t.id} t={t} first={i === 0 || TRACKS[i - 1].side !== t.side} />
              ))}
            </div>
          </div>
          <Finale />
          <NowPlaying />
        </div>

        <Turntable mode="out" controls={<OutroControls setPage={setPage} onEarlyAccess={onEarlyAccess} />}>
          <p className="readout m-0 mb-2">End of side C</p>
          <h2 className="display tt-h1">Lift the needle.</h2>
        </Turntable>
      </SessionProvider>

      <div className="pt-24 pb-20 sm:pb-28 px-5 sm:px-6">
        <FadeInTable />
      </div>
      <Footer setPage={setPage} />
    </>
  );
};

const FadeInTable = () => <FadeIn><ComparisonTable /></FadeIn>;

/* ── Comparison table ────────────────────────────────────────── */
type Cell = "yes" | "no" | "limited" | "na";

const cellDisplay: Record<Cell, { mark: string; color: string; label: string }> = {
  yes:     { mark: "✓",  color: "text-success", label: "Yes" },
  no:      { mark: "—",  color: "text-dim",         label: "No" },
  limited: { mark: "~",  color: "text-warn",   label: "Limited" },
  na:      { mark: "—",  color: "text-dim",         label: "—" },
};

/* Only rows that can be checked against the other products' own documentation.
   Checked Oct 2026: Ableton Live 12 hosts VST3 but not CLAP; Logic Pro hosts Audio Units only;
   FL Studio hosts VST3 and CLAP (CLAP since 24.1) on Windows and macOS; Ableton, Logic and
   FL all offer a time-limited or save-limited trial rather than a free product (Live and Logic:
   90 days; FL: unlimited time but a trial can't reopen saved projects). */
const COMPARISON_ROWS: { label: string; aestra: Cell; ableton: Cell; logic: Cell; fl: Cell; }[] = [
  { label: "Free, with no trial limits",     aestra: "yes",     ableton: "no",  logic: "no", fl: "limited" },
  { label: "Runs on Linux",                  aestra: "yes",     ableton: "no",  logic: "no", fl: "no"      },
  { label: "Loop-based workflow",            aestra: "yes",     ableton: "yes", logic: "limited", fl: "yes" },
  { label: "VST3 plugin hosting",            aestra: "limited", ableton: "yes", logic: "no", fl: "yes"     },
  { label: "CLAP plugin hosting",            aestra: "limited", ableton: "no",  logic: "no", fl: "yes"     },
  { label: "You can read the code",          aestra: "yes",     ableton: "no",  logic: "no", fl: "no"      },
];

const ComparisonTable = () => {
  const columns: { key: keyof typeof COMPARISON_ROWS[0]; label: string; sub: string; highlight: boolean }[] = [
    { key: "aestra",  label: "Aestra",    sub: "Alpha",  highlight: true  },
    { key: "ableton", label: "Live",      sub: "Win · Mac", highlight: false },
    { key: "logic",   label: "Logic Pro", sub: "macOS",  highlight: false },
    { key: "fl",      label: "FL Studio", sub: "Win · Mac", highlight: false },
  ];
  return (
    <section className="mt-24 sm:mt-32 px-5 sm:px-6">
      <div className="max-w-[1320px] mx-auto">
        <p className="readout mb-4">Side D · How Aestra compares</p>
        <h2 className="display-2 text-3xl sm:text-4xl md:text-5xl text-fg mb-4 max-w-3xl">
          Different bets. Same job.
        </h2>
        <p className="text-muted text-base sm:text-lg leading-relaxed max-w-2xl mb-10">
          Ableton, Logic and FL Studio have a twenty-year head start, and Aestra is an alpha made by one person.
          So it bets differently: free, loops first, light on your machine.
          Here's how that looks today.
        </p>

        <div className="border-t border-border-2 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border/80">
                  <th scope="col" className="px-4 sm:px-5 py-4 font-mono text-[10px] font-medium text-muted uppercase tracking-[0.14em] w-[42%] sm:w-[44%]">
                    Capability
                  </th>
                  {columns.map((c) => (
                    <th
                      key={String(c.key)}
                      scope="col"
                      className={`px-3 sm:px-4 py-4 text-left w-[14.5%] ${
                        c.highlight ? "bg-[var(--color-accent-soft)]" : ""
                      }`}
                    >
                      <div className={`text-[13px] sm:text-sm font-semibold ${c.highlight ? "text-fg" : "text-fg-muted"}`}>
                        {c.label}
                      </div>
                      <div className="text-[10px] text-dim font-mono uppercase tracking-wider mt-0.5">
                        {c.sub}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border/80">
                {COMPARISON_ROWS.map((row, i) => (
                  <tr key={row.label} className={i % 2 === 1 ? "bg-surface-2/30" : ""}>
                    <th scope="row" className="px-4 sm:px-5 py-3.5 text-[14px] font-medium text-fg text-left">
                      {row.label}
                    </th>
                    {columns.map((c) => {
                      const cell = row[c.key] as Cell;
                      const d = cellDisplay[cell];
                      return (
                        <td
                          key={String(c.key)}
                          className={`px-3 sm:px-4 py-3.5 text-center ${
                            c.highlight ? "bg-[var(--color-accent-soft)]" : ""
                          }`}
                        >
                          <span
                            className={`inline-block text-base font-semibold ${d.color}`}
                            aria-label={d.label}
                            title={d.label}
                          >
                            {d.mark}
                          </span>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="text-dim text-[12px] mt-4 leading-relaxed">
          Based on each product's own documentation, checked Oct 2026. "Limited" means partly there:
          Aestra's plugin hosting is still alpha. If a row looks wrong, tell me: I'd rather fix the table than win it.
        </p>
      </div>
    </section>
  );
};

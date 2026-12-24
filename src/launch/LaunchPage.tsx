// The home page from 20 December: the countdown to each visitor's own midnight on 25 December, the last week of work
// as an Aestra timeline, recent changes straight from merged PRs, one email at launch. At the visitor's midnight the
// page plays the reveal (the playhead crosses the marker, every clip lights, the star forms) and becomes the download
// page. Approved on the design canvas, 13 Dec 2026.
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Check } from "lucide-react";
import { dayIn, figureDay, launchAt, LAUNCH_DAY, type Phase, type SiteChange } from "../../shared/launch";
import { EMAIL_RE } from "../../shared/waitlist";
import { FORM_ERRORS } from "../waitlistCopy";
import { useToast } from "../components/Toast";
import { Mark } from "../components/Mark";
import { Figures } from "./Figures";
import { clockState, isPreview, syncWithServer, useLaunchClock, type Downloads } from "./clock";

const EAT = "Africa/Nairobi";
const DAY = 86400000;
const WEEK_END = Date.UTC(2026, 11, 24, 21, 0, 0); // 25 Dec 00:00 EAT: the marker
const WEEK_START = WEEK_END - 7 * DAY;
const LANE_COLORS = ["#b88efc", "#10b6f3", "#06c49d", "#f2c41a"];
// Where the launch has already happened, for one quiet line during the 26-hour wave.
const WAVE = [
  ["Pacific/Kiritimati", "Kiritimati"], ["Pacific/Auckland", "Auckland"], ["Australia/Sydney", "Sydney"],
  ["Asia/Tokyo", "Tokyo"], ["Asia/Shanghai", "Shanghai"], ["Asia/Kolkata", "Mumbai"], ["Asia/Dubai", "Dubai"],
  ["Africa/Nairobi", "Nairobi"], ["Europe/Berlin", "Berlin"], ["Europe/London", "London"], ["America/Sao_Paulo", "São Paulo"],
  ["America/New_York", "New York"], ["America/Chicago", "Chicago"], ["America/Los_Angeles", "Los Angeles"],
] as const;

const pad = (n: number) => String(n).padStart(2, "0");
const shortDate = (ms: number) => new Intl.DateTimeFormat("en-GB", { timeZone: EAT, day: "numeric", month: "short" }).format(ms);
const place = (tz: string) => tz.split("/").pop()!.replace(/_/g, " ");

function useChanges() {
  const [changes, setChanges] = useState<SiteChange[]>([]);
  useEffect(() => {
    let live = true;
    const load = () => fetch("/api/changes").then((r) => (r.ok ? r.json() : { changes: [] }))
      .then((b: { changes: SiteChange[] }) => { if (live) setChanges(b.changes ?? []); }).catch(() => {});
    load();
    const id = window.setInterval(load, 10 * 60 * 1000); // the page stays open for days; it keeps up by itself
    return () => { live = false; window.clearInterval(id); };
  }, []);
  return changes;
}

type Clip = { lane: number; day: number; text: string; count: number };

function weekClips(changes: SiteChange[]) {
  const lanes: string[] = [];
  const byKey = new Map<string, Clip>();
  for (const c of [...changes].reverse()) { // oldest first, so a lane's first change names its clip
    const t = Date.parse(c.at);
    if (t < WEEK_START || t >= WEEK_END) continue;
    let lane = lanes.indexOf(c.lane);
    if (lane < 0) { if (lanes.length < 4) { lanes.push(c.lane); lane = lanes.length - 1; } else lane = 0; }
    const day = Math.floor((t - WEEK_START) / DAY);
    const key = `${lane}:${day}`;
    const clip = byKey.get(key);
    if (clip) clip.count += 1; else byKey.set(key, { lane, day, text: c.text, count: 1 });
  }
  return { lanes: lanes.length ? lanes : ["Studio"], clips: [...byKey.values()] };
}

/* ── The notify form: one email at launch ─────────────────────── */
const Notify = () => {
  const toast = useToast();
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email)) { setError(FORM_ERRORS.email.inline); return; }
    setState("sending"); setError("");
    try {
      const res = await fetch("/api/waitlist", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, website, source: "launch-notify" }) });
      if (res.ok) { setState("done"); toast.success("Noted.", "One email on 25 December, with the download."); return; }
      setError(FORM_ERRORS.server.inline);
    } catch { setError(FORM_ERRORS.network.inline); }
    setState("idle");
  };
  return (
    <div id="launch-notify" className="panel p-6 sm:p-7 flex flex-col gap-3 self-start scroll-mt-24">
      <h2 className="text-fg text-lg font-semibold m-0">Get a note when it opens</h2>
      <p className="m-0 text-left text-muted text-[15px]">One email on 25 December with the download. Nothing else.</p>
      {state === "done" ? (
        <p role="status" className="m-0 mt-2 flex items-center gap-2 text-left text-fg font-medium"><Check className="w-4 h-4 text-success" aria-hidden="true" /> You'll get the note.</p>
      ) : (
        <form onSubmit={submit} noValidate className="mt-1 flex flex-col sm:flex-row gap-2.5" aria-label="Launch note signup">
          <label className="sr-only" aria-hidden="true">Website<input type="text" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" /></label>
          <label htmlFor="launch-email" className="sr-only">Email address</label>
          <input id="launch-email" type="email" value={email} onChange={(e) => { setEmail(e.target.value); if (error) setError(""); }}
            placeholder="you@studio.email" autoComplete="email" inputMode="email" aria-invalid={Boolean(error)}
            aria-describedby={error ? "launch-email-error" : undefined} className="well w-full sm:flex-1 h-11 px-4 text-sm" />
          <button type="submit" disabled={state === "sending"} aria-busy={state === "sending"} className="btn btn-accent h-11 px-5 text-sm">
            {state === "sending" ? "Sending..." : "Tell me"}
          </button>
        </form>
      )}
      {error && <p id="launch-email-error" role="alert" className="m-0 text-left text-error text-sm">{error}</p>}
      <p className="m-0 text-left text-dim text-xs">Already in early access? Your build keeps updating until then.</p>
    </div>
  );
};

/* ── The downloads, once it is 25 December where the visitor is ─ */
type OnDownloaded = (os: "windows" | "linux") => void;

/** A plain click on a download button starts the download, then the donate page follows (App.handleDownloaded). */
const afterClick = (os: "windows" | "linux", onDownloaded?: OnDownloaded) => (e: React.MouseEvent<HTMLAnchorElement>) => {
  if (!onDownloaded || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  onDownloaded(os);
};

const Out = ({ downloads, onDownloaded }: { downloads: Downloads | null; onDownloaded?: OnDownloaded }) => (
  <div className="flex flex-col items-center gap-4 text-center">
    <h1 className="display-2 m-0 text-[clamp(2.6rem,1.6rem+3vw,4rem)]">Aestra is out.</h1>
    <p className="m-0 text-muted text-base sm:text-lg">The public beta. Free, for Windows and Linux.</p>
    {downloads ? (
      <>
        <div className="mt-4 flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          {downloads.windows && <a href={downloads.windows} onClick={afterClick("windows", onDownloaded)} className="btn btn-accent h-12 px-6 text-base">Download for Windows</a>}
          {downloads.linux && <a href={downloads.linux} onClick={afterClick("linux", onDownloaded)} className="btn btn-soft h-12 px-6 text-base">Download for Linux</a>}
        </div>
        <p className="m-0 text-dim text-xs tabular-nums">
          {[downloads.version, downloads.sizeMb && `${downloads.sizeMb} MB`, "25 December 2026"].filter(Boolean).join(" · ")}
        </p>
      </>
    ) : (
      <p className="m-0 mt-4 text-muted text-[15px] max-w-md">
        {isPreview ? "Preview: the real download buttons appear here." : "The downloads are going up right now. This page shows them as soon as they are there."}
      </p>
    )}
  </div>
);

export const LaunchPage = ({ phase, onDownloaded }: { phase: Phase; onDownloaded?: OnDownloaded }) => {
  const clock = useLaunchClock(1000);
  const changes = useChanges();
  const { lanes, clips } = useMemo(() => weekClips(changes), [changes]);
  const mountedPhase = useRef(phase);
  // The moment: 0 counting, 1 the playhead crosses, 2 every clip lights, 3 the star forms, 4 the download page.
  const [step, setStep] = useState(phase === "out" ? 4 : 0);

  useEffect(() => {
    if (phase !== "out") return;
    // Downloads come from the server only once it agrees it is the 25th here; ask until it does.
    let tries = 0;
    void syncWithServer();
    const id = window.setInterval(() => {
      const d = clockState().downloads; // both platforms, since each is published on its own
      if ((d?.windows && d?.linux) || ++tries > 60) window.clearInterval(id); else void syncWithServer();
    }, 5000);
    if (mountedPhase.current === "out") return () => window.clearInterval(id);
    const timers = [window.setTimeout(() => setStep(1), 0), window.setTimeout(() => setStep(2), 900),
      window.setTimeout(() => setStep(3), 1500), window.setTimeout(() => setStep(4), 2300)];
    return () => { window.clearInterval(id); timers.forEach(window.clearTimeout); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const left = Math.max(0, launchAt(clock.tz) - clock.now);
  const units = [
    [Math.floor(left / DAY), "Days"], [Math.floor(left / 3600000) % 24, "Hours"],
    [Math.floor(left / 60000) % 60, "Minutes"], [Math.floor(left / 1000) % 60, "Seconds"],
  ] as const;
  const played = step >= 1 ? 100 : Math.min(100, Math.max(0, ((clock.now - WEEK_START) / (WEEK_END - WEEK_START)) * 100));
  const already = phase === "countdown"
    ? WAVE.filter(([tz]) => dayIn(clock.now, tz) >= LAUNCH_DAY).map(([tz, name]) => ({ name, at: launchAt(tz) }))
        .sort((a, b) => b.at - a.at)[0]
    : undefined;
  const day = step >= 4 ? 5 : figureDay(clock.now, clock.tz);

  return (
    <main className="relative overflow-hidden">
      <div aria-hidden="true" className={`absolute pointer-events-none left-1/2 -translate-x-1/2 ${step >= 4
        ? "top-6 w-[560px] sm:w-[720px] opacity-50" // launched: the assembled figure behind the star, the ring around the mark
        : "top-24 w-[560px] opacity-50 sm:opacity-100 sm:left-auto sm:translate-x-0 sm:-right-16 sm:top-16 sm:w-[720px]"}`}>
        <Figures day={day} className="w-full h-auto" />
      </div>

      {step < 4 ? (
        <div className={`launch-reveal relative max-w-[1240px] mx-auto px-4 sm:px-8 ${step >= 3 ? "opacity-0" : "opacity-100"}`}>
          <section className="pt-16 sm:pt-24 pb-8 sm:pb-10 flex flex-col gap-4">
            <p className="readout m-0 text-accent-2">Public beta</p>
            <h1 className="display-2 m-0 max-w-[820px] text-[clamp(2.1rem,1.2rem+3vw,3.5rem)]">Aestra opens on 25 December 2026.</h1>
            <p className="m-0 max-w-[640px] text-left text-muted text-base sm:text-lg leading-relaxed">
              Free, for Windows and Linux. Early access is closed while I get the beta ready. This is the last week of work, happening live.
            </p>
          </section>

          <section aria-label="Time until the beta" className="grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5 sm:gap-2 sm:items-end">
            {units.map(([v, label]) => (
              <div key={label} className="panel sm:min-w-[150px] px-4 sm:px-6 pt-4 sm:pt-5 pb-3 sm:pb-4 flex flex-col gap-2">
                <span className="text-fg font-bold tabular-nums leading-none tracking-tight text-[48px] sm:text-[88px]">{pad(v)}</span>
                <span className="readout m-0 text-dim">{label}</span>
              </div>
            ))}
          </section>
          <p className="m-0 mt-3 text-left text-dim text-xs tabular-nums">
            Midnight on 25 December, your time ({place(clock.tz)}).{already ? ` It's already 25 December in ${already.name}.` : ""}
          </p>

          <section aria-label="The last week, as a timeline" className="panel mt-10">
            <div className="h-10 flex items-center justify-between px-4 border-b border-[var(--color-border)]">
              <span className="readout m-0 text-muted">The last week</span>
              <span className="text-dim text-xs tabular-nums">Now {new Intl.DateTimeFormat("en-GB", { timeZone: EAT, day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }).format(clock.now)} EAT</span>
            </div>
            <div className="flex">
              <div className="hidden sm:block w-[168px] shrink-0 border-r border-[var(--color-border)]">
                <div className="h-8 border-b border-[var(--color-border)]" />
                {lanes.map((name, i) => (
                  <div key={name} className="h-[52px] flex items-center gap-2.5 px-3.5 border-b border-[var(--color-border)]">
                    <span className="w-1 h-[26px]" style={{ background: LANE_COLORS[i] }} />
                    <span className="text-fg text-sm">{name}</span>
                  </div>
                ))}
              </div>
              <div className="relative flex-1 min-w-0 overflow-hidden" style={{ background: "var(--color-daw-bed)" }}>
                <div className="h-8 grid grid-cols-7 border-b border-[var(--color-border)]">
                  {Array.from({ length: 7 }, (_, i) => {
                    const at = WEEK_START + i * DAY;
                    return <div key={i} className={`text-xs tabular-nums pt-2.5 px-2 border-l border-white/10 ${at + DAY / 2 < clock.now ? "text-muted" : "text-dim"}`}>
                      <span className="sm:hidden">{dayIn(at, EAT).slice(8).replace(/^0/, "")}</span><span className="hidden sm:inline">{shortDate(at)}</span>
                    </div>;
                  })}
                </div>
                <div className="relative min-h-[52px]" style={{ height: Math.max(1, lanes.length) * 52 }}>
                  {clips.map((c) => (
                    <div key={`${c.lane}:${c.day}`} title={c.text} className="launch-lit absolute h-11 px-2 py-1.5 overflow-hidden text-[12px] font-medium whitespace-nowrap text-[#14110f]"
                      style={{ left: `${(c.day / 7) * 100}%`, width: `calc(${100 / 7}% - 3px)`, top: 4 + c.lane * 52, background: LANE_COLORS[c.lane],
                               opacity: step >= 2 ? 1 : WEEK_START + (c.day + 1) * DAY <= clock.now ? 1 : 0.85 }}>
                      {c.count > 1 ? `${c.count} changes` : c.text}
                    </div>
                  ))}
                  {clips.length === 0 && (
                    <p className="absolute inset-0 m-0 flex items-center justify-center text-dim text-sm px-4 text-center max-sm:z-10">
                      <span className="max-sm:bg-[var(--color-surface-2)] max-sm:px-3 max-sm:py-1 max-sm:rounded-md max-sm:text-muted">The work lands here as it merges.</span>
                    </p>
                  )}
                </div>
                <div className="launch-sweep absolute top-8 sm:top-0 bottom-0 right-0 bg-black/40 pointer-events-none" style={{ left: `${played}%` }} />
                <div className="launch-sweep absolute top-8 sm:top-0 bottom-0 w-0.5 -ml-px bg-[var(--color-fg)]" style={{ left: `${played}%` }} />
                <div className="absolute right-0 top-8 bottom-0 w-[3px] bg-[var(--color-accent-fill)]" />
                <span className="hidden sm:inline absolute right-2 top-10 px-2 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] bg-[var(--color-accent-fill)] text-[var(--color-on-accent)]">Beta · 25 Dec</span>
              </div>
            </div>
          </section>
          <p className="m-0 mt-2.5 text-left text-dim text-xs">The playhead is now. Each clip is a day's finished work, straight from the code as it merges.</p>

          <section className="mt-16 mb-24 grid md:grid-cols-2 gap-8">
            <div className="flex flex-col">
              <h2 className="readout m-0 mb-3 text-muted">Recent changes</h2>
              {changes.length === 0 && <p className="m-0 text-left text-dim text-sm">Changes appear here as they land.</p>}
              {changes.slice(0, 6).map((c) => (
                <div key={c.pr} className="flex gap-4 py-3 border-b border-[var(--color-border)]">
                  <span className="w-[52px] shrink-0 pt-0.5 text-dim text-xs tabular-nums">{shortDate(Date.parse(c.at))}</span>
                  <span className="text-fg text-[15px]">{c.text}</span>
                </div>
              ))}
            </div>
            <Notify />
          </section>
        </div>
      ) : null}

      {/* The star forms over the fading countdown, then the download page settles under it. */}
      <div className={`flex flex-col items-center px-4 ${step >= 4 ? "relative pt-24 sm:pt-32 pb-32" : "absolute inset-x-0 top-40 pointer-events-none"}`}>
        <div className={`launch-star text-[var(--color-accent)] ${step >= 3 ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-[0.2] -rotate-90"}`}>
          <Mark className="w-24 h-24 sm:w-28 sm:h-28" />
        </div>
        {step >= 4 && <div className="mt-8"><Out downloads={clock.downloads} onDownloaded={onDownloaded} /></div>}
      </div>
    </main>
  );
};

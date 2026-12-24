// The launch clock in the browser. Starts from the device clock and time zone so the first paint is already right,
// then takes the server's time and the visitor's IP time zone from /api/launch (the authority; see shared/launch.ts).
// Preview links (not on www.aestra.studio): ?at=2026-12-24T23:58:00+03:00 sets the time, to see any day of the week.
import { useEffect, useState, useSyncExternalStore } from "react";
import { phaseAt, validZone, type Phase } from "../../shared/launch";
import { donateUrl } from "../../shared/donate";

export type Downloads = { windows: string | null; linux: string | null; version: string | null; sizeMb: string | null };

/** donate: the Paystack Payment Page link, or null until it is set (shared/donate.ts). */
type ClockState = { offset: number; tz: string; downloads: Downloads | null; serverPhase: Phase | null; donate: string | null };

const deviceZone = (() => {
  try { return validZone(Intl.DateTimeFormat().resolvedOptions().timeZone) ?? "UTC"; } catch { return "UTC"; }
})();

const previewOffset = (() => {
  if (typeof window === "undefined" || window.location.hostname === "www.aestra.studio") return 0;
  const at = new URLSearchParams(window.location.search).get("at");
  const t = at ? Date.parse(at) : NaN;
  return Number.isFinite(t) ? t - Date.now() : 0;
})();
export const isPreview = previewOffset !== 0;

let state: ClockState = { offset: previewOffset, tz: deviceZone, downloads: null, serverPhase: null, donate: null };
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
let asked = false;

/** Ask the server once (and again when the phase turns over, for the downloads). */
export async function syncWithServer() {
  try {
    const sent = Date.now();
    const res = await fetch(`/api/launch?tz=${encodeURIComponent(deviceZone)}`, { cache: "no-store" });
    if (!res.ok) return;
    const body = await res.json() as { now: number; tz: string; phase: Phase; downloads: Downloads | null; donate?: string | null };
    const rtt = Date.now() - sent;
    state = {
      offset: isPreview ? previewOffset : body.now + rtt / 2 - Date.now(),
      tz: validZone(body.tz) ?? deviceZone,
      downloads: body.downloads,
      serverPhase: body.phase,
      donate: donateUrl(body.donate), // checked again here: only a Paystack Payment Page link is ever shown
    };
    emit();
  } catch {
    /* offline or local dev without functions: the device clock stands in */
  }
}

export const now = () => Date.now() + state.offset;
export const clockState = () => state;

function subscribe(l: () => void) {
  listeners.add(l);
  if (!asked) { asked = true; void syncWithServer(); }
  return () => listeners.delete(l);
}

/** The phase; re-renders only when it changes (checked once a second, cheap). */
export function usePhase(): Phase {
  const s = useSyncExternalStore(subscribe, clockState, clockState);
  const [phase, setPhase] = useState<Phase>(() => phaseAt(now(), s.tz));
  useEffect(() => {
    setPhase(phaseAt(now(), s.tz));
    const id = window.setInterval(() => setPhase(phaseAt(now(), s.tz)), 1000);
    return () => window.clearInterval(id);
  }, [s.tz]);
  return phase;
}

/** The clock state plus a ticking "now" for the countdown itself. */
export function useLaunchClock(tickMs = 1000) {
  const s = useSyncExternalStore(subscribe, clockState, clockState);
  const [t, setT] = useState(now);
  useEffect(() => {
    const id = window.setInterval(() => setT(now()), tickMs);
    return () => window.clearInterval(id);
  }, [tickMs]);
  return { ...s, now: t };
}

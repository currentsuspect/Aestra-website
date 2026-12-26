// The public beta's calendar, shared by the page and the /api functions so both agree on what "now" means.
//
// - Early access closes at one moment for everyone: 20 Dec 2026 00:00 EAT.
// - The beta opens at midnight on 25 Dec in each visitor's own time zone (owner, 13 Dec 2026: "it genuinely launches
//   at 00 on everybody's timeline"). The first midnight is UTC+14 (24 Dec 13:00 EAT), the last UTC-12.
// The server's clock and the visitor's IP time zone are the authority; the device clock only fills in until the
// server answers, so changing a PC clock never unlocks the download.

export const CLOSE_AT = Date.UTC(2026, 11, 19, 21, 0, 0); // 20 Dec 2026 00:00 EAT (UTC+3)
export const LAUNCH_DAY = "2026-12-25";
export const FIRST_DAY = "2026-12-20"; // the first figure; one more each day until the launch

export type Phase = "site" | "countdown" | "out";

/** Where the beta's installers are served from (Cloudflare). /download/<windows|linux> follows the newest build. */
export const DOWNLOAD_HOST = "https://update.aestra.studio";

/** A real IANA zone, or null. */
export function validZone(tz: string | null | undefined): string | null {
  if (!tz || tz.length > 64) return null;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: tz });
    return tz;
  } catch {
    return null;
  }
}

/** The calendar date at `ms` in `tz`, as YYYY-MM-DD (sorts as text). */
export function dayIn(ms: number, tz: string): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(ms);
}

/** How far `tz`'s wall clock is ahead of UTC at `ms`, in ms. */
function offsetAt(ms: number, tz: string): number {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: tz, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric",
    hour: "numeric", minute: "numeric", second: "numeric",
  }).formatToParts(ms);
  const v = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  return Date.UTC(v("year"), v("month") - 1, v("day"), v("hour"), v("minute"), v("second")) - Math.floor(ms / 1000) * 1000;
}

/** The instant it is midnight on the launch day in `tz`. */
export function launchAt(tz: string): number {
  const wall = Date.UTC(2026, 11, 25, 0, 0, 0);
  let guess = wall - offsetAt(wall, tz);
  guess = wall - offsetAt(guess, tz); // second pass settles a DST edge
  return guess;
}

export function phaseAt(ms: number, tz: string): Phase {
  if (ms < CLOSE_AT) return "site";
  return dayIn(ms, tz) >= LAUNCH_DAY ? "out" : "countdown";
}

/** Whole days since the first figure in `tz` (0 on 20 Dec), clamped to 0..4. */
export function figureDay(ms: number, tz: string): number {
  const [y, m, d] = dayIn(ms, tz).split("-").map(Number);
  const days = Math.round((Date.UTC(y, m - 1, d) - Date.UTC(2026, 11, 20)) / 86400000);
  return Math.max(0, Math.min(4, days));
}

// A merged Aestra PR reaches the site through one plain line in its description:
//   Site: Notifications stay as long as they take to read.
//   Site (Mixer): Plugin windows always sit above the mixer.
// The part in brackets names the timeline lane; without it the lane is "Studio".
export const SITE_LINE = /^[ \t]*Site(?:[ \t]*\(([^)\n]{1,24})\))?[ \t]*:[ \t]*(\S.{2,200})$/im;

export type SiteChange = { at: string; lane: string; text: string; pr: number };

export function siteLine(body: string | null | undefined): { lane: string; text: string } | null {
  const m = body ? SITE_LINE.exec(body) : null;
  if (!m) return null;
  const text = m[2].trim().replace(/[*_`]/g, "");
  return { lane: (m[1] ?? "Studio").trim(), text };
}

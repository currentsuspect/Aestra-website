// The launch clock: the server's time, the visitor's time zone (from Vercel's IP lookup), the phase, and, only once
// it is 25 December where the visitor is, the beta downloads. The donate link (Paystack) comes with every answer,
// so /donate can show it whenever it is set. Never cached: each answer is for one visitor, now.
import { CLOSE_AT, launchAt, phaseAt, validZone } from "../shared/launch.js";
import { donateUrl } from "../shared/donate.js";

function downloads() {
  const windows = process.env.BETA_WINDOWS_URL?.trim();
  const linux = process.env.BETA_LINUX_URL?.trim();
  if (!windows && !linux) return null; // launched, but the links are not set yet: the page says so
  return {
    windows: windows || null,
    linux: linux || null,
    version: process.env.BETA_VERSION?.trim() || null,
    sizeMb: process.env.BETA_SIZE_MB?.trim() || null,
  };
}

export default {
  async fetch(request: Request) {
    if (request.method !== "GET") {
      return Response.json({ error: "Method not allowed" }, { status: 405, headers: { Allow: "GET" } });
    }
    // Vercel sets this from the visitor's IP. Off Vercel (local dev) the page may say which zone it is in.
    const header = validZone(request.headers.get("x-vercel-ip-timezone"));
    const tz = header ?? validZone(new URL(request.url).searchParams.get("tz")) ?? "UTC";
    const now = Date.now();
    const phase = phaseAt(now, tz);
    return Response.json(
      {
        now, tz, phase, closeAt: CLOSE_AT, launchAt: launchAt(tz),
        downloads: phase === "out" ? downloads() : null,
        donate: donateUrl(process.env.PAYSTACK_DONATE_URL),
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  },
};

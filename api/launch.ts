// The beta downloads (links, version, size) and the donate link (Paystack), for every page that shows them. The name is
// from the launch; the address stays so nothing that asks it breaks. Never cached: a new build shows straight away.
import { DOWNLOAD_HOST, downloadUrl, type Downloads } from "../shared/downloads.js";
import { donateUrl } from "../shared/donate.js";

// The beta's files live on update.aestra.studio (Cloudflare: the R2 bucket aestra-releases behind the aestra-update
// Worker, kept in Cloudflare's cache near each visitor). /download/<windows|linux> always redirects to the newest
// installer, so a new build needs no change here. The Worker's installer.json for each platform says which build that
// is; this reads it for the version and size, and treats "none published yet" as no downloads.
// BETA_WINDOWS_URL / BETA_LINUX_URL / BETA_VERSION / BETA_SIZE_MB still override, e.g. to point somewhere else.
const PLATFORMS = { windows: "windows-x64", linux: "linux-x64" } as const;
type Installer = { version: string; size: number };

type Published = Record<keyof typeof PLATFORMS, Installer | null>;
let cached: { at: number; value: Published } | null = null;
let pending: Promise<Published> | null = null;

async function installer(platform: string): Promise<Installer | null> {
  try {
    const res = await fetch(`${DOWNLOAD_HOST}/stable/${platform}/installer.json`, { signal: AbortSignal.timeout(2500) });
    if (!res.ok) return null;
    const doc = (await res.json()) as { version?: unknown; size?: unknown };
    if (typeof doc.version !== "string" || !/^[0-9A-Za-z.+-]{1,40}$/.test(doc.version)) return null;
    if (typeof doc.size !== "number" || !(doc.size > 0)) return null;
    return { version: doc.version, size: doc.size };
  } catch {
    return null; // the host is down or slow: say the downloads are going up, never show a dead button
  }
}

/** What has been published, read at most once a minute per function instance; requests that overlap share one read. */
async function published(): Promise<Published> {
  if (cached && Date.now() - cached.at < 60_000) return cached.value;
  pending ??= Promise.all([installer(PLATFORMS.windows), installer(PLATFORMS.linux)])
    .then(([windows, linux]) => {
      cached = { at: Date.now(), value: { windows, linux } };
      return cached.value;
    })
    .finally(() => { pending = null; });
  return pending;
}

async function downloads(): Promise<Downloads | null> {
  const env = (name: string) => process.env[name]?.trim() || null;
  const found = await published();
  const overridden = Boolean(env("BETA_WINDOWS_URL") || env("BETA_LINUX_URL"));
  const windows = env("BETA_WINDOWS_URL") ?? (found.windows ? downloadUrl("windows") : null);
  const linux = env("BETA_LINUX_URL") ?? (found.linux ? downloadUrl("linux") : null);
  if (!windows && !linux) return null; // nothing is up: the page says so
  // When a link is overridden, the published files may not be what it serves, so their version and size are not
  // shown; BETA_VERSION / BETA_SIZE_MB still can be. Megabytes of a million bytes, as the trailer shows.
  const largest = overridden ? 0 : Math.max(found.windows?.size ?? 0, found.linux?.size ?? 0);
  return {
    windows,
    linux,
    version: env("BETA_VERSION") ?? (overridden ? null : found.windows?.version ?? found.linux?.version ?? null),
    sizeMb: env("BETA_SIZE_MB") ?? (largest ? (largest / 1_000_000).toFixed(1) : null),
  };
}

export default {
  async fetch(request: Request) {
    if (request.method !== "GET") {
      return Response.json({ error: "Method not allowed" }, { status: 405, headers: { Allow: "GET" } });
    }
    return Response.json(
      { downloads: await downloads(), donate: donateUrl(process.env.PAYSTACK_DONATE_URL) },
      { headers: { "Cache-Control": "no-store" } },
    );
  },
};

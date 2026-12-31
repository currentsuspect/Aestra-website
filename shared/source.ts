/**
 * Where a visitor came from, as one word from this list, so a download can be counted as "from YouTube" (the words the
 * download server knows: tools/update/worker/src/counts.mjs in the Aestra repo). It is worked out in the browser, kept
 * only in memory, and only the word goes on the download link: never the address of the page they came from.
 */
const SITES: Record<string, readonly string[]> = {
  youtube: ["youtube.com", "youtu.be"],
  discord: ["discord.com", "discord.gg", "discordapp.com"],
  instagram: ["instagram.com"],
  tiktok: ["tiktok.com"],
  reddit: ["reddit.com", "redd.it"],
  x: ["x.com", "twitter.com", "t.co"],
  github: ["github.com"],
  search: ["google.com", "bing.com", "duckduckgo.com", "ecosia.org", "search.brave.com"],
};

/** `?from=youtube` on our own link wins; otherwise the site that linked here. Empty when there is nothing to say. */
export function sourceWord(search: string, referrer: string): string {
  const from = new URLSearchParams(search).get("from")?.toLowerCase();
  if (from) return Object.hasOwn(SITES, from) ? from : "other";
  let host = "";
  try {
    host = new URL(referrer).hostname;
  } catch {
    return "";
  }
  if (host === "aestra.studio" || host.endsWith(".aestra.studio")) return "";
  const known = Object.keys(SITES).find((word) => SITES[word].some((site) => host === site || host.endsWith(`.${site}`)));
  return known ?? "other";
}

/** The link with the word on it. Only our own download server gets one. */
export function withSource(url: string | null, word: string, host: string): string | null {
  return url && word && url.startsWith(`${host}/download/`) && !url.includes("?") ? `${url}?from=${word}` : url;
}

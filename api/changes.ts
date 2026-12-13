// Recent changes for the countdown page, straight from merged Aestra PRs that carry a "Site:" line (see
// shared/launch.ts). Nobody has to update the website by hand: merge a PR with that line and it appears here within
// ten minutes. The repository is public; GITHUB_TOKEN is optional and only raises GitHub's rate limit.
import { siteLine, type SiteChange } from "../shared/launch.js";

const REPO = "currentsuspect/Aestra";
const GITHUB_TIMEOUT_MS = 6000;

type Pull = { number: number; merged_at: string | null; body: string | null };

export default {
  async fetch(request: Request) {
    if (request.method !== "GET") {
      return Response.json({ error: "Method not allowed" }, { status: 405, headers: { Allow: "GET" } });
    }
    const headers: Record<string, string> = { Accept: "application/vnd.github+json", "User-Agent": "aestra-website" };
    const token = process.env.GITHUB_TOKEN?.trim();
    if (token) headers.Authorization = `Bearer ${token}`;
    try {
      const res = await fetch(
        `https://api.github.com/repos/${REPO}/pulls?state=closed&sort=updated&direction=desc&per_page=100`,
        { headers, signal: AbortSignal.timeout(GITHUB_TIMEOUT_MS) },
      );
      if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
      const pulls = (await res.json()) as Pull[];
      const changes: SiteChange[] = [];
      for (const p of pulls) {
        if (!p.merged_at) continue;
        const line = siteLine(p.body);
        if (line) changes.push({ at: p.merged_at, lane: line.lane, text: line.text, pr: p.number });
      }
      changes.sort((a, b) => (a.at < b.at ? 1 : -1));
      return Response.json(
        { changes: changes.slice(0, 40) },
        { headers: { "Cache-Control": "public, s-maxage=600, stale-while-revalidate=3600" } },
      );
    } catch (error) {
      console.error("changes: GitHub fetch failed", error);
      // An empty list, briefly cached: the page just shows fewer lines, never an error.
      return Response.json({ changes: [] }, { headers: { "Cache-Control": "public, s-maxage=60" } });
    }
  },
};

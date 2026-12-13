// Daily rebuild, run by the Vercel cron in vercel.json at 00:05 EAT, so the pre-rendered home page always matches
// the day's phase (the page also switches on its own in the browser; this only keeps the first paint right).
// Needs DEPLOY_HOOK_URL (a Vercel deploy hook for main). Vercel sends CRON_SECRET as a Bearer token.
export default {
  async fetch(request: Request) {
    const secret = process.env.CRON_SECRET?.trim();
    if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
      return Response.json({ error: "Access denied" }, { status: 401 });
    }
    const hook = process.env.DEPLOY_HOOK_URL?.trim();
    if (!hook) return Response.json({ ok: false, reason: "DEPLOY_HOOK_URL is not set" }, { status: 503 });
    const res = await fetch(hook, { method: "POST", signal: AbortSignal.timeout(8000) });
    return Response.json({ ok: res.ok, status: res.status }, { headers: { "Cache-Control": "no-store" } });
  },
};

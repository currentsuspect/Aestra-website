# Aestra Website

Marketing and product site for Aestra, built with Vite and React.

## Run locally

```bash
npm install
npm run dev
```

The Vite dev server only serves the frontend. The waitlist endpoint lives at `api/waitlist.ts` and runs as a Vercel serverless function. Use `vercel dev` when testing the full signup flow locally.

## Build

```bash
npm run build
```

The build runs the agent-skills validation, an import guard for `api/`, TypeScript checking for both frontend and `api/`, then the Vite production build.

Before merging anything that touches `api/`, also run:

```bash
npm run check:function
```

This builds the real Vercel Function output and imports and invokes it. `tsc` cannot substitute for it: tsconfig uses `moduleResolution: "bundler"`, so a relative import missing its file extension typechecks and builds cleanly, then throws `ERR_MODULE_NOT_FOUND` on every invocation — `package.json` sets `"type": "module"` and Vercel transpiles `api/` per-file instead of bundling it. `scripts/check-api-imports.mjs` catches that specific case on every build; `check:function` catches the general case. It is deliberately not part of `npm run build`, because Vercel's build runs `npm run build` and would recurse.

## Waitlist email

All waitlist forms post to `/api/waitlist`. The endpoint rejects obvious bot submissions with a honeypot and same-origin check, persists the email as a Resend Contact in the correct waitlist Segment, then queues an internal signup notification through Resend.

The Resend API key is server-side only and must never use a `VITE_` prefix. Because the endpoint manages Contacts and Segments as well as sending email, use a Resend key with **Full access**, not a sending-only key.

Create three Resend Segments — one each for Early Access, Supporter, and Founder — then configure their IDs with the API key in Vercel Project Settings:

```text
RESEND_API_KEY=re_...
RESEND_SEGMENT_EARLY_ACCESS=<segment UUID>
RESEND_SEGMENT_SUPPORTER=<segment UUID>
RESEND_SEGMENT_FOUNDER=<segment UUID>
WAITLIST_NOTIFY_TO=hello@aestra.studio   # optional; this is the default
RESEND_FROM=Aestra <hello@aestra.studio> # optional; this is the default
```

`hello@aestra.studio` must remain a verified Resend sender/domain for the default configuration to work.

Abuse protection is the honeypot + same-origin check in the function plus rate limiting, which lives on **Cloudflare**, not the Vercel WAF: `www.aestra.studio` is proxied by Cloudflare, so every request reaches Vercel from a Cloudflare edge IP. A Vercel rate-limit rule keyed on `ip` (or `ja4`, which fingerprints the Cloudflare-to-Vercel handshake) would count unrelated users against one another and throttle real traffic. (Vercel BotID was removed 2026-09-15 for the same reason: its server-side verdict fingerprints the connection Vercel sees, which is Cloudflare's — not the visitor's — so it rejected every signup, human or bot.)

The live rule is on `aestra.studio` under Security -> WAF -> Rate limiting rules: `POST` to `/api/waitlist` on host `www.aestra.studio`, 10 requests per 10 minutes per IP.

## Donations

From the beta (25 Dec 2026) Aestra takes donations, not payments for a tier. `/donate` shows a button to a
**Paystack Payment Page** (hosted by Paystack, amount chosen by the donor). Pressing a download button on the launch
page starts the download and then moves to `/donate?from=windows|linux`.

Set the page's link in Vercel Project Settings as `PAYSTACK_DONATE_URL` (server-side, no `VITE_` prefix). It reaches
the browser through `/api/launch`, so changing it needs no rebuild. Only `https://paystack.shop/pay/...` or
`https://paystack.com/pay/...` links are accepted (`shared/donate.ts`); anything else and the page says donations
aren't open yet. On the Payment Page, set the redirect after payment to `https://www.aestra.studio/donate` to get the
thank-you view (Paystack adds `?reference=`; it is not proof of payment and nothing depends on it).

Why a Payment Page and not Paystack's inline popup: the popup needs `js.paystack.co` in `script-src`, Paystack's
frames and API in the CSP, a public key in the bundle, and a server function plus webhook to verify each payment. A
Payment Page needs none of that, and Paystack still handles receipts, card and M-Pesa.

The beta download links (`BETA_WINDOWS_URL`, `BETA_LINUX_URL`) should point straight at the files, so the browser
downloads in place and the page can move on to `/donate`.

## Routing

`vercel.json` rewrites are evaluated **in array order, first match wins**. The `/login`, `/account`, and `/recovery` entries map SPA routes to `/index.html`; keep route-specific rewrites above any future catch-all.

## Deploy

Push to `main` for the normal GitHub -> Vercel flow, or deploy manually with:

```bash
vercel build --prod --yes
vercel deploy --prebuilt --prod
```

## Structure

- `src/App.tsx` is the main app router
- `src/pages/*` contains route-level pages
- `src/components/*` contains shared UI and DAW mock components
- `src/styles.css` is the active stylesheet entry
- `api/waitlist.ts` is the server-side waitlist/Resend endpoint
- `shared/*` is imported by both `src/` and `api/`; keep it dependency-free so the function bundle stays clean

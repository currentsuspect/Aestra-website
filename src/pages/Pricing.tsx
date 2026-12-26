import React from "react";
import { ChevronDown } from "lucide-react";
import { Button, FadeIn } from "../components/ui";
import type { PageProps } from "../types";
import { usePhase } from "../launch/clock";

/* Pricing: the whole DAW is free :), then Free (Core) and Supporter
   side by side, the row-by-row credits, and Founding Supporters last.
   FD-57: Aestra and its plugins are
   free; Supporter pays only for what costs money to run. FD-58: Founding
   Supporters, KES 300 by M-Pesa. Dec 2026: Supporter includes an AI + storage quota; heavier use is bought on the side. The tiers
   and comparison data below are the single source; the layout is only
   dressing. */

const tiers = [
  {
    name: "Core",
    price: "$0",
    sub: "forever",
    annual: "",
    tagline: "The whole DAW and every plugin Aestra makes. Nothing is locked.",
    cta: "Request early access",
    features: [
      "Unlimited tracks and loops",
      "Loop-based sequencer and piano roll",
      "Routing drawn as a map",
      "Audition: hear your mix on phone, earbuds and car",
      "Versions: named versions of your project",
      "Every Aestra plugin: reverb, EQ, compressor, delay and more",
      "Saving, recovery and versions on your computer",
    ],
    planned: ["Muse, help that runs on your computer", "Join projects you're invited to"],
  },
  {
    name: "Supporter",
    price: "$5",
    sub: "/ month",
    annual: "$50/yr",
    tagline: "For services that cost money every month while you use them.",
    cta: "Notify me when Supporter launches",
    features: [
      "Everything in Core",
      "Priority when voting on features",
    ],
    planned: [
      "Hosting and storage for your online backups",
      "AI features, once I start offering them",
      "Hosted collaboration: hosting a session costs money, so that part is paid",
    ],
    note: "This might include, but isn't limited to, the above. Supporters also get priority when voting on features, because they're directly helping fund Aestra. That doesn't mean you skip the line. If someone on the free tier asks for something genuinely new, it can still win. It means I'll look at yours first. What gets built is still decided by how much the feature is worth, and I think that's a fair trade.",
  },
];

const compareGroups: { label: string; rows: [string, boolean, boolean][] }[] = [
  {
    label: "Engine",
    rows: [
      ["Use your own VST3 and CLAP plugins (Linux and Windows, in alpha)", true, true],
      ["Routing map",               true, true],
      ["Audition (hear your mix on phone, earbuds, car)",    true, true],
      ["Export to audio files",       true, true],
    ],
  },
  {
    label: "Workflow",
    rows: [
      ["Loop-based sequencer (Arsenal)",          true, true],
      ["Piano Roll editor",                true, true],
      ["Named versions (Versions)",       true, true],
      ["Record multiple tracks",            true, true],
      ["Mixer with sends and buses",         true, true],
    ],
  },
  {
    label: "Plugins & sound",
    rows: [
      ["Every Aestra plugin",              true, true],
      ["AestraRumble 808 synth (in development)", true, true],
      ["Aestra's plugins in other DAWs (planned)", true, true],
    ],
  },
  {
    label: "Planned: not built yet",
    rows: [
      ["Muse, help on your computer",       true, true],
      ["Join an invited shared project",    true, true],
      ["Online backups (hosting and storage)", false, true],
      ["AI features on the servers, with a quota", false, true],
      ["Hosted collaboration",              false, true],
    ],
  },
  {
    label: "Support",
    rows: [
      ["Priority when voting on features",  false, true],
    ],
  },
];

const FOUNDING_POINTS = [
  "A numbered Founding Supporter badge, yours permanently",
  "Your name on the release page or in the hall of fame, if you want it",
  "First go at testing new features, while they're still early",
  "Your first year at the annual price, when you become a Supporter",
];

const Mark = ({ on }: { on: boolean }) =>
  on
    ? <span className="font-mono text-[13px] font-semibold text-fg" aria-label="Included">Yes</span>
    : <span className="font-mono text-[13px] text-faint" aria-label="Not included">—</span>;

const GRID = "grid grid-cols-[minmax(0,1fr)_72px_88px] sm:grid-cols-[minmax(0,1fr)_130px_150px]";
const GRID_SM = "grid grid-cols-[minmax(0,1fr)_64px_80px] sm:grid-cols-[minmax(0,1fr)_76px_92px]";

export const Pricing = ({ setPage, onEarlyAccess }: PageProps) => {
  const phase = usePhase();
  return (
  <div className="pt-28 sm:pt-32 pb-24 sm:pb-32 min-h-screen px-5 sm:px-6">
    <div className="max-w-[1320px] mx-auto">
      <FadeIn className="text-center">
        <p className="readout m-0">Pricing</p>
        <h1 className="display text-[clamp(3rem,1.6rem+5vw,7rem)] m-0 mt-4">The whole DAW is free :)</h1>
      </FadeIn>

      {/* Free and Supporter, side by side */}
      <div className="mt-14 mx-auto grid w-full max-w-[1100px] lg:grid-cols-2 gap-8 items-start">
        {tiers.map((t) => (
          <article
            key={t.name}
            aria-labelledby={`tier-${t.name}`}
            className={
              t.name === "Supporter"
                ? "flex flex-col border border-[var(--color-accent)] bg-[var(--color-accent-soft)] p-6 sm:p-8"
                : "flex flex-col border border-border-2 bg-surface p-6 sm:p-8"
            }
          >
            <p className="readout m-0">{t.name}</p>
            <div className="mt-4 flex items-baseline gap-3">
              <strong className="display text-[5rem] leading-none">{t.price}</strong>
              <span className="text-muted text-[15px]">{t.sub}</span>
              {t.annual && <span className="font-mono text-[13px] tracking-[0.06em] text-accent">{t.annual}</span>}
            </div>
            <p className="mt-4 mb-0 text-muted text-[15px] leading-relaxed">{t.tagline}</p>
            <div className="mt-7">
              <Button
                size="lg"
                variant={t.name === "Supporter" ? "primary" : "secondary"}
                onClick={() => onEarlyAccess?.(t.name === "Supporter" ? "supporter-notify" : "early-access")}
                className="justify-center w-full text-center"
              >
                {t.name === "Supporter" || phase === "site" ? t.cta : phase === "out" ? "Download Aestra" : "Get a note when it opens"}
              </Button>
            </div>
            <details className="tier-details mt-8 border-t border-border">
              <summary className="flex cursor-pointer list-none items-center justify-between py-4">
                <span className="text-fg text-[15px] font-medium">What you get</span>
                <ChevronDown className="tier-chevron w-4 h-4 text-muted" aria-hidden="true" />
              </summary>
            <ol className="m-0 p-0 list-none border-t border-border">
              {t.features.map((f) => (
                <li key={f} className="py-3.5 border-b border-border">
                  <span className="text-fg text-[16px] leading-snug">{f}</span>
                </li>
              ))}
              {t.planned.map((f) => (
                <li key={f} className="flex items-baseline justify-between gap-4 py-3.5 border-b border-border">
                  <span className="text-muted text-[16px] leading-snug">{f}</span>
                  <span className="readout !text-faint whitespace-nowrap">Not built yet</span>
                </li>
              ))}
            </ol>
            {"note" in t && t.note && (
              <p className="mt-6 mb-0 text-muted text-[15px] leading-relaxed">{t.note}</p>
            )}
            </details>
          </article>
        ))}
      </div>
      {/* Credits */}
      <section className="mt-24 sm:mt-32">
        <div className="border-t border-border-2 py-5">
          <h2 className="display-2 text-[clamp(1.8rem,1.2rem+1.8vw,2.6rem)] m-0">Who gets what</h2>
        </div>
        <div className="border-t border-b border-[var(--color-border-2)]">
          <div className={`${GRID} border-b border-border py-3 items-baseline`}>
            <span className="readout">Feature</span>
            <span className="text-center"><span className="block text-fg text-[14px] font-semibold">Core</span><span className="readout !text-[10px]">$0</span></span>
            <span className="text-center"><span className="block text-fg text-[14px] font-semibold">Supporter</span><span className="readout !text-[10px]">$5/mo</span></span>
          </div>
          <div className="grid lg:grid-cols-2 gap-x-12 items-start">
            {[compareGroups.slice(0, 2), compareGroups.slice(2)].map((cols, ci) => (
              <div key={ci}>
                {cols.map((group) => (
                  <div key={group.label}>
                    <div className="readout !text-accent pt-5 pb-2 border-b border-border">{group.label}</div>
                    {group.rows.map(([feat, core, sup]) => (
                      <div key={feat} className={`${GRID_SM} py-2 border-b border-border items-baseline`}>
                        <span className="text-fg text-[14px] leading-snug pr-3">{feat}</span>
                        <span className="text-center"><Mark on={core} /></span>
                        <span className="text-center"><Mark on={sup} /></span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founding — its own sunk block, last on the page */}
      <section className="mt-24 sm:mt-32 border border-border-2 bg-[var(--color-well)] p-6 sm:p-10" id="founding" aria-labelledby="pressing">
        <div className="grid lg:grid-cols-12 gap-5 lg:gap-6 lg:items-start">
          <h2 id="pressing" className="display-2 lg:col-span-5 text-[clamp(1.8rem,1.2rem+1.8vw,2.6rem)] m-0">Founding Supporters.</h2>
          <p className="lg:col-span-6 lg:col-start-7 m-0 text-muted text-[15px] leading-relaxed">
            You get a numbered badge. If you want, your name goes on the release page or a hall of fame, so it's on record that you were there when Aestra was starting out and trying to get on its feet. You'll also get to test new features first, while they're still early, before they go out to everyone. The first 500 people to back Aestra get it, whether they donate once or become Supporters.
          </p>
        </div>
        <div className="mt-10 grid lg:grid-cols-12 gap-x-6 gap-y-10">
          <div className="lg:col-span-4">
            <div className="bg-surface text-fg p-6 sm:p-7 max-w-[26rem] border border-border-2" role="img" aria-label="A Founding Supporter badge, numbered out of 500">
              <div className="flex items-start justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.12em] text-dim">
                <span>aestra · founding supporter</span>
                <span>digital</span>
              </div>
              <div className="mt-10 whitespace-nowrap font-mono text-[clamp(1.5rem,1rem+1.6vw,2.25rem)] font-semibold tracking-tight leading-none">
                No. <span className="text-accent">001</span><span className="text-dim"> / 500</span>
              </div>
              <div className="mt-10 flex items-end justify-between gap-4">
                <strong className="display text-[3.2rem] leading-none">$50</strong>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-dim pb-1">first year</span>
              </div>
            </div>
          </div>
          <ol className="lg:col-span-8 m-0 p-0 list-none grid sm:grid-cols-2 gap-x-8 self-start">
            {FOUNDING_POINTS.map((f) => (
              <li key={f} className="py-4 border-t border-border">
                <span className="text-fg text-[16px] leading-snug">{f}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4">
          <Button
            size="lg"
            onClick={() => { setPage("home"); setTimeout(() => { document.getElementById("founder-section")?.scrollIntoView({ behavior: "smooth" }); }, 100); }}
          >
            Join the waitlist
          </Button>
          <p className="m-0 text-muted text-[13.5px] leading-relaxed max-w-xs">
            Donations are open now and count toward the 500. Badges go out when Supporter opens. The waitlist only emails you when it does. It doesn't hold a number for you.
          </p>
        </div>
      </section>
    </div>
  </div>
  );
};

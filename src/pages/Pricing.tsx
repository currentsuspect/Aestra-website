import React from "react";
import { ArrowRight } from "lucide-react";
import { Button, FadeIn } from "../components/ui";
import { SleeveArt } from "../components/SleeveArt";
import type { PageProps } from "../types";

/* Pricing, set as a record: the sleeve up top, Side A (Core), Side B
   (Supporter), a numbered first pressing (Founding Supporters) and the
   credits (what each side includes). FD-57: Aestra and its plugins are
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
    annual: "or $50 / year · KES 300 / month by M-Pesa",
    tagline: "For services that cost money every month while you use them. Not expensive: about what you'd expect, maybe cheaper.",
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
  "Your first year at the annual price",
];

const Mark = ({ on }: { on: boolean }) =>
  on
    ? <span className="font-mono text-[13px] font-semibold text-fg" aria-label="Included">Yes</span>
    : <span className="font-mono text-[13px] text-faint" aria-label="Not included">—</span>;

const GRID = "grid grid-cols-[minmax(0,1fr)_72px_88px] sm:grid-cols-[minmax(0,1fr)_130px_150px]";

const SIDE = { Core: "A", Supporter: "B" } as const;

/* A record sliding out of the sleeve: grooves, and a label with the two sides. */
const Record = () => (
  <div
    aria-hidden="true"
    className="hidden lg:block absolute z-0 top-[4%] -right-[50%] w-[92%] aspect-square rounded-full"
    style={{ background: "repeating-radial-gradient(circle at center, var(--daw-bed) 0 2px, var(--daw-control) 2px 3px)" }}
  >
    <div className="absolute left-[34%] top-[34%] w-[32%] h-[32%] rounded-full bg-accent-fill font-mono text-[10px] font-semibold leading-[1.6] uppercase tracking-[0.1em] text-on-accent">
      <span className="hidden xl:block absolute left-1/2 top-1/2 -translate-y-1/2 pl-2.5 whitespace-nowrap">Side A<br />Side B</span>
    </div>
    <span className="absolute left-1/2 top-1/2 w-[6px] h-[6px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--daw-bed)] ring-1 ring-[var(--daw-t3)]" />
  </div>
);

export const Pricing = ({ setPage, onEarlyAccess }: PageProps) => (
  <div className="pt-28 sm:pt-32 pb-24 sm:pb-32 min-h-screen px-5 sm:px-6">
    <div className="max-w-[1320px] mx-auto">
      {/* Sleeve */}
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-6 items-end">
        <FadeIn className="lg:col-span-4 relative">
          <Record />
          <div className="relative z-10">
            <SleeveArt label="Pricing · 2 sides" />
          </div>
        </FadeIn>
        <FadeIn delay={0.08} className="lg:col-span-6 lg:col-start-7 grid gap-6 pb-2">
          <p className="readout m-0">Pricing</p>
          <h1 className="display text-[clamp(3rem,1.6rem+5vw,7rem)] m-0">The whole DAW is free.</h1>
          <p className="m-0 text-muted text-[17px] leading-relaxed max-w-[46ch]">
            No limits at all. What you download is what you get, and every future update is free too.
          </p>
          <p className="m-0 text-muted text-[17px] leading-relaxed max-w-[46ch]">
            The only things I charge for are things that cost me money to run. Development costs money
            too, but that's not what I mean. I mean services that cost money every month while you use
            them, which I'd be covering for your convenience. Those aren't free, so they're paid, at a
            fair price. It won't be expensive: about what you'd expect, maybe cheaper. Who knows? It
            depends on the economics.
          </p>
        </FadeIn>
      </div>

      {/* Sides */}
      {tiers.map((t) => {
        const side = SIDE[t.name as keyof typeof SIDE];
        return (
          <section key={t.name} className="pt-20 sm:pt-24" aria-labelledby={`side-${side}`}>
            <div className="border-t border-border-2 grid lg:grid-cols-12 gap-3 lg:gap-6 py-5 border-b border-border items-baseline">
              <span className="readout lg:col-span-2 !text-accent">Side {side}</span>
              <h2 id={`side-${side}`} className="display-2 lg:col-span-4 text-[clamp(1.8rem,1.2rem+1.8vw,2.6rem)] m-0">{t.name}</h2>
              <p className="lg:col-span-6 m-0 text-muted text-[15px] leading-relaxed">{t.tagline}</p>
            </div>

            <FadeIn className="grid lg:grid-cols-12 gap-x-6 gap-y-8 py-8">
              <div className="lg:col-span-5">
                <div className="flex items-baseline gap-3">
                  <strong className="display text-[5.5rem] leading-none">{t.price}</strong>
                  <span className="text-muted text-[15px]">{t.sub}</span>
                </div>
                {t.annual && <p className="readout mt-2 !text-accent">{t.annual}</p>}
                <div className="mt-7">
                  <Button
                    size="lg"
                    variant={t.name === "Supporter" ? "primary" : "secondary"}
                    onClick={() => onEarlyAccess?.(t.name === "Supporter" ? "supporter-notify" : "early-access")}
                    className="justify-between w-full sm:w-auto sm:min-w-[19rem]"
                  >
                    {t.cta} <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>

              <ol className="lg:col-span-7 m-0 p-0 list-none border-t border-border">
                {t.features.map((f, i) => (
                  <li key={f} className="grid grid-cols-[44px_1fr_auto] gap-3 py-3.5 border-b border-border items-baseline">
                    <span className="font-mono text-[11px] font-semibold text-dim">{side}{i + 1}</span>
                    <span className="text-fg text-[16px] leading-snug">{f}</span>
                    <span className="readout">On the record</span>
                  </li>
                ))}
                {t.planned.map((f, i) => (
                  <li key={f} className="grid grid-cols-[44px_1fr_auto] gap-3 py-3.5 border-b border-border items-baseline">
                    <span className="font-mono text-[11px] font-semibold text-faint">{side}{t.features.length + i + 1}</span>
                    <span className="text-muted text-[16px] leading-snug">{f}</span>
                    <span className="readout !text-faint">Not built yet</span>
                  </li>
                ))}
              </ol>
              {"note" in t && t.note && (
                <p className="lg:col-span-7 lg:col-start-6 m-0 text-muted text-[15px] leading-relaxed">{t.note}</p>
              )}
            </FadeIn>
          </section>
        );
      })}
      <p className="mt-2 mb-0 text-muted text-[13.5px] leading-relaxed max-w-2xl">
        Core needs no card. Supporter isn't on sale yet, and its online features aren't built yet. When
        it opens, it will include a set amount of AI use and storage, within what the $5 covers. If you
        need more, you can buy as much extra as you want on the side: AI priced per token, storage by
        how much you use. Nothing online will ever touch the projects on your own computer.
      </p>

      {/* First pressing */}
      <section className="mt-24 sm:mt-32" id="founding" aria-labelledby="pressing">
        <div className="border-t border-border-2 grid lg:grid-cols-12 gap-3 lg:gap-6 py-5 border-b border-border items-baseline">
          <span className="readout lg:col-span-2 !text-accent">First pressing</span>
          <h2 id="pressing" className="display-2 lg:col-span-4 text-[clamp(1.8rem,1.2rem+1.8vw,2.6rem)] m-0">Founding Supporters.</h2>
          <p className="lg:col-span-6 m-0 text-muted text-[15px] leading-relaxed">
            You get a numbered badge. If you want, your name goes on the release page or a hall of fame, so it's on record that you were there when Aestra was starting out and trying to get on its feet. You'll also get to test new features first, while they're still early, before they go out to everyone.
          </p>
        </div>
        <FadeIn className="grid lg:grid-cols-12 gap-x-6 gap-y-8 py-8">
          <div className="lg:col-span-5">
            {/* The badge itself: a numbered sleeve sticker. */}
            <div className="bg-well text-fg p-6 sm:p-7 max-w-[26rem] shadow-[inset_0_1px_3px_var(--color-shadow)]" role="img" aria-label="A Founding Supporter badge, numbered out of 500">
              <div className="flex items-start justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.12em] text-dim">
                <span>aestra · founding supporter</span>
                <span>digital</span>
              </div>
              <div className="mt-10 whitespace-nowrap font-mono text-[clamp(1.5rem,1rem+1.6vw,2.25rem)] font-semibold tracking-tight leading-none">
                No. <span className="text-accent">001</span><span className="text-dim"> / 500</span>
              </div>
              <div className="mt-10 flex items-end justify-between gap-4">
                <strong className="display text-[3.2rem] leading-none" >$50</strong>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-dim pb-1">first year</span>
              </div>
            </div>
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4">
              <Button
                size="lg"
                onClick={() => { setPage("home"); setTimeout(() => { document.getElementById("founder-section")?.scrollIntoView({ behavior: "smooth" }); }, 100); }}
                className="justify-between"
              >
                Join the waitlist <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
              <p className="m-0 text-muted text-[13.5px] leading-relaxed max-w-xs">
                Badges go out when Supporter opens. The waitlist only emails you when it does. It doesn't hold a number for you.
              </p>
            </div>
          </div>
          <ol className="lg:col-span-7 m-0 p-0 list-none border-t border-border self-start">
            {FOUNDING_POINTS.map((f, i) => (
              <li key={f} className="grid grid-cols-[44px_1fr] gap-3 py-3.5 border-b border-border items-baseline">
                <span className="font-mono text-[11px] font-semibold text-dim">F{i + 1}</span>
                <span className="text-fg text-[16px] leading-snug">{f}</span>
              </li>
            ))}
          </ol>
        </FadeIn>
      </section>

      {/* Credits */}
      <section className="mt-24 sm:mt-32">
        <div className="border-t border-border-2 grid lg:grid-cols-12 gap-3 lg:gap-6 py-5 items-baseline">
          <span className="readout lg:col-span-2 !text-accent">Credits</span>
          <h2 className="display-2 lg:col-span-4 text-[clamp(1.8rem,1.2rem+1.8vw,2.6rem)] m-0">Who gets what</h2>
          <p className="lg:col-span-6 m-0 text-muted text-[15px] leading-relaxed">Both sides, row by row.</p>
        </div>
        <div className="border-t border-border">
          <div className={`${GRID} border-b border-border py-3 items-baseline`}>
            <span className="readout">Feature</span>
            <span className="text-center"><span className="block text-fg text-[14px] font-semibold">Core</span><span className="readout !text-[10px]">$0</span></span>
            <span className="text-center"><span className="block text-fg text-[14px] font-semibold">Supporter</span><span className="readout !text-[10px]">$5/mo</span></span>
          </div>
          {compareGroups.map((group) => (
            <div key={group.label}>
              <div className="readout !text-accent pt-6 pb-2 border-b border-border">{group.label}</div>
              {group.rows.map(([feat, core, sup]) => (
                <div key={feat} className={`${GRID} py-3 border-b border-border items-baseline`}>
                  <span className="text-fg text-[14.5px] leading-snug pr-3">{feat}</span>
                  <span className="text-center"><Mark on={core} /></span>
                  <span className="text-center"><Mark on={sup} /></span>
                </div>
              ))}
            </div>
          ))}
        </div>
        <p className="text-muted text-[13px] mt-5 leading-relaxed max-w-3xl">
          When Supporter opens, this page will show where each $5 goes: servers, storage, payment fees and
          the work on Aestra. When something needs Supporter, Aestra tells you what it costs us to run. If
          Supporter ends, what you kept online becomes read-only and you can download all of it; projects on
          your computer stay yours, editable and exportable.
        </p>
      </section>
    </div>
  </div>
);

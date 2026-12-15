import React from "react";
import { FadeIn } from "../components/ui";
import type { PageProps } from "../types";

/* ─────────────────────────────────────────────────────────────────
   About — the founder's story, in the founder's words.

   Facts here are checkable: first commit 2025-10-08 and the commit
   count come from `git log` in ~/Dev/Aestra. "1,900+" was written at
   1,951 commits so it stays true as the number grows; don't swap in an
   exact figure that goes stale.
   ───────────────────────────────────────────────────────────────── */

const CHAPTERS: {
  title: string;
  body: React.ReactNode;
  aside?: string;
  image?: { name: string; alt: string; caption: string; side: "left" | "right"; width: number; height: number };
}[] = [
  {
    title: "Before",
    body: (
      <>
        I learned to make music on FL Studio. I couldn't afford it, so I ran copies
        from download sites I shouldn't have trusted. Some of them came with more
        than a DAW: viruses, broken installers, and the constant feeling that the
        thing I made music on could turn on me.
      </>
    ),
  },
  {
    title: "Linux",
    body: (
      <>
        When my hard disk died, Windows went with it, and I never went back. I moved
        fully to Linux — partly so I wasn't paying subscriptions for tools I couldn't
        afford, and partly because I wanted to understand and control the machine I
        worked on, not just rent it. I'd been learning to program since high school,
        and in college I did a diploma in ICT. The more I learned how software actually
        worked, the more I started wondering if I could build my own DAW.
      </>
    ),
    aside: "(Yes, I used an em dash. Intentionally.)",
    image: {
      name: "desk-topdown",
      alt: "Top-down view of an HP laptop showing a DAW timeline, wired earbuds on the keyboard and a microphone on the desk",
      caption: "Laptop, in-ears, the mic.",
      side: "left",
      width: 770,
      height: 780,
    },
  },
  {
    title: "The search",
    body: (
      <>
        So I looked up how to build a DAW. Not a copy of the one I'd left, but the
        one I'd wanted the whole time: fast on a laptop without much RAM, honest
        about what it's doing, and never the reason a session ends badly.
      </>
    ),
    image: {
      name: "piano-roll-screen",
      alt: "Close view of a piano roll at 120 BPM with chord patterns across four bars, photographed off the laptop screen",
      caption: "120 BPM: still unsaved. But Aestra got me.",
      side: "right",
      width: 770,
      height: 440,
    },
  },
  {
    title: "Now",
    body: (
      <>
        The first commit dropped on 8 October 2025. More than 1,900 commits later,
        Aestra is in alpha, built and tested on Linux, and the whole DAW is free.
        Nobody should have to download something shady to make music.
      </>
    ),
    image: {
      name: "sofa-cat",
      alt: "Dylan Makori on a sofa with a laptop on his lap, a microphone beside him and a white cat asleep on the cushion",
      caption: "Supervision is strict.",
      side: "left",
      width: 1080,
      height: 605,
    },
  },
];

const FACTS: [string, string][] = [
  ["First commit", "8 Oct 2025"],
  ["Built on", "Arch Linux"],
  ["Engine", "Native C++"],
  ["Commits", "1,900+"],
  ["Team", "Just me."],
];

const AboutFigure = ({
  name,
  alt,
  caption,
  width,
  height,
  className = "",
}: {
  name: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  className?: string;
}) => (
  <FadeIn className={className}>
    <figure className="m-0">
      <picture>
        <source srcSet={`/about/${name}.webp`} type="image/webp" />
        <img
          src={`/about/${name}.jpg`}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          decoding="async"
          className="block w-full h-auto border border-border"
        />
      </picture>
      <figcaption className="mt-3 readout">{caption}</figcaption>
    </figure>
  </FadeIn>
);

export const About = ({ setPage }: PageProps) => (
  <div className="pt-24 sm:pt-32 pb-24 sm:pb-32 min-h-screen px-5 sm:px-6">
    <div className="max-w-6xl mx-auto">
      <div className="grid lg:grid-cols-12 gap-10 lg:gap-x-16 lg:gap-y-12 items-start">
        <FadeIn className="lg:col-span-6 min-w-0">
          <p className="mb-5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-dim tabular-nums">About</p>
          <h1
            className="display text-fg text-[clamp(2.5rem,6vw,4.25rem)] leading-[0.95] max-w-[18ch] text-balance"
            style={{ textTransform: "none" }}
          >
            I built this <span className="text-muted">because nothing else would run here.</span>
          </h1>
        </FadeIn>

        <AboutFigure
          name="sofa-over-shoulder"
          alt="Dylan Makori working on a laptop on a sofa, seen over his shoulder, with wired earbuds and a studio monitor speaker beside him"
          caption="Most of Aestra is built from this sofa."
          width={990}
          height={1320}
          className="lg:col-span-5 lg:col-start-8 lg:row-span-2 w-full"
        />

        <FadeIn delay={0.05} className="lg:col-span-6 min-w-0">
          <div>
            <p className="text-muted text-base sm:text-[17px] leading-relaxed max-w-md">
              Aestra actually wasn't planned as a company. It started as one producer's way
              out of a problem a lot of producers have.
            </p>
            {/* Margin on a wrapper: .ledger is unlayered CSS with margin: 0,
                which beats an mt-* utility on the same element. */}
            <div className="mt-10 max-w-md">
              <dl className="ledger">
                {FACTS.map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-4 py-3 border-b border-border">
                    <dt className="readout">{k}</dt>
                    <dd className="text-fg text-[15px] text-right">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </FadeIn>
      </div>

      <div className="mt-16 sm:mt-20">
        <ol className="list-none m-0 p-0">
          {CHAPTERS.map((c, i) => {
            const figure = c.image ? (
              <AboutFigure
                name={c.image.name}
                alt={c.image.alt}
                caption={c.image.caption}
                width={c.image.width}
                height={c.image.height}
                className="w-full"
              />
            ) : null;
            return (
              <FadeIn as="li" key={c.title} delay={Math.min(i * 0.04, 0.16)} className="pb-10 sm:pb-12 mb-10 sm:mb-12 border-b border-border/70 last:border-b-0 last:mb-0">
                <div className={figure ? "grid gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-14 items-center min-w-0" : "min-w-0"}>
                  {c.image?.side === "left" && figure}
                  <div>
                    <h2 className="text-fg text-[19px] sm:text-[21px] font-semibold tracking-tight mb-3">{c.title}</h2>
                    <p className="text-fg-muted text-[16px] sm:text-[17px] leading-relaxed max-w-2xl">{c.body}</p>
                    {c.aside && <p className="mt-4 text-dim text-sm">{c.aside}</p>}
                  </div>
                  {c.image?.side === "right" && figure}
                </div>
              </FadeIn>
            );
          })}
        </ol>
      </div>

      {/* Signature */}
      <FadeIn delay={0.1}>
        <figure className="mt-12 sm:mt-16 pt-12 sm:pt-16 border-t border-border/70 max-w-4xl">
          <blockquote className="display-2 text-2xl sm:text-3xl md:text-[40px] leading-[1.18] text-fg text-balance">
            From a person with not much RAM, high standards and a lot of ambition,{" "}
            <span className="text-muted">to another. With love.</span>
          </blockquote>
          <figcaption className="mt-6 readout">Dylan Makori · Aestra</figcaption>
        </figure>
      </FadeIn>

      <FadeIn delay={0.15}>
        <div className="mt-16 sm:mt-20 flex flex-wrap gap-x-7 gap-y-3 text-[15px]">
          <a
            href="https://github.com/currentsuspect/Aestra/blob/main/philosophy.md"
            target="_blank"
            rel="noopener noreferrer"
            className="quiet-link"
          >
            Read the philosophy
          </a>
          <a
            href="/changelog"
            onClick={(e) => { e.preventDefault(); setPage("changelog"); }}
            className="quiet-link"
          >
            See what's shipped
          </a>
          <a
            href="/"
            onClick={(e) => { e.preventDefault(); setPage("home"); }}
            className="quiet-link"
          >
            Back to home
          </a>
        </div>
      </FadeIn>
    </div>
  </div>
);

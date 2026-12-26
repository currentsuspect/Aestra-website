import React, { memo, useEffect, useState } from "react";

import { CHANGELOG_SELECT_KEY, RELEASES } from "../changelogData";
import type { ChangeType, Release, Shot } from "../changelogData";
import type { PageProps } from "../types";

/* ─────────────────────────────────────────────────────────────────
   Changelog — every release, newest first, in one quiet column.

   The page is a reading page, not a second application: a release is a
   heading, a date, a summary, its screenshots, and its notes grouped by
   kind. Nothing is collapsed and nothing is rendered twice, so the
   prerendered HTML, a screen reader and a reader scrolling top to bottom
   all get the same page. The arrangement editor and the clip editor it
   opened were retired here; Home's "See it in the changelog" handoff still
   lands on the release (and, when it names one, lights that kind).
   ───────────────────────────────────────────────────────────────── */

export const releaseAnchor = (version: string) =>
  `release-${version.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "")}`;

const LATEST = RELEASES.find((r) => r.status !== "active") ?? RELEASES[0];
const TOTAL_CHANGES = RELEASES.reduce((n, r) => n + r.entries.length, 0);

/* The app's lanes, kept as labels here: a change still says what kind it is. */
const KINDS: { type: ChangeType; label: string }[] = [
  { type: "new", label: "New" },
  { type: "fix", label: "Fixes" },
  { type: "perf", label: "Performance" },
  { type: "security", label: "Security" },
  { type: "ci", label: "CI" },
  { type: "docs", label: "Docs" },
];

type Handoff = { version: string; lane: string | null };

const releaseGroups = (release: Release) =>
  KINDS.map((kind) => ({
    ...kind,
    entries: release.entries.filter((entry) => entry.type === kind.type),
  })).filter((group) => group.entries.length > 0);

const scrollToRelease = (version: string, behavior: ScrollBehavior) => {
  document.getElementById(releaseAnchor(version))?.scrollIntoView({ block: "start", behavior });
};

const scrollBehavior = (): ScrollBehavior =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";

/** Real screenshots from a release: what shipped, as it looks. */
const ReleaseShots = ({ shots }: { shots: Shot[] }) =>
  shots.length === 0 ? null : (
    <div className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2">
      {shots.map((shot) => (
        <figure key={shot.src} className="m-0">
          <picture>
            {shot.src.endsWith(".png") && <source srcSet={shot.src.replace(/\.png$/, ".webp")} type="image/webp" />}
            <img
              src={shot.src}
              alt={shot.caption}
              width={960}
              height={720}
              loading="lazy"
              decoding="async"
              className="block w-full h-auto bg-[var(--daw-bed)]"
            />
          </picture>
          <figcaption className="mt-2 text-[13px] leading-relaxed text-muted">{shot.caption}</figcaption>
        </figure>
      ))}
    </div>
  );

export const Changelog = memo(({ setPage }: PageProps) => {
  const [handoff, setHandoff] = useState<Handoff | null>(null);

  // Home hands over { version, lane } through sessionStorage; a shared link uses the hash. Both are
  // applied after mount so the first render is the same on the server and in the browser.
  useEffect(() => {
    let raw: string | null = null;
    try { raw = sessionStorage.getItem(CHANGELOG_SELECT_KEY); } catch { /* storage may be unavailable */ }

    if (raw) {
      try { sessionStorage.removeItem(CHANGELOG_SELECT_KEY); } catch { /* ignore */ }
      try {
        const selection = JSON.parse(raw) as Partial<Handoff>;
        const version = selection.version;
        if (typeof version === "string" && RELEASES.some((r) => r.version === version)) {
          setHandoff({ version, lane: typeof selection.lane === "string" ? selection.lane : null });
          try { window.history.replaceState(null, "", `#${releaseAnchor(version)}`); } catch { /* cosmetic */ }
          requestAnimationFrame(() => scrollToRelease(version, scrollBehavior()));
          return;
        }
      } catch { /* malformed handoff: fall through to the hash */ }
    }

    const hash = window.location.hash.slice(1);
    const byHash = hash ? RELEASES.find((r) => releaseAnchor(r.version) === hash) : undefined;
    if (byHash) requestAnimationFrame(() => scrollToRelease(byHash.version, "auto"));
  }, []);

  // A shared link can also change while the page is already open.
  useEffect(() => {
    const onHash = () => {
      setHandoff(null);
      const hash = window.location.hash.slice(1);
      const release = hash ? RELEASES.find((r) => releaseAnchor(r.version) === hash) : undefined;
      if (release) scrollToRelease(release.version, scrollBehavior());
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return (
    <div className="pt-28 sm:pt-32 pb-24 sm:pb-32 px-5 sm:px-6 min-h-screen">
      <div className="max-w-[880px] mx-auto">
        <header>
          <p className="readout m-0 mb-5">
            {RELEASES.length} releases · latest {LATEST.version}
            <span className="hidden sm:inline"> · {LATEST.date}</span>
          </p>
          <h1 className="display text-[clamp(3rem,1.6rem+5vw,6.5rem)] m-0">Changelog</h1>
          <p className="mt-6 mb-0 max-w-[58ch] text-left text-[16px] leading-relaxed text-muted">
            Every release since the first build, newest first.
            {RELEASES.some((r) => r.status === "active") ? " The in-progress cycle sits at the top; everything below has shipped." : ""}
          </p>
          <p className="mt-3 mb-0 max-w-[58ch] text-left text-[13.5px] leading-relaxed text-dim">
            {TOTAL_CHANGES} notes across {RELEASES.length} releases, grouped by kind. Screenshots sit with
            the release they shipped in.
          </p>
        </header>

        <div className="mt-14 sm:mt-20">
          {RELEASES.map((release) => {
            const anchor = releaseAnchor(release.version);
            const active = release.status === "active";
            const groups = releaseGroups(release);
            return (
              <section
                key={release.version}
                id={anchor}
                aria-labelledby={`${anchor}-h`}
                className="scroll-mt-24 sm:scroll-mt-28 border-t border-border-2 pt-8 sm:pt-10 pb-12 sm:pb-16"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h2
                    id={`${anchor}-h`}
                    className="display-2 text-[clamp(1.7rem,1.2rem+1.6vw,2.5rem)] m-0"
                    style={{ textTransform: "none" }}
                  >
                    {active ? "Unreleased" : release.version}
                  </h2>
                  <p className="readout m-0">
                    {release.date} · {active ? "In progress" : `${release.entries.length} ${release.entries.length === 1 ? "change" : "changes"}`}
                  </p>
                </div>

                <p className="mt-4 mb-0 max-w-[65ch] text-left text-[16px] leading-relaxed text-muted">
                  {release.summary}
                </p>

                <ReleaseShots shots={release.shots} />

                <div className="mt-8 space-y-6">
                  {groups.map((group) => {
                    const handedOff = handoff?.version === release.version && handoff.lane === group.type;
                    return (
                      <section key={group.type} aria-labelledby={`${anchor}-${group.type}`}>
                        <h3
                          id={`${anchor}-${group.type}`}
                          className={`cap m-0 flex items-baseline justify-between gap-4 ${handedOff ? "text-accent" : ""}`}
                        >
                          <span>{group.label}</span>
                          <span className="font-mono text-[10px] tracking-[0.08em] text-dim">{group.entries.length}</span>
                        </h3>
                        <ul
                          aria-labelledby={`${anchor}-${group.type}`}
                          className={`mt-2 m-0 p-0 list-none border-t ${handedOff ? "border-accent" : "border-border"}`}
                        >
                          {group.entries.map((entry, i) => (
                            <li
                              key={`${entry.type}:${i}`}
                              className="border-b border-border py-2.5 text-[15px] leading-relaxed text-fg-muted"
                            >
                              {entry.text}
                            </li>
                          ))}
                        </ul>
                      </section>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>

        <div className="mt-4 pt-6 border-t border-border-2 flex flex-wrap items-baseline gap-x-8 gap-y-3 text-[14px]">
          <button
            type="button"
            className="quiet-link bg-transparent border-0 p-0 cursor-pointer"
            onClick={() => setPage("docs")}
          >
            Open docs
          </button>
          <a
            href="https://github.com/currentsuspect/Aestra/blob/main/CHANGELOG.md"
            target="_blank"
            rel="noopener noreferrer"
            className="quiet-link"
          >
            Canonical CHANGELOG.md
          </a>
        </div>
      </div>
    </div>
  );
});

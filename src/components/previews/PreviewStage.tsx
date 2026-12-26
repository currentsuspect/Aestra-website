import React, { memo, useEffect, useId, useRef, useState } from "react";
import type { Scene } from "./kit";
import { loadPreview } from ".";
import { W, H } from "./size";

/* ── PreviewStage ────────────────────────────────────────────────────
   Plays one changelog scene: it runs while on screen, holds on its last
   frame, then loops. Reduced motion gets the scene's still frame.
   No header bar and no box: the entry's own sentence above says what
   this is, and the scene dissolves into the page instead of sitting in
   a frame. A scene with a `split` gets a Before/Now switch (opening on
   Now, the payoff) and loops only the chosen half. */

const HOLD = 1.6;

const reduced = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

/** Plays `scene`; until it has loaded, holds the same box so opening a row never shifts the page. */
const PlayScene = memo(({ scene, id }: { scene?: Scene; id: string }) => {
  const still = reduced();
  const [t, setT] = useState(0);
  const [era, setEra] = useState<"now" | "before">("now");
  const box = useRef<HTMLDivElement>(null);
  const origin = useRef(0);
  const elapsedRef = useRef(0);

  const split = scene?.split;
  const segStart = split ? (era === "now" ? split : 0) : 0;
  const segDur = split ? split : (scene?.dur ?? 0);

  useEffect(() => {
    if (!scene) return;
    if (still) {
      setT(era === "before" && split ? split - 0.05 : (scene.still ?? scene.dur));
      return;
    }
    let raf = 0;
    let running = false;
    const loop = (now: number) => {
      const s = ((now - origin.current) / 1000) % (segDur + HOLD);
      elapsedRef.current = s;
      // The Before segment holds just short of the split, so the boundary frame belongs to Now.
      const cap = era === "before" && split ? split - 0.05 : segStart + segDur;
      setT(Math.min(segStart + s, cap));
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running) return;
      running = true;
      origin.current = performance.now() - elapsedRef.current * 1000;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => { running = false; cancelAnimationFrame(raf); };
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), { threshold: 0.2 });
    if (box.current) io.observe(box.current);
    return () => { stop(); io.disconnect(); };
  }, [scene, still, era, split, segStart, segDur]);

  const pickEra = (next: "now" | "before") => {
    if (next === era) return;
    setEra(next);
    elapsedRef.current = 0;
    origin.current = performance.now();
    setT(split ? (next === "now" ? split : 0) : 0);
  };

  const maskId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const progress = scene ? (still ? 1 : segDur ? Math.min(1, Math.max(0, (t - segStart) / segDur)) : 0) : 0;

  return (
    <div ref={box} className="pvs" id={id} data-fit={scene?.fit || undefined} aria-busy={scene ? undefined : true}>
      {(!scene || !scene.split) && (
        <div className="pvs-era" aria-hidden="true" style={{ visibility: "hidden" }}>
          <div className="seg">
            <button type="button" className="seg-item" tabIndex={-1} style={{ visibility: "hidden" }}>Before</button>
            <button type="button" className="seg-item" tabIndex={-1} style={{ visibility: "hidden" }}>Now</button>
          </div>
        </div>
      )}
      {scene?.split && (
        <div className="pvs-era">
          <div className="seg" role="group" aria-label="Before or now">
            <button
              type="button"
              className="seg-item"
              data-on={era === "before" ? true : undefined}
              aria-pressed={era === "before"}
              onClick={() => pickEra("before")}
            >
              Before
            </button>
            <button
              type="button"
              className="seg-item"
              data-on={era === "now" ? true : undefined}
              aria-pressed={era === "now"}
              onClick={() => pickEra("now")}
            >
              Now
            </button>
          </div>
        </div>
      )}
      <div className="pvs-view">
        <svg viewBox={`0 0 ${W} ${H}`} className="pvs-svg" role={scene ? "img" : undefined} aria-hidden={scene ? undefined : true}
          aria-label={scene ? `Animated illustration: ${scene.title}` : undefined}>
          {/* Feathered edges: the scene dissolves into the surface instead of ending at a hard inner border,
              so tracks and clips bleed off instead of looking implanted (owner, 15 Dec 2026). */}
          <defs>
            <filter id={`${maskId}-blur`} x="-5%" y="-5%" width="110%" height="110%">
              <feGaussianBlur stdDeviation="7" />
            </filter>
            <mask id={`${maskId}-fade`} maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
              <rect x={10} y={10} width={W - 20} height={H - 20} fill="#fff" filter={`url(#${maskId}-blur)`} />
            </mask>
          </defs>
          <g mask={`url(#${maskId}-fade)`}>{scene?.draw(t)}</g>
        </svg>
      </div>
      <div className="pvs-progress" aria-hidden="true">
        <i style={{ transform: `scaleX(${progress})` }} />
      </div>
    </div>
  );
});

/** The stage for one changelog entry: opens at once, and plays when the scene's code has arrived. */
export const EntryPreview = ({ version, text, id }: { version: string; text: string; id: string }) => {
  const [scene, setScene] = useState<Scene>();
  useEffect(() => {
    let live = true;
    loadPreview(version, text).then((s) => live && setScene(s)).catch(() => {});
    return () => { live = false; };
  }, [version, text]);
  return <PlayScene scene={scene} id={id} />;
};

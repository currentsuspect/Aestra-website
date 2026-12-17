import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { withTerms } from "../../components/Term";
import { useTheme } from "../../hooks/useTheme";
import { useLineMask } from "./lines";
import type { BlueprintFigure, BlueprintPart, Rect } from "./types";
import "./blueprint.css";

/* ── Blueprint: a real capture of the app, drawn as linework, with explorable parts ──
   Three layers over one capture, all at the capture's own geometry:

     1. lines  linework drawn from the capture's own pixels (see lines.ts), used as a mask
               filled with the theme's accent. No second drawing to keep in step:
               change the capture and the blueprint changes with it.
     2. real   the same capture untouched, clipped (CSS clip-path: inset) to the chosen
               part. Choosing another part animates the clip from one rect to the next,
               so the part "returns to normal" exactly where it sits in the app.
     3. parts  one button per part, positioned in percentages of the capture.

   The note beside the figure lines up with the chosen part and a single hairline
   joins them. On narrow screens the note sits below and the hairline goes. */

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

const insetOf = ([x, y, w, h]: Rect, W: number, H: number) =>
  `inset(${pct(y, H)} ${pct(W - x - w, W)} ${pct(H - y - h, H)} ${pct(x, W)})`;

const pointInset = ([x, y, w, h]: Rect, W: number, H: number) =>
  insetOf([x + w / 2, y + h / 2, 0, 0], W, H);

/** The capture variant for the page's theme, as the home page picks its hero shot. */
const useVariant = () => {
  const { resolved } = useTheme();
  const mode = resolved.endsWith("-light") ? "light" : resolved.endsWith("-hc") ? "hc" : "dark";
  const family = resolved.replace(/-(dark|light|hc)$/, "");
  return `${["ember", "obsidian-moss", "solace", "monolith"].includes(family) ? family : "solace"}-${mode}`;
};

const useWide = () => {
  const q = "(min-width: 1024px)";
  const [wide, setWide] = useState(() => typeof window !== "undefined" && window.matchMedia(q).matches);
  useEffect(() => {
    const m = window.matchMedia(q);
    const on = () => setWide(m.matches);
    m.addEventListener("change", on);
    return () => m.removeEventListener("change", on);
  }, []);
  return wide;
};

const Capture = ({ base, className, style, alt, width, height }: {
  base: string; className: string; style?: React.CSSProperties; alt: string; width: number; height: number;
}) => (
  <picture>
    <source srcSet={`${base}.webp`} type="image/webp" />
    <img src={`${base}.png`} alt={alt} width={width} height={height} className={className} style={style} draggable={false} decoding="async" />
  </picture>
);

export const Blueprint = ({ figure }: { figure: BlueprintFigure }) => {
  const { width: W, height: H, parts } = figure;
  const variant = useVariant();
  const base = figure.src(variant);
  const wide = useWide();
  const mask = useLineMask(`${figure.src("ember-dark")}.png`);

  const [selected, setSelected] = useState<string | null>(null);
  const part = useMemo(() => parts.find((p) => p.id === selected) ?? null, [parts, selected]);

  // The real layer's clip. From nothing, it grows out of the part's centre; between parts it moves.
  const [clip, setClip] = useState<{ inset: string; on: boolean; instant?: boolean }>(() => ({
    inset: pointInset([W / 2, H / 2, 0, 0], W, H),
    on: false,
  }));
  const prev = useRef<BlueprintPart | null>(null);
  useLayoutEffect(() => {
    if (!part) {
      if (prev.current) setClip({ inset: pointInset(prev.current.rect, W, H), on: false });
      prev.current = null;
      return;
    }
    if (!prev.current) {
      setClip({ inset: pointInset(part.rect, W, H), on: true, instant: true });
      let inner = 0;
      const outer = requestAnimationFrame(() => {
        inner = requestAnimationFrame(() => setClip({ inset: insetOf(part.rect, W, H), on: true }));
      });
      prev.current = part;
      return () => { cancelAnimationFrame(outer); cancelAnimationFrame(inner); };
    }
    setClip({ inset: insetOf(part.rect, W, H), on: true });
    prev.current = part;
  }, [part, W, H]);

  // Where the note sits: level with the chosen part, measured in the stage's pixels.
  const stageRef = useRef<HTMLDivElement>(null);
  const layoutRef = useRef<HTMLDivElement>(null);
  const noteRef = useRef<HTMLElement>(null);
  const [geo, setGeo] = useState({ stageW: 0, stageH: 0, stageLeft: 0, stageTop: 0, noteLeft: 0 });
  useEffect(() => {
    const measure = () => {
      const s = stageRef.current, l = layoutRef.current, n = noteRef.current;
      if (!s || !l || !n) return;
      const sr = s.getBoundingClientRect(), lr = l.getBoundingClientRect(), nr = n.getBoundingClientRect();
      setGeo({ stageW: sr.width, stageH: sr.height, stageLeft: sr.left - lr.left, stageTop: sr.top - lr.top, noteLeft: nr.left - lr.left });
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (stageRef.current) ro.observe(stageRef.current);
    if (layoutRef.current) ro.observe(layoutRef.current);
    return () => ro.disconnect();
  }, []);

  const scale = geo.stageW / W;
  const anchor = part
    ? { y: (part.rect[1] + Math.min(part.rect[3] / 2, 60)) * scale, x: (part.rect[0] + part.rect[2]) * scale }
    : null;
  const noteOffset = wide && anchor ? Math.max(0, anchor.y - 14) : 0;

  const choose = useCallback((id: string | null) => setSelected((cur) => (cur === id ? null : id)), []);

  // Escape puts everything back to blueprint.
  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape" && !document.querySelector(".term[data-open]")) setSelected(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  const titleOf = (id: string) => parts.find((p) => p.id === id)?.title ?? id;
  const ident = (p: BlueprintPart) => `${figure.view} / ${p.index}`;

  return (
    <figure className="bp m-0" data-selected={selected ?? undefined} aria-label={`${figure.view}, explorable`}>

      <div ref={layoutRef} className="bp-layout">
        <div className="bp-frame">
          <div ref={stageRef} className="bp-stage" style={{ aspectRatio: `${W} / ${H}` }}>
            {mask === "failed" ? (
              <Capture base={base} alt={figure.alt} width={W} height={H} className="bp-lines-fallback" />
            ) : (
              <div
                className="bp-lines"
                role="img"
                aria-label={figure.alt}
                data-ready={mask ? "" : undefined}
                style={mask ? ({ WebkitMaskImage: `url(${mask})`, maskImage: `url(${mask})` } as React.CSSProperties) : undefined}
              />
            )}
            <Capture
              base={base}
              alt=""
              width={W}
              height={H}
              className="bp-real"
              style={{ clipPath: clip.inset, opacity: clip.on ? 1 : 0, transition: clip.instant ? "none" : undefined }}
            />
            {part && (
              <span
                className="bp-sel"
                aria-hidden="true"
                style={{ left: pct(part.rect[0], W), top: pct(part.rect[1], H), width: pct(part.rect[2], W), height: pct(part.rect[3], H) }}
              />
            )}
            {parts.map((p) => (
              <button
                key={p.id}
                type="button"
                className="bp-part"
                aria-pressed={selected === p.id}
                aria-label={`${p.index} ${p.title}`}
                data-edge={p.rect[1] < 12 ? "top" : undefined}
                style={{ left: pct(p.rect[0], W), top: pct(p.rect[1], H), width: pct(p.rect[2], W), height: pct(p.rect[3], H) }}
                onClick={() => choose(p.id)}
              >
                <span className="bp-tick" data-c="tl" /><span className="bp-tick" data-c="tr" />
                <span className="bp-tick" data-c="bl" /><span className="bp-tick" data-c="br" />
                <span className="bp-num">{p.index}</span>
              </button>
            ))}
          </div>
          <figcaption className="bp-caption">
            <span className="readout">Fig. 1 · {figure.view}, drawn from the app</span>
            {selected && (
              <button type="button" className="bp-reset readout" onClick={() => setSelected(null)}>
                Back to blueprint
              </button>
            )}
          </figcaption>
        </div>

        {wide && anchor && (
          <span
            className="bp-leader"
            aria-hidden="true"
            style={{
              top: geo.stageTop + anchor.y,
              left: geo.stageLeft + anchor.x,
              width: Math.max(0, geo.noteLeft - (geo.stageLeft + anchor.x) - 6),
              ["--bp-inside" as string]: `${Math.max(0, geo.stageW - anchor.x)}px`,
            }}
          />
        )}

        <aside ref={noteRef} className="bp-note" aria-live="polite" style={{ transform: `translateY(${noteOffset}px)` }}>
          {part ? (
            <div key={part.id} className="bp-note-in">
              <p className="readout bp-ident">{ident(part)}</p>
              <h3 className="bp-title">{part.title}</h3>
              {part.body.map((t, i) => (
                <p key={i} className="bp-body">{withTerms(t)}</p>
              ))}
              {(part.related?.length || part.guides?.length) ? (
                <dl className="bp-meta">
                  {part.related?.length ? (
                    <div>
                      <dt className="readout">Nearby</dt>
                      <dd>
                        {part.related.map((id, i) => (
                          <span key={id} className="bp-item">
                            <button type="button" className="bp-link" onClick={() => setSelected(id)}>{titleOf(id)}</button>
                            {i < part.related!.length - 1 && <span className="bp-dot" aria-hidden="true">·</span>}
                          </span>
                        ))}
                      </dd>
                    </div>
                  ) : null}
                  {part.guides?.length ? (
                    <div>
                      <dt className="readout">Guides</dt>
                      <dd>
                        {part.guides.map((g, i) => (
                          <span key={g.title} className="bp-item">
                            {g.href ? <a className="bp-link" href={g.href}>{g.title}</a> : <span className="bp-soon" title="Not written yet">{g.title}</span>}
                            {i < part.guides!.length - 1 && <span className="bp-dot" aria-hidden="true">·</span>}
                          </span>
                        ))}
                      </dd>
                    </div>
                  ) : null}
                </dl>
              ) : null}
            </div>
          ) : (
            <div key="intro" className="bp-note-in">
              <p className="readout bp-ident">{figure.view} / 000</p>
              <h3 className="bp-title">{figure.intro.title}</h3>
              {figure.intro.body.map((t, i) => (
                <p key={i} className="bp-body">{withTerms(t)}</p>
              ))}
              <ol className="bp-index">
                {parts.map((p) => (
                  <li key={p.id}>
                    <button type="button" className="bp-index-row" onClick={() => setSelected(p.id)}>
                      <span className="readout">{p.index}</span>
                      <span>{p.title}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </aside>
      </div>
    </figure>
  );
};

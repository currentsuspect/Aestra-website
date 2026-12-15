import React from "react";
import type { Row } from "../engine";

/* Row colours are the Ember track hues (OKLCH L 0.73, C 0.18). That chroma is outside sRGB, and
   browsers clip it differently (Firefox rendered the kick as dark red where Chrome showed coral),
   so these are the gamut-mapped sRGB values, which look the same everywhere. */
export const ROW_META: Record<Row, { name: string; color: string }> = {
  kick: { name: "Kick", color: "#ff7871" },
  snare: { name: "Snare", color: "#f38900" },
  hat: { name: "Hats", color: "#c5a500" },
  bass: { name: "Bass", color: "#59adff" },
};
export const rowColor = (r: Row) => ROW_META[r].color;

/* A canvas can't read CSS variables, so theme colours are looked up on the element
   (once per frame) before they are handed to fillStyle. */
export const themed = (el: Element, value: string) => {
  const m = /^var\((--[\w-]+)\)$/.exec(value);
  return m ? getComputedStyle(el).getPropertyValue(m[1]).trim() || "#888" : value;
};

export const Panel = ({
  title, tag, children, right,
}: { title: string; tag: string; children: React.ReactNode; right?: React.ReactNode }) => (
  <div className="dpanel">
    <div className="dpanel-head">
      <span className="dcap">{title}</span>
      <span className="flex items-center gap-3">
        {right}
        <span className="dcap" style={{ color: "var(--daw-accent)" }}>{tag}</span>
      </span>
    </div>
    {children}
  </div>
);

export const PlayDot = ({ playing, onClick, label = "Play" }: { playing: boolean; onClick: () => void; label?: string }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={playing ? "Stop" : label}
    aria-pressed={playing}
    className="demo-btn"
    style={{ all: "unset", cursor: "pointer", width: 34, height: 34, borderRadius: "50%", background: "var(--daw-t1)", color: "var(--daw-chrome)", display: "grid", placeItems: "center", boxSizing: "border-box" }}
  >
    <svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      {playing ? <><rect x="3" y="2.5" width="3.4" height="11" /><rect x="9.6" y="2.5" width="3.4" height="11" /></> : <path d="M4 2.5 L13 8 L4 13.5 Z" />}
    </svg>
  </button>
);

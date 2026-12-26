import React, { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { lookup } from "../docs/glossary";
import "./term.css";

/* ── Term: a word with its meaning one hover or tap away ─────────────────
   A thin dashed underline marks a word a newcomer may not know; hovering,
   focusing or tapping it shows a short plain-language meaning from the
   glossary (src/docs/glossary.ts). Nothing else on the page moves.

     <Term>playhead</Term>               looks up the word itself
     <Term t="tempo">BPM</Term>          looks up another key, shows this text
     withTerms("Move the [[playhead]]")  the same from a plain string

   Only one meaning is open at a time. A tap pins it open until the next tap,
   Escape or a tap elsewhere; hover and focus open it for as long as they last.
   It works anywhere on the site, not just in the docs. */

let closeOthers: (() => void) | null = null;

type Placement = { left: number; top: number; above: boolean };

export const Term = ({ t, children }: { t?: string; children: React.ReactNode }) => {
  const word = t ?? (typeof children === "string" ? children : "");
  const entry = lookup(word);
  const id = useId();
  const ref = useRef<HTMLButtonElement>(null);
  const tipRef = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [place, setPlace] = useState<Placement | null>(null);
  const timer = useRef<number>();
  // Hover (on the word or its meaning), focus and a pin each keep it open; it closes when none is left.
  const hovered = useRef(false);
  const focused = useRef(false);
  const pinnedRef = useRef(false);

  const close = useCallback(() => {
    window.clearTimeout(timer.current);
    hovered.current = false;
    pinnedRef.current = false;
    setOpen(false);
    setPinned(false);
  }, []);

  const release = useCallback(() => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      if (!hovered.current && !focused.current && !pinnedRef.current) close();
    }, 110);
  }, [close]);

  const show = useCallback(() => {
    window.clearTimeout(timer.current);
    if (closeOthers && closeOthers !== close) closeOthers();
    closeOthers = close;
    setOpen(true);
  }, [close]);

  // Position against the word: above it when there's room, otherwise below; kept inside the viewport.
  const measure = useCallback(() => {
    const el = ref.current;
    const tip = tipRef.current;
    if (!el || !tip) return;
    const r = el.getBoundingClientRect();
    const w = tip.offsetWidth;
    const h = tip.offsetHeight;
    const margin = 12;
    const above = r.top - h - 10 > margin;
    const left = Math.min(Math.max(r.left + r.width / 2 - w / 2, margin), window.innerWidth - w - margin);
    const top = above ? r.top - h - 8 : r.bottom + 8;
    setPlace({ left, top, above });
  }, []);

  useLayoutEffect(() => {
    if (open) measure();
    else setPlace(null);
  }, [open, measure]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    const onDown = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!ref.current?.contains(t) && !tipRef.current?.contains(t)) close();
    };
    const onMove = () => requestAnimationFrame(measure);
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("scroll", onMove, { passive: true });
    window.addEventListener("resize", onMove);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", onMove);
      window.removeEventListener("resize", onMove);
    };
  }, [open, close, measure]);

  useEffect(() => () => { window.clearTimeout(timer.current); if (closeOthers === close) closeOthers = null; }, [close]);

  if (!entry) return <>{children}</>;

  const hoverable = () => window.matchMedia?.("(hover: hover) and (pointer: fine)").matches ?? true;

  return (
    <>
      <button
        ref={ref}
        type="button"
        className="term"
        aria-describedby={open ? id : undefined}
        aria-expanded={open}
        data-open={open || undefined}
        onPointerEnter={(e) => {
          if (e.pointerType !== "mouse" || !hoverable()) return;
          hovered.current = true;
          window.clearTimeout(timer.current);
          if (!open) timer.current = window.setTimeout(show, 90);
        }}
        onPointerLeave={(e) => { if (e.pointerType === "mouse") { hovered.current = false; release(); } }}
        onFocus={() => { focused.current = true; show(); }}
        onBlur={() => { focused.current = false; release(); }}
        onClick={(e) => {
          e.preventDefault();
          if (pinned) { close(); return; }
          show();
          pinnedRef.current = true;
          setPinned(true);
        }}
      >
        {children}
      </button>
      {open && typeof document !== "undefined" &&
        createPortal(
          <span
            ref={tipRef}
            id={id}
            role="tooltip"
            className="term-tip"
            onPointerEnter={() => { hovered.current = true; window.clearTimeout(timer.current); }}
            onPointerLeave={() => { hovered.current = false; release(); }}
            data-above={place?.above ? "" : undefined}
            style={place ? { left: place.left, top: place.top } : { left: -9999, top: 0, visibility: "hidden" }}
          >
            <span className="term-tip-name">{entry.term}</span>
            <span className="term-tip-meaning">{entry.meaning}</span>
          </span>,
          document.body,
        )}
    </>
  );
};

/** Turns "Move the [[playhead]] to [[bar|bar 5]]" into text with <Term>s: [[key]] or [[key|shown text]]. */
export const withTerms = (text: string): React.ReactNode[] =>
  text.split(/(\[\[[^\]]+\]\])/g).map((part, i) => {
    const m = /^\[\[([^|\]]+)(?:\|([^\]]+))?\]\]$/.exec(part);
    if (!m) return part;
    return <Term key={i} t={m[1]}>{m[2] ?? m[1]}</Term>;
  });

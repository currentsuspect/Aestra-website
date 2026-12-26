/* ── Blueprint figures: an interface, its parts, and what each part is for ──
   A figure is one real capture of the app plus the parts of it a reader can
   explore. Every part is a rectangle in the capture's own pixels, so the part
   that lights up is exactly where it sits in the app, at its real size.

   Today the rectangles are measured by hand from the capture. The app already
   records the same rectangles at runtime (AestraUI/Layout/NUILayoutExplain.h,
   AESTRA_LAYOUT_TRACE): once a capture run exports them next to the PNG, the
   `rect` below can come from that file by `layoutId` instead of by hand, and the
   docs move with the app. See docs/docs-blueprint.md. */

/** x, y, width, height in the capture's pixels. */
export type Rect = [number, number, number, number];

export type BlueprintPart = {
  id: string;
  /** Section identifier, read as "TIMELINE / 004". */
  index: string;
  title: string;
  rect: Rect;
  /** Plain text; [[term]] or [[term|shown text]] marks a glossary word. */
  body: string[];
  /** Other parts of this figure worth reading next, by id. */
  related?: string[];
  /** Guides that go deeper; `href` absent means not written yet. */
  guides?: { title: string; href?: string }[];
  /** The name the app's layout trace gives this rect, when known. Not used yet. */
  layoutId?: string;
};

export type BlueprintFigure = {
  id: string;
  /** "Timeline": the view, shown in identifiers and captions. */
  view: string;
  /** Capture file for a theme variant, e.g. "ember-dark" → its PNG path without extension. */
  src: (variant: string) => string;
  width: number;
  height: number;
  alt: string;
  /** What the figure shows before anything is chosen. */
  intro: { title: string; body: string[] };
  parts: BlueprintPart[];
};

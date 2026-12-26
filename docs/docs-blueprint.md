# Docs blueprint

The `/docs` page: a welcome, an explorable blueprint of the Timeline, beginner term tooltips,
and the docs index, with the repository's technical docs mapped under "Under the hood".

Run `npm run dev` and open `/docs`.

## What's here

| File | What it is |
| --- | --- |
| `src/pages/Docs.tsx` | The page: welcome, the Timeline blueprint, then Explore Aestra, Learn to make music, Reference, and Under the hood (the repository docs) as hairline ledgers. |
| `src/docs/blueprint/Blueprint.tsx`, `blueprint.css` | The blueprint component. Takes a `BlueprintFigure` and nothing else. |
| `src/docs/blueprint/types.ts` | `BlueprintFigure` and `BlueprintPart` (rect in capture pixels, title, body, related parts, guides, optional `layoutId`). |
| `src/docs/blueprint/timeline.ts` | The Timeline figure: 12 parts mapped onto the real `timeline-ep01` capture. |
| `src/components/Term.tsx`, `term.css` | Reusable term tooltip: `<Term>playhead</Term>` or `withTerms("the [[playhead]] moves")`. |
| `src/docs/glossary.ts` | One glossary for the whole site. Add a word once, use it anywhere. |

## How the blueprint works

- **One capture, two looks.** `lines.ts` draws linework from the capture's own pixels once, in a
  canvas at the capture's full resolution: text and strokes brighter than their surroundings stay
  solid, and shapes get a thin outline. That becomes a CSS mask filled with `--color-accent`, so the
  drawing follows the site theme and the browser only scales a finished image (an SVG filter on the
  scaled `<img>` smeared small text). The top copy is the untouched capture, clipped with
  `clip-path: inset()` to the selected part. Changing parts animates the clip, so the real
  interface moves from one part to the next at its true position and size.
- **Parts are data.** Each part is a rect in capture pixels, positioned in percentages, so it
  scales with the figure. Buttons are real `<button>`s with `aria-pressed`, reachable by keyboard;
  Escape and "Back to blueprint" return to the drawing.
- **The note sits by the part.** On wide screens the explanation lines up with the selected part,
  joined by one hairline. On narrow screens it follows the figure.
- **Theme-aware captures.** The capture variant follows the site theme, the same way the home hero
  picks its screenshot.

## Limitations

- **Regions are mapped by hand** against the 1366×738 capture. If the app's layout moves, the
  rects drift until someone re-maps them.
- Only the Timeline has a figure. Piano Roll, Arsenal, Mixer and the rest need their own
  captures and part lists.
- The guides each part links to are not written yet; they show as plain text.
- On phones the figure is small and the parts are small to tap. The part list under the intro is
  the easier way in there.
- The linework is drawn in the browser on first view (well under a second for one capture). It could
  be generated at build time instead. Dark lettering on the bright clip strips comes out as
  outlines, so clip names are harder to read than other labels.

## Path to a shared source of truth for geometry

The app already records named layout rects: `AestraUI/Layout/NUILayoutExplain.h`
(`NUILayoutRecorder`, enabled with `AESTRA_LAYOUT_TRACE` / `AESTRA_LAYOUT_EXPLAIN`). The plan:

1. When the capture script takes `timeline-ep01-*.png`, also write
   `timeline-ep01.layout.json`: `{ width, height, rects: { "<layoutId>": [x, y, w, h] } }`.
2. Give each `BlueprintPart` a `layoutId` (the field already exists) and read its rect from that
   JSON instead of the hand-written one, falling back to the hand-written rect if missing.
3. Add a check beside `check-shots` that fails the build when a `layoutId` has no rect.

The explanations stay in the site; only geometry comes from the app.

## Still to do

- The CSP in `vercel.json` already allows the blueprint: the line mask is a `blob:` image, which
  `img-src` permits, and there are no new scripts.
- Have someone who knows the app check each part's wording, in particular Panels (005), whose
  buttons are described loosely.
- Write the guides the Timeline parts point to; until then they show as plain text, not links.
- Optional: the layout JSON export above, so the figures stop needing hand mapping.

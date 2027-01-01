# The docs guide

`/docs` shows the app with its parts numbered and lists the guide. `/docs/<slug>` is one page of it.

| File | What it is |
| --- | --- |
| `src/docs/guide/pages.json` | The page list: order, titles, summaries, and which are written. The site, the build, the sitemap and the search all read it. |
| `src/docs/guide/content/<slug>.ts` | The words of one page, as data (shape and markup in `types.ts`). |
| `src/docs/guide/tour.ts` | The numbered screenshot on `/docs`. |
| `src/docs/guide/Article.tsx`, `parts.tsx`, `search.tsx` | How a page looks, the marks inside its text, and the search. |
| `public/docs-guide/` | The pictures: PNG and WebP, cut from 1366×738 captures. |
| `src/docs/glossary.ts` | Meanings for `[[words]]`, shared with the rest of the site. |

## To write a page

1. Add `content/<slug>.ts`, and import it in `content/index.ts`.
2. Set `"written": true` in `pages.json`. The build then makes the page, and fails if a link to it or to one of its sections goes nowhere.
3. Add its line to `public/llms.txt`.

## Rules

- Do every step in the public build before writing it down. Names go in `**bold**` exactly as the app shows them.
- Something only the next version has goes in a `next` block. When that version is out, move it into the page and change `version` in `pages.json`.
- Pictures use demo material and the look a new user sees. No personal names, songs or folders.
- Pins are in the picture's own pixels, so a new picture needs its pins checked.

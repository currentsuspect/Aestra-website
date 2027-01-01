import React, { useId, useMemo, useState } from "react";
import { Search as SearchIcon } from "lucide-react";
import type { PageProps } from "../../types";
import { CONTENT } from "./content";
import { WRITTEN, guidePath } from "./pages";
import { DocLink, plain } from "./parts";
import type { Block } from "./types";

/* Search in the page itself: the guide's text is already loaded, so nothing is sent anywhere and it works offline. */

type Entry = { slug: string; hash: string; page: string; title: string; text: string };

const textOf = (b: Block): string[] =>
  "p" in b ? [b.p]
  : "steps" in b ? b.steps
  : "legend" in b ? b.legend
  : "list" in b ? b.list
  : "keys" in b ? b.keys.map(([k, v]) => `${k}: ${v}`)
  : "note" in b ? [b.note]
  : "next" in b ? [b.next]
  : [];

let entries: Entry[] | null = null;
const index = () => entries ??= WRITTEN.flatMap((p) => {
  const c = CONTENT[p.slug];
  if (!c) return [];
  return [
    { slug: p.slug, hash: "", page: p.title, title: p.title, text: plain([p.summary, c.end, c.need ?? ""].join(" ")) },
    ...c.sections.map((s) => ({ slug: p.slug, hash: s.id, page: p.title, title: s.title, text: plain(s.blocks.flatMap(textOf).join(" ")) })),
    ...(c.fixes ?? []).map(([q, a]) => ({ slug: p.slug, hash: "fixes", page: p.title, title: plain(q), text: plain(a) })),
  ];
});

const find = (query: string) => {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length || query.trim().length < 2) return [];
  return index()
    .map((e) => {
      const title = e.title.toLowerCase();
      const page = e.page.toLowerCase();
      const text = e.text.toLowerCase();
      let score = 0;
      for (const w of words) {
        const s = (title.includes(w) ? 6 : 0) + (page.includes(w) ? 2 : 0) + (text.includes(w) ? 1 : 0);
        if (!s) return { e, score: 0 }; // every word has to be somewhere
        score += s;
      }
      return { e, score: score + (e.hash ? 0 : 1) };
    })
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map(({ e }) => {
      const at = Math.max(0, e.text.toLowerCase().indexOf(words[0]));
      const from = at > 50 ? e.text.indexOf(" ", at - 40) + 1 : 0;
      return { ...e, bit: `${from ? "… " : ""}${e.text.slice(from, from + 110).trim()}${e.text.length > from + 110 ? "…" : ""}` };
    });
};

export const GuideSearch = ({ setPage, children }: { setPage: PageProps["setPage"]; children?: React.ReactNode }) => {
  const [q, setQ] = useState("");
  const id = useId();
  const results = useMemo(() => find(q), [q]);
  const asked = q.trim().length >= 2;
  const open = (to: string) => { setQ(""); setPage(to.replace(/^\//, "")); };
  const to = (r: Entry) => `${guidePath(r.slug)}${r.hash ? `#${r.hash}` : ""}`;
  return (
    <div>
      <form
        role="search"
        className="relative"
        onSubmit={(e) => { e.preventDefault(); if (results[0]) open(to(results[0])); }}
      >
        <label htmlFor={id} className="sr-only">Search the guide</label>
        <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted pointer-events-none" aria-hidden="true" />
        <input
          id={id}
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Escape") setQ(""); }}
          placeholder="Search the guide"
          autoComplete="off"
          className="well w-full h-11 pl-10 pr-3 text-[15px]"
        />
      </form>
      <p className="sr-only" role="status">{asked ? (results.length ? `${results.length} results` : "Nothing found") : ""}</p>
      {asked ? (
        results.length ? (
          <ul className="m-0 mt-3 p-0 list-none border-t border-border-2">
            {results.map((r) => (
              <li key={`${r.slug}#${r.hash}${r.title}`} className="border-b border-border">
                <DocLink to={to(r)} setPage={(p) => open(p)} className="block py-3 group focus-visible:outline-2 focus-visible:outline-focus">
                  <span className="block text-[15px] font-semibold text-fg group-hover:text-accent transition-colors">{r.title}</span>
                  {r.title !== r.page && <span className="block text-[13px] text-muted mt-0.5">{r.page}</span>}
                  <span className="block text-[13.5px] text-muted leading-relaxed mt-1">{r.bit}</span>
                </DocLink>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-4 text-[14.5px] text-muted leading-relaxed text-left">Nothing found for “{q.trim()}”. Try one word, such as record or export.</p>
        )
      ) : children}
    </div>
  );
};

/* The shape of one guide page. The text is data, so the same words feed the page, the search and the checks.

   Small markup, used in any string:
     **Place in timeline**    a name exactly as the app shows it
     `Ctrl+S`                 a key or a combination
     [text](/docs/mixer)      a link
     [[pattern]]              a word from src/docs/glossary.ts, with its meaning one tap away */

/** A screenshot in public/docs-guide. Pins are placed in the picture's own pixels and numbered from 1. */
export type Shot = { src: string; w: number; h: number; alt: string; caption?: string; pins?: [number, number][] };

export type Block =
  | { p: string }
  | { steps: string[] }
  | { list: string[] }
  /** What each numbered pin in the picture above it is. */
  | { legend: string[] }
  | { shot: Shot }
  /** Two columns: what to press or choose, and what it does. */
  | { keys: [string, string][] }
  /** Something worth knowing before it catches you out. */
  | { note: string }
  /** Something the public build doesn't have yet. */
  | { next: string };

export type Section = { id: string; title: string; blocks: Block[] };

export type GuideContent = {
  /** What the reader ends up with. */
  end: string;
  /** What they need first, if anything. */
  need?: string;
  sections: Section[];
  /** What to do if it doesn't work: the problem as they'd say it, then the answer. */
  fixes?: [string, string][];
};

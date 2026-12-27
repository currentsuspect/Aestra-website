import React from "react";
import { Term } from "../../components/Term";
import type { PageProps } from "../../types";
import { cn } from "../../lib";
import type { Block, Shot as ShotData } from "./types";
import "./guide.css";

type SetPage = PageProps["setPage"];

/** A link that stays inside the site: it turns the page without a reload, and works as a normal link everywhere else. */
export const DocLink = ({ to, setPage, className, children, ...rest }: {
  to: string; setPage: SetPage; className?: string; children: React.ReactNode;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick">) => {
  // A section of the page already open: App's own handler for "#..." links scrolls to it.
  const [path, hash] = to.split("#");
  const here = typeof window !== "undefined" && hash && window.location.pathname.replace(/\/$/, "") === path;
  return (
    <a
      href={here ? `#${hash}` : to}
      className={className}
      onClick={here ? undefined : (e) => {
        if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        setPage(to.replace(/^\//, ""));
      }}
      {...rest}
    >
      {children}
    </a>
  );
};

const MARK = /(\*\*[^*]+\*\*|`[^`]+`|\[\[[^\]]+\]\]|\[[^\]]+\]\([^)]+\))/g;
const isCode = (s: string) => /[\\/.*]/.test(s);

/** The guide's small markup (see types.ts), as elements. */
export const Rich = ({ text, setPage }: { text: string; setPage: SetPage }) => (
  <>
    {text.split(MARK).map((part, i) => {
      if (part.startsWith("**")) return <b key={i} className="g-ui">{part.slice(2, -2).replace("+ ", "+\u00a0")}</b>;
      if (part.startsWith("`")) {
        const t = part.slice(1, -1);
        return isCode(t) ? <code key={i} className="g-code">{t}</code> : <kbd key={i} className="g-key">{t}</kbd>;
      }
      if (part.startsWith("[[")) {
        const [t, shown] = part.slice(2, -2).split("|");
        return <Term key={i} t={t}>{shown ?? t}</Term>;
      }
      const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
      if (link) return <DocLink key={i} to={link[2]} setPage={setPage} className="g-link">{link[1]}</DocLink>;
      return part;
    })}
  </>
);

/** The same text without its markup, for search. */
export const plain = (text: string) =>
  text
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\[\[(?:[^|\]]+\|)?([^\]]+)\]\]/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

export const Num = ({ n }: { n: number }) => <span className="g-num" aria-hidden="true">{n}</span>;

export const Shot = ({ shot, on, note, eager }: { shot: ShotData; on?: number | null; note?: string; eager?: boolean }) => {
  const base = `/docs-guide/${shot.src}`;
  const caption = [shot.caption, note].filter(Boolean).join(" ");
  return (
    <figure className="m-0">
      <div className="g-shot" style={{ maxWidth: shot.w }}>
        {/* On a phone the picture is small; a tap opens it whole. */}
        <a href={`${base}.png`} target="_blank" rel="noopener" aria-label="Open the picture at full size">
          <picture>
            <source srcSet={`${base}.webp`} type="image/webp" />
            <img src={`${base}.png`} alt={shot.alt} width={shot.w} height={shot.h} decoding="async" loading={eager ? undefined : "lazy"} />
          </picture>
        </a>
        {shot.pins?.map(([x, y], i) => (
          <span
            key={i}
            className="g-num g-pin"
            data-on={on === i || undefined}
            aria-hidden="true"
            style={{ left: `${(x / shot.w) * 100}%`, top: `${(y / shot.h) * 100}%` }}
          >
            {i + 1}
          </span>
        ))}
      </div>
      {caption && <figcaption className="mt-3 text-[13.5px] text-muted leading-relaxed">{caption}</figcaption>}
    </figure>
  );
};

const Callout = ({ label, strong, children }: { label: string; strong?: boolean; children: React.ReactNode }) => (
  <aside className="rounded-[7px] bg-surface p-4 sm:p-5">
    <p className={cn("readout m-0 mb-2", strong && "!text-accent")}>{label}</p>
    <p className="m-0 text-[15px] leading-relaxed text-fg-muted">{children}</p>
  </aside>
);

export const Blocks = ({ blocks, setPage }: { blocks: Block[]; setPage: SetPage }) => (
  <div className="grid grid-cols-[minmax(0,1fr)] gap-6">
    {blocks.map((b, i) => {
      const rich = (t: string) => <Rich text={t} setPage={setPage} />;
      if ("p" in b) return <p key={i} className="m-0 text-[16px] leading-[1.7] text-fg-muted">{rich(b.p)}</p>;
      if ("steps" in b || "legend" in b) {
        const items = "steps" in b ? b.steps : b.legend;
        return (
          <ol key={i} className="m-0 p-0 list-none space-y-4">
            {items.map((t, n) => (
              <li key={n} className="flex gap-4 text-[16px] leading-[1.7] text-fg-muted">
                <span className="pt-[2px]"><Num n={n + 1} /></span>
                <span className="min-w-0">{rich(t)}</span>
              </li>
            ))}
          </ol>
        );
      }
      if ("list" in b) {
        return (
          <ul key={i} className="m-0 pl-5 list-disc marker:text-dim space-y-2 text-[16px] leading-[1.7] text-fg-muted">
            {b.list.map((t) => <li key={t}>{rich(t)}</li>)}
          </ul>
        );
      }
      if ("keys" in b) {
        return (
          <dl key={i} className="m-0 border-t border-border-2">
            {b.keys.map(([k, v]) => (
              <div key={k} className="border-b border-border py-3 grid sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] gap-x-6 gap-y-1 text-[15px] leading-relaxed">
                <dt className="text-fg">{rich(k)}</dt>
                <dd className="m-0 text-fg-muted">{rich(v)}</dd>
              </div>
            ))}
          </dl>
        );
      }
      if ("shot" in b) {
        const [before, after] = [blocks[i - 1], blocks[i + 1]];
        const ofSteps = b.shot.pins && before && "steps" in before && !(after && "legend" in after);
        return <Shot key={i} shot={b.shot} note={ofSteps ? "The numbers match the steps above." : undefined} />;
      }
      if ("note" in b) return <Callout key={i} label="Good to know">{rich(b.note)}</Callout>;
      return <Callout key={i} label="Coming in beta.2, not in beta.1" strong>{rich(b.next)}</Callout>;
    })}
  </div>
);

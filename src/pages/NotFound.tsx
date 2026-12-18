import React, { memo, useEffect, useRef } from "react";
import { ArrowLeft } from "lucide-react";
import { Button, FadeIn } from "../components/ui";

const QUICK_LINKS: { label: string; page: string }[] = [
  { label: "Features", page: "features" },
  { label: "Plugins", page: "plugins" },
  { label: "Docs", page: "docs" },
  { label: "Pricing", page: "pricing" },
  { label: "Downloads", page: "download" },
  { label: "Changelog", page: "changelog" },
];

/* A lingering side-eye: a round eyeball drawn to sit where a capital O sits. */
const Eye = () => (
  <svg
    viewBox="0 0 100 100"
    aria-hidden="true"
    className="mx-[-0.03em] inline-block h-[0.7em] w-[0.7em] -mb-[0.02em]"
  >
    <circle cx="50" cy="50" r="45" fill="#ffffff" stroke="#14100d" strokeWidth="6" />
    <circle cx="63" cy="50" r="20" fill="#14100d" />
    <circle cx="70" cy="43" r="6" fill="#ffffff" />
  </svg>
);

const JumpLink = ({
  page,
  setPage,
  children,
}: {
  page: string;
  setPage: (p: string) => void;
  children: React.ReactNode;
}) => (
  <a
    href={page === "home" ? "/" : `/${page}`}
    onClick={(e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      setPage(page);
    }}
    className="quiet-link text-[15px]"
  >
    {children}
  </a>
);

export const NotFound = memo(({ setPage }: { setPage: (p: string) => void }) => {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      window.history.back();
    } else {
      setPage("home");
    }
  };

  return (
    <div className="px-5 sm:px-6 pt-28 sm:pt-36 pb-24 sm:pb-32">
      <div className="mx-auto max-w-[1320px]">
        <FadeIn>
          <div className="flex items-baseline justify-between gap-6 border-t border-border-2 pt-5">
            <p className="readout m-0">Error 404</p>
            <p className="readout m-0 text-right">Page not found</p>
          </div>

          <h1
            ref={headingRef}
            id="not-found-title"
            tabIndex={-1}
            aria-label="You look lost. Like my hard drive in 2025."
            className="display mt-10 sm:mt-14 text-center text-[clamp(3rem,1.4rem+6vw,7.5rem)] outline-none"
          >
            You l<Eye />
            <Eye />k lost.
            <br />
            Like my hard drive
            <br />
            in 2025.
          </h1>

          <p className="mt-8 mx-auto max-w-[56ch] text-center text-[17px] leading-relaxed text-muted">
            That page isn't here. It may have moved, or I filed it somewhere only I can find. Either way, the way back is below.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" onClick={() => setPage("home")}>
              Take me home
            </Button>
            <Button size="lg" variant="secondary" onClick={handleBack} icon={ArrowLeft}>
              Go back
            </Button>
          </div>
        </FadeIn>

        <FadeIn delay={0.08}>
          <nav aria-label="Popular pages" className="mt-20 border-t border-border-2 pt-6">
            <p className="readout m-0 text-center">Or jump to</p>
            <div className="mt-4 flex flex-wrap justify-center gap-x-8 gap-y-3">
              {QUICK_LINKS.map((l) => (
                <JumpLink key={l.page} page={l.page} setPage={setPage}>
                  {l.label}
                </JumpLink>
              ))}
            </div>
          </nav>
        </FadeIn>
      </div>
    </div>
  );
});

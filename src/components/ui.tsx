import React, { memo } from "react";
import { cn, useInView, prefersReducedMotion } from "../lib";
import type { ButtonProps, BadgeProps, CardProps, FeatureCardProps, FadeInProps } from "../types";

/* ── Loading fallback ───────────────────────────────────────────
   The official Aestra mark (Mark.tsx, the same path as public/favicon.svg),
   animated the way the logo sting draws it: a hairline outline draws on, the
   violet floods in, a light travels along the cut, and the shard slides into
   the gap. The geometry is the official path split into its two subpaths, and
   the beats keep the sting's timing
   (outline 0.3-1.1s, fill 0.9-1.3s, cut light 1.25-1.7s, shard 1.45s), run about
   1.6x faster and looped with a short rest, because a loading screen is only seen
   for a moment. Reduced motion shows the finished mark. */
const MAIN = "M93.9 979.5L93.3 981.7L93.8 985.8L97 989.9L99.6 991.2L103 991.6L105.3 991.1L108.3 989.3L277.4 836.1L348.5 773.1L390.3 737.1L434.6 700.3L469.7 672.5L508.5 643.6L546.2 617.7L573.2 600.5L600.8 584L638.3 563.1L672.3 545.3L705.4 528.7L768.2 498.5L960.2 409.2L963.5 407.1L965.5 404.3L966.2 401.5L965.5 397L962.6 393.4L958.3 391.7L648.9 355.4L647.4 354.8L646 353.2L508.9 5.7L507.3 3.1L504 0.7L500 0L496.5 0.9L493.8 3.1L492.2 5.6L353.4 354L351.3 355.1L41.6 392.8L36.9 394.8L34.7 397.6L33.8 400.9L34.3 404.9L35.8 407.4L38.5 409.6L287.1 542.7L288.5 543.9L289.2 545.6L288.9 547.9Z";
const SHARD = "M574 681.8L571.2 685.5L570.6 687.8L570.9 691.3L573.3 695.3L882.1 997.8L885.1 999.5L888.6 1000L891.9 999.1L894.7 997L896.6 993.5L896.9 990.6L896.3 987.8L713.3 600.4L711.2 597.5L708.7 595.9L706.4 595.3L702.9 595.5L700.7 596.4Z";
const CUT = "M508.5 643.6 L546.2 617.7 L573.2 600.5 L600.8 584 L638.3 563.1 L672.3 545.3 L705.4 528.7 L768.2 498.5 L960.2 409.2";

const loaderCss = `
.ald-outline { stroke-dasharray: 1 1; stroke-dashoffset: 0; opacity: 0.12; }
.ald-fill { opacity: 1; }
.ald-shard { opacity: 1; }
.ald-cut { opacity: 0; stroke-dasharray: 0.18 1; stroke-dashoffset: 0.18; }
@media (prefers-reduced-motion: no-preference) {
  .ald-mark { transform-box: fill-box; transform-origin: center; animation: ald-settle 2s ease-in-out infinite; }
  .ald-outline { animation: ald-outline 2s cubic-bezier(.65,0,.35,1) infinite; }
  .ald-fill { animation: ald-fill 2s ease-in-out infinite; }
  .ald-shard { animation: ald-shard 2s cubic-bezier(.22,.8,.3,1) infinite; }
  .ald-cut { animation: ald-cut 2s cubic-bezier(.65,0,.35,1) infinite; }
}
@keyframes ald-outline { 0% { stroke-dashoffset: 1; opacity: 1; } 25% { stroke-dashoffset: 0; opacity: 1; } 31% { stroke-dashoffset: 0; opacity: .12; } 76% { stroke-dashoffset: 0; opacity: .12; } 90% { stroke-dashoffset: 0; opacity: 0; } 100% { stroke-dashoffset: 1; opacity: 0; } }
@keyframes ald-fill { 0%, 19% { opacity: 0; } 31% { opacity: 1; } 76% { opacity: 1; } 90%, 100% { opacity: 0; } }
@keyframes ald-shard { 0%, 34% { opacity: 0; transform: translate(120px, 120px); } 50% { opacity: 1; transform: translate(0, 0); } 76% { opacity: 1; transform: translate(0, 0); } 90%, 100% { opacity: 0; transform: translate(0, 0); } }
@keyframes ald-cut { 0%, 28% { opacity: 0; stroke-dashoffset: .18; } 30% { opacity: 1; stroke-dashoffset: .18; } 46% { opacity: 1; stroke-dashoffset: -.82; } 55%, 100% { opacity: 0; stroke-dashoffset: -.82; } }
@keyframes ald-settle { 0%, 30% { transform: scale(1); } 80%, 100% { transform: scale(1.03); } }
`;

export const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-[60vh] text-fg" role="status" aria-live="polite">
    <style>{loaderCss}</style>
    <span className="sr-only">Loading</span>
    <svg width="64" height="64" viewBox="-20 -20 1040 1040" aria-hidden="true" style={{ overflow: "visible" }}>
      <defs>
        <filter id="ald-glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14" /></filter>
      </defs>
      <g className="ald-mark">
        <path className="ald-outline" d={MAIN} pathLength={1} fill="none" stroke="currentColor" strokeWidth="7" strokeLinejoin="round" />
        <path className="ald-fill" d={MAIN} fill="var(--color-accent-fill)" stroke="var(--color-accent-fill)" strokeWidth="3" strokeLinejoin="round" />
        <path className="ald-shard" d={SHARD} fill="var(--color-accent-fill)" stroke="var(--color-accent-fill)" strokeWidth="3" strokeLinejoin="round" />
        <g>
          <path className="ald-cut" d={CUT} pathLength={1} fill="none" stroke="var(--color-fg)" strokeWidth="20" strokeLinecap="round" filter="url(#ald-glow)" />
          <path className="ald-cut" d={CUT} pathLength={1} fill="none" stroke="var(--color-fg)" strokeWidth="7" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  </div>
);

/* ── Button ───────────────────────────────────────────────────── */
export const Button = memo(({
  children,
  variant = "primary",
  size = "md",
  className,
  icon: Icon,
  iconPosition = "left",
  type = "button",
  ...props
}: ButtonProps) => {
  // Pills with tonal fills, as in the app (Design Spec): no outline, no glow,
  // no lift. Hover and press only change the fill.
  const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
    primary: "btn-accent",
    secondary: "btn-soft",
    ghost: "btn-quiet",
    outline: "btn-soft",
  };

  const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
    sm: "h-9 px-4 text-sm",
    md: "h-10 px-5 text-sm",
    lg: "h-12 px-6 text-[15px]",
    icon: "h-9 w-9 p-0",
  };

  return (
    <button
      type={type}
      className={cn("btn", variants[variant], sizes[size], className)}
      {...props}
    >
      {Icon && iconPosition === "left" && <Icon className="w-4 h-4" aria-hidden="true" />}
      {children}
      {Icon && iconPosition === "right" && <Icon className="w-4 h-4" aria-hidden="true" />}
    </button>
  );
});

/* ── Badge ────────────────────────────────────────────────────── */
export const Badge = memo(({ children, variant = "default", className }: BadgeProps) => {
  const styles =
    variant === "outline"
      ? "text-fg-muted bg-surface-2"
      : "bg-[var(--color-accent-soft)] text-accent";

  return (
    <span className={cn("inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium", styles, className)}>
      {children}
    </span>
  );
});

/* ── Card ─────────────────────────────────────────────────────── */
export const Card = memo(({ children, className }: CardProps) => (
  <div className={cn("bg-surface", className)}>
    {children}
  </div>
));

/* ── FadeIn ───────────────────────────────────────────────────── */
const FADE_IN_STEPS = 6;
export const FadeIn = memo(({ children, className, delay = 0, as: Tag = "div" }: FadeInProps) => {
  const { ref, inView } = useInView();
  // Cap the index so we never produce a nonexistent class (e.g. delay > 0.6).
  // For larger delays, use a continuous inline style instead.
  const step = Math.round(delay * 10);
  const delayClass = step > 0 && step <= FADE_IN_STEPS ? `fade-in-delay-${step}` : "";
  const noMotion = prefersReducedMotion();
  return (
    <Tag
      ref={ref as React.Ref<HTMLLIElement & HTMLDivElement>}
      className={cn(
        "fade-in",
        inView && "visible",
        noMotion && "no-motion",
        delayClass,
        className
      )}
      style={step > FADE_IN_STEPS ? { transitionDelay: `${Math.min(delay, 1.2)}s` } : undefined}
    >
      {children}
    </Tag>
  );
});

/* ── FeatureCard (home grid) ───────────────────────────────────
   Deliberately monochrome. These cards previously carried one hue
   each (teal/amber/purple/blue/green/coral) which made the grid read
   as a colour swatch rather than a rack of modules. The only colour
   that survives is the accent inside each visual, where it stands
   for signal. Index numbers do the differentiating work instead. ── */
export const FeatureCard = memo(({ label, title, description, visual, index, delay }: FeatureCardProps) => (
  <FadeIn delay={delay}>
    <div className="bg-surface p-5 sm:p-6 h-full flex flex-col">
      <div className="flex items-baseline justify-between gap-3 mb-5">
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-muted">{label}</span>
        {index !== undefined && (
          <span className="font-mono text-[10px] text-faint tabular-nums" aria-hidden="true">
            {String(index).padStart(2, "0")}
          </span>
        )}
      </div>
      <div className="h-20 mb-5" aria-hidden="true">{visual}</div>
      <h3 className="text-[15px] font-semibold text-fg mb-1.5 tracking-tight">{title}</h3>
      <p className="text-[13.5px] text-muted leading-relaxed">{description}</p>
    </div>
  </FadeIn>
));


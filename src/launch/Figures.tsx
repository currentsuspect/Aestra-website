// The countdown's background: the Why Aestra film's cold open, one figure a day on Leonardo's circle (owner,
// 13 Dec 2026). 20 Dec Vitruvian, 21 golden spiral, 22 sunflower, 23 circle of fifths, 24 Chladni plate; the earlier
// days stay as faint layers, so the figure assembles over the week, and on the 25th the ring closes into the star.
// Geometry from aestra-promo why-aestra/scripts/mpaint/anim_cold_open_sym.py, scaled so the shared circle is r 364.
// Built once as static SVG (about a thousand shapes at most); the slow turn is a CSS transform on the <svg> element,
// so the compositor rotates one layer and nothing re-rasterizes. Reduced motion: still, already drawn.
import { memo } from "react";

const FILM = { grape: "#7b53e8", orange: "#ff8a3d", yellow: "#f2c41a", teal: "#34c7a5", rasp: "#e24468", cream: "#f7f2e6" };
const R = 364, S = R / 0.607, GOLD = (1 + Math.sqrt(5)) / 2;

type Stroke = { d: string; color: string; w: number; delay: number };
type Dot = { x: number; y: number; r: number; color: string; delay: number };
type Figure = { paths: Stroke[]; dots: Dot[] };

const f = (n: number) => n.toFixed(1);
// A full circle as two half arcs: an arc whose start and end coincide is skipped by browsers (it lost the head).
const ring = (cx: number, cy: number, r: number) =>
  `M${f(cx)} ${f(cy - r)} A${f(r)} ${f(r)} 0 1 1 ${f(cx)} ${f(cy + r)} A${f(r)} ${f(r)} 0 1 1 ${f(cx)} ${f(cy - r)}`;
const arc = (cx: number, cy: number, r: number, a0: number, a1: number) =>
  `M${f(cx + r * Math.cos(a0))} ${f(cy + r * Math.sin(a0))} A${f(r)} ${f(r)} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${f(cx + r * Math.cos(a1))} ${f(cy + r * Math.sin(a1))}`;
const poly = (pts: [number, number][]) => "M" + pts.map(([x, y]) => `${f(x)} ${f(y)}`).join(" L");

/** One connected stick figure in Leonardo's two poses: navel at the circle's centre, groin at the square's. */
function vitruvian(): Figure {
  const base = R, top = base - S, headR = S / 16, chin = top + 2 * headR, shY = top + 0.19 * S, groin = base - S / 2;
  const onCircle = (y: number) => Math.sqrt(Math.max(R * R - y * y, 0));
  const handY = shY - 0.13 * S, handX = onCircle(handY);
  const footA = Math.PI / 2 - 0.52, footX = R * Math.cos(footA), footY = R * Math.sin(footA);
  const c = FILM.cream, g = FILM.grape;
  const paths: Omit<Stroke, "delay">[] = [
    { d: ring(0, 0, R), color: c, w: 1.2 },
    { d: `M${f(-S / 2)} ${f(top)} H${f(S / 2)} V${f(base)} H${f(-S / 2)} Z`, color: c, w: 1 },
    { d: poly([[-handX, handY], [0, shY], [handX, handY]]), color: g, w: 1.3 }, // pose two, thinner
    { d: poly([[-footX, footY], [0, groin], [footX, footY]]), color: g, w: 1.3 },
    { d: ring(0, top + headR, headR), color: g, w: 2.4 }, // pose one
    { d: poly([[0, chin], [0, groin]]), color: g, w: 2.6 },
    { d: poly([[-S / 2, shY], [S / 2, shY]]), color: g, w: 2.4 },
    { d: poly([[-0.045 * S, base], [0, groin], [0.045 * S, base]]), color: g, w: 2.4 },
  ];
  return { paths: paths.map((p, i) => ({ ...p, delay: i * 0.14 })), dots: [] };
}

function spiral(): Figure {
  const h = 2 * R * 0.95;
  let x = -h * GOLD / 2, y = -h / 2, w = h * GOLD, hh = h;
  const paths: Stroke[] = [];
  for (let k = 0; k < 10; k++) {
    const side = Math.min(w, hh), step = k % 4;
    let sq: [number, number], a: [number, number, number, number];
    if (step === 0) { sq = [x, y]; a = [x + side, y + side, Math.PI, 1.5 * Math.PI]; x += side; w -= side; }
    else if (step === 1) { sq = [x, y]; a = [x, y + side, 1.5 * Math.PI, 2 * Math.PI]; y += side; hh -= side; }
    else if (step === 2) { sq = [x + w - side, y]; a = [x + w - side, y, 0, Math.PI / 2]; w -= side; }
    else { sq = [x, y + hh - side]; a = [x + side, y + hh - side, Math.PI / 2, Math.PI]; hh -= side; }
    paths.push({ d: `M${f(sq[0])} ${f(sq[1])} h${f(side)} v${f(side)} h${f(-side)} Z`, color: FILM.cream, w: 0.8, delay: k * 0.08 });
    paths.push({ d: arc(a[0], a[1], side, a[2], a[3]), color: FILM.orange, w: 2.2, delay: 0.4 + k * 0.14 });
  }
  return { paths, dots: [] };
}

function sunflower(): Figure {
  const ga = Math.PI * (3 - Math.sqrt(5)), n = 300, dots: Dot[] = [];
  for (let i = 0; i < n; i++) {
    const r = R * 0.94 * Math.sqrt(i / n), th = i * ga;
    dots.push({ x: r * Math.cos(th), y: r * Math.sin(th), r: 1.4 + 2.6 * i / n, color: FILM.yellow, delay: 2.2 * Math.pow(i / n, 0.8) });
  }
  return { paths: [], dots };
}

function fifths(): Figure {
  const r = R * 0.86;
  const pts = Array.from({ length: 12 }, (_, i): [number, number] =>
    [r * Math.cos(-Math.PI / 2 + i * Math.PI / 6), r * Math.sin(-Math.PI / 2 + i * Math.PI / 6)]);
  const paths: Stroke[] = [{ d: ring(0, 0, r), color: FILM.cream, w: 1.2, delay: 0 }];
  for (let i = 0; i < 12; i++) paths.push({ d: poly([pts[i], pts[(i + 5) % 12]]), color: FILM.teal, w: 1.6, delay: 0.8 + i * 0.1 });
  return { paths, dots: pts.map(([x, y], i) => ({ x, y, r: 5, color: FILM.teal, delay: 0.2 + i * 0.05 })) };
}

/** Sand on the still lines of the plate, modes n 3 and m 5, as in the film. */
function chladni(): Figure {
  const dots: Dot[] = [], N = 3, M = 5, steps = 150;
  let seed = 23;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let iy = 0; iy < steps; iy++) for (let ix = 0; ix < steps; ix++) {
    const X = ix / (steps - 1) * 2 - 1, Y = iy / (steps - 1) * 2 - 1;
    if (X * X + Y * Y > 0.95) continue;
    const v = Math.cos(N * Math.PI * X) * Math.cos(M * Math.PI * Y) - Math.cos(M * Math.PI * X) * Math.cos(N * Math.PI * Y);
    if (Math.abs(v) < 0.05 && rnd() < 0.5) dots.push({ x: X * R * 0.95, y: Y * R * 0.95, r: 1.6, color: FILM.rasp, delay: 0.3 + rnd() * 1.6 });
  }
  return { paths: [{ d: ring(0, 0, R * 0.95), color: FILM.cream, w: 1, delay: 0 }], dots };
}

let built: Figure[] | null = null;
const figures = () => (built ??= [vitruvian(), spiral(), sunflower(), fifths(), chladni()]);

/** @param day 0 (20 Dec) to 4 (24 Dec); 5 = launched: every layer at rest, quietly. */
export const Figures = memo(({ day, className = "" }: { day: number; className?: string }) => {
  const all = figures();
  const shown = all.slice(0, Math.min(day, 4) + 1);
  return (
    <svg viewBox="-410 -410 820 820" className={`launch-figure ${className}`} aria-hidden="true" focusable="false">
      <circle r={R} fill="none" stroke={FILM.cream} strokeOpacity={0.1} />
      {shown.map((fig, i) => {
        const today = day <= 4 && i === day;
        return (
          <g key={i} className={today ? "launch-today" : undefined} opacity={today ? 0.42 : 0.1 + 0.03 * i}>
            {fig.paths.map((p, k) => (
              <path key={k} d={p.d} fill="none" stroke={p.color} strokeWidth={p.w} strokeLinecap="round" strokeLinejoin="round"
                pathLength={1} style={today ? { animationDelay: `${p.delay.toFixed(2)}s` } : undefined} />
            ))}
            {fig.dots.map((c, k) => (
              <circle key={k} cx={f(c.x)} cy={f(c.y)} r={c.r.toFixed(1)} fill={c.color}
                style={today ? { animationDelay: `${c.delay.toFixed(2)}s` } : undefined} />
            ))}
          </g>
        );
      })}
    </svg>
  );
});

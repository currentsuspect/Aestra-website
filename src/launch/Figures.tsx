// The countdown's background: the Why Aestra film's cold open around Leonardo's man (owner, 13 Dec 2026). One
// pointillist Vitruvian man (dots sampled on a dense hex grid inside the union of the fleshed silhouette loops: both
// arm pairs — raised to the circle's top and level to its sides — and both legs — apart to the circle and together to
// the square's base — superimposed in one static figure) stays upright and still at the centre for the whole week;
// only a short one-time dot seed-in on load touches him. From the same centred stage as the man — never rotating,
// never moving, all inside the shared circle — the four day-figures of the film (golden spiral, sunflower, circle of
// fifths, Chladni plate) shift automatically and continuously into one another on one 48 s CSS keyframe cycle: each
// is fully present for 8 s, then a 4 s complementary crossfade brings the next up as it goes, so the geometry never
// leaves the stage and never blanks. On the 25th the cycling stops and one last geometry rests quiet and faint behind
// the star. Geometry from aestra-promo why-aestra/scripts/mpaint/anim_cold_open_sym.py, scaled so the shared circle
// is r 364. Built once as static SVG (about 1,600 shapes); only opacity animates (the four figure layers and the
// man's one-time dot seed-in), so the compositor does the work and nothing re-rasterizes. Reduced motion: no cycling,
// no rotation — the man, the frame and one faint still geometry.
import { memo, type CSSProperties } from "react";

const FILM = { grape: "#7b53e8", orange: "#ff8a3d", yellow: "#f2c41a", teal: "#34c7a5", rasp: "#e24468", cream: "#f7f2e6" };
const R = 364, S = R / 0.607, GOLD = (1 + Math.sqrt(5)) / 2;

type Stroke = { d: string; color: string; w: number; delay: number };
type Dot = { x: number; y: number; r: number; color: string; delay: number; o?: number };
type Figure = { paths: Stroke[]; dots: Dot[] };
type Pt = [number, number];
type ManDot = { x: number; y: number; r: number; o: number; delay: number };

// Dense sampling + tiny dots (owner's experiment): radius ~1.0–1.22 units on a ~9.5 unit hex grid.
const MAN_GRID = 9.5;

const f = (n: number) => n.toFixed(1);
const hash = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
// A full circle as two half arcs: an arc whose start and end coincide is skipped by browsers (it lost the head).
const ring = (cx: number, cy: number, r: number) =>
  `M${f(cx)} ${f(cy - r)} A${f(r)} ${f(r)} 0 1 1 ${f(cx)} ${f(cy + r)} A${f(r)} ${f(r)} 0 1 1 ${f(cx)} ${f(cy - r)}`;
const arc = (cx: number, cy: number, r: number, a0: number, a1: number) =>
  `M${f(cx + r * Math.cos(a0))} ${f(cy + r * Math.sin(a0))} A${f(r)} ${f(r)} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${f(cx + r * Math.cos(a1))} ${f(cy + r * Math.sin(a1))}`;
const poly = (pts: Pt[]) => "M" + pts.map(([x, y]) => `${f(x)} ${f(y)}`).join(" L");

/** A fleshed limb: a closed contour loop of half-widths around a centre line, rounded at its far end. */
function limb(pts: Pt[], w: number[]): Pt[] {
  const n = pts.length;
  const dir = pts.map((_, i): Pt => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
    return [dx / l, dy / l];
  });
  const side = (s: number): Pt[] => pts.map((p, i) => [p[0] - dir[i][1] * w[i] * s, p[1] + dir[i][0] * w[i] * s]);
  const tip: Pt = [pts[n - 1][0] + dir[n - 1][0] * w[n - 1] * 1.5, pts[n - 1][1] + dir[n - 1][1] * w[n - 1] * 1.5];
  return [...side(1), tip, ...side(-1).reverse()];
}
const ellipseLoop = (cx: number, cy: number, rx: number, ry: number, n = 16): Pt[] =>
  Array.from({ length: n }, (_, i): Pt => [cx + rx * Math.cos((i / n) * Math.PI * 2), cy + ry * Math.sin((i / n) * Math.PI * 2)]);

const mirror = (pts: Pt[]): Pt[] => pts.map(([x, y]) => [-x, y]);
const pair = ([pts, w]: [Pt[], number[]]): Pt[][] => [limb(pts, w), limb(mirror(pts), w)];

/** Closed Catmull-Rom sampled into a smooth polygon (used only to test points inside the silhouette). */
function flatten(loop: Pt[], per = 8): Pt[] {
  const n = loop.length, out: Pt[] = [];
  for (let i = 0; i < n; i++) {
    const p0 = loop[(i + n - 1) % n], p1 = loop[i], p2 = loop[(i + 1) % n], p3 = loop[(i + 2) % n];
    for (let k = 0; k < per; k++) {
      const t = k / per, t2 = t * t, t3 = t2 * t;
      out.push([
        0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
        0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3),
      ]);
    }
  }
  return out;
}
function inside(p: Pt, poly: Pt[]): boolean {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > p[1]) !== (yj > p[1]) && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}

/** The one composite figure: Leonardo's superimposed poses in a single static dot field — arms raised and arms
 *  level, legs apart and legs straight down together, sharing one head, neck and torso. Navel at the circle's centre,
 *  groin at the square's; raised hands reach the circle's top arc, level hands its sides, apart feet its lower arc,
 *  together feet the square's base line. The hex grid is sampled once against the union of every fleshed loop, so
 *  overlapping torso/head/armpit areas are dotted once. Built once; only a short staggered seed-in touches it. */
function vitruvian(): ManDot[] {
  const top = R - S, groin = R - S / 2, shY = top + 0.19 * S;
  const torso: Pt[] = [
    [-13, -150], [-36, -140], [-62, -128], [-80, -114], [-70, -88], [-56, -44], [-51, -6], [-56, 30], [-59, 46],
    [-38, 59], [-16, 63], [0, groin], [16, 63], [38, 59], [59, 46], [56, 30], [51, -6], [56, -44], [70, -88],
    [80, -114], [62, -128], [36, -140], [13, -150],
  ];
  const neck = limb([[0, -176], [0, -160], [0, -142], [0, -124]], [10, 11, 13, 16]);
  const head = ellipseLoop(0, top + 33, 25, 33, 18);
  const raised = pair([[[64, shY + 6], [88, -132], [122, -156], [155, -180], [192, -206], [214, -222], [229, -233], [243, -243], [252, -249]],
    [27, 22, 18, 16, 14.5, 11.5, 10, 11.5, 6]]);
  const level = pair([[[64, shY + 6], [92, -115], [128, -115], [170, -117], [212, -118], [252, -119], [272, -120], [296, -120], [318, -120], [334, -120]],
    [27, 23, 19, 17, 15.5, 13, 11, 12, 13.5, 7]]);
  const apart = pair([[[30, 42], [48, 86], [72, 130], [96, 172], [118, 228], [138, 276], [151, 300], [165, 309], [176, 315]],
    [31, 27.5, 24, 20.5, 18.5, 14.5, 10, 9.5, 5.5]]);
  const together = pair([[[28, 44], [34, 92], [36, 150], [34, 196], [33, 250], [32, 296], [31, 336], [30, 351]],
    [28, 23, 19, 16, 15.5, 12, 9, 8.5]]);

  const shapes = [neck, ...raised, ...level, ...apart, ...together, torso, head].map((l) => flatten(l));
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const p of shapes) for (const [x, y] of p) {
    if (x < minX) minX = x; if (x > maxX) maxX = x; if (y < minY) minY = y; if (y > maxY) maxY = y;
  }
  const dots: ManDot[] = [];
  let i = 0, row = 0;
  for (let y = minY + MAN_GRID * 0.5; y < maxY; y += MAN_GRID * 0.866, row++) {
    for (let x = minX + (row % 2 ? MAN_GRID * 0.5 : MAN_GRID); x < maxX; x += MAN_GRID) {
      if (!shapes.some((s) => inside([x, y], s))) continue;
      const u = (y - minY) / (maxY - minY), k = i++;
      dots.push({
        x, y,
        r: 1 + hash(k * 1.37 + 17.3) * 0.22,
        o: 0.64 + hash(k * 2.11 + 5.7) * 0.36,
        // Seed-in only: ≤ 0.44 s of stagger + 0.32 s fade, so the whole man is formed within ~0.8 s of load.
        delay: 0.02 + u * 0.26 + hash(k * 3.7) * 0.16,
      });
    }
  }
  return dots;
}

function spiral(): Figure {
  // Golden rectangle centred on the stage: with side R its corners reach ~0.95R, inside the shared circle, and the
  // spiral keeps the same 342-unit envelope as the sunflower and Chladni plate.
  const h = R;
  let x = -h * GOLD / 2, y = -h / 2, w = h * GOLD, hh = h;
  const paths: Stroke[] = [];
  for (let k = 0; k < 10; k++) {
    const side = Math.min(w, hh), step = k % 4;
    let sq: Pt, a: [number, number, number, number];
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
  const ga = Math.PI * (3 - Math.sqrt(5)), n = 150, dots: Dot[] = [];
  for (let i = 0; i < n; i++) {
    const r = R * 0.94 * Math.sqrt(i / n), th = i * ga;
    dots.push({ x: r * Math.cos(th), y: r * Math.sin(th), r: 1.1 + 1.7 * i / n, color: FILM.yellow, delay: 2.2 * Math.pow(i / n, 0.8) });
  }
  return { paths: [], dots };
}

function fifths(): Figure {
  const r = R * 0.86;
  const pts = Array.from({ length: 12 }, (_, i): Pt =>
    [r * Math.cos(-Math.PI / 2 + i * Math.PI / 6), r * Math.sin(-Math.PI / 2 + i * Math.PI / 6)]);
  const paths: Stroke[] = [{ d: ring(0, 0, r), color: FILM.cream, w: 1.2, delay: 0 }];
  for (let i = 0; i < 12; i++) paths.push({ d: poly([pts[i], pts[(i + 5) % 12]]), color: FILM.teal, w: 1.6, delay: 0.8 + i * 0.1 });
  return { paths, dots: pts.map(([x, y], i) => ({ x, y, r: 5, color: FILM.teal, delay: 0.2 + i * 0.05 })) };
}

/** Sand on the still lines of the plate, modes n 3 and m 5, as in the film. */
function chladni(): Figure {
  const dots: Dot[] = [], N = 3, M = 5, steps = 80;
  let seed = 23;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let iy = 0; iy < steps; iy++) for (let ix = 0; ix < steps; ix++) {
    const X = ix / (steps - 1) * 2 - 1, Y = iy / (steps - 1) * 2 - 1;
    if (X * X + Y * Y > 0.95) continue;
    const v = Math.cos(N * Math.PI * X) * Math.cos(M * Math.PI * Y) - Math.cos(M * Math.PI * X) * Math.cos(N * Math.PI * Y);
    if (Math.abs(v) < 0.05 && rnd() < 0.5) dots.push({ x: X * R * 0.95, y: Y * R * 0.95, r: 1, color: FILM.rasp, delay: 0.3 + rnd() * 1.6 });
  }
  return { paths: [{ d: ring(0, 0, R * 0.95), color: FILM.cream, w: 1, delay: 0 }], dots };
}

let built: { figs: Figure[]; man: ManDot[] } | null = null;
const figures = () => (built ??= { figs: [spiral(), sunflower(), fifths(), chladni()], man: vitruvian() });

const Layer = ({ fig, opacity, cls, style }: { fig: Figure; opacity: number; cls: string; style?: CSSProperties }) => (
  <g opacity={opacity}>
    <g className={cls} style={style}>
      {fig.paths.map((p, k) => (
        <path key={k} d={p.d} fill="none" stroke={p.color} strokeWidth={p.w} strokeLinecap="round" strokeLinejoin="round" />
      ))}
      {fig.dots.map((c, k) => (
        <circle key={k} cx={f(c.x)} cy={f(c.y)} r={c.r.toFixed(1)} fill={c.color} fillOpacity={c.o} />
      ))}
    </g>
  </g>
);

/** @param day 0 (20 Dec) to 4 (24 Dec) all cycle the same geometry; 5 = launched: the man unchanged, the last
 *  geometry quiet and faint, the cycle stopped. */
export const Figures = memo(({ day, className = "" }: { day: number; className?: string }) => {
  const { figs, man } = figures();
  const rest = day >= 5;
  return (
    <svg viewBox="-410 -410 820 820" className={`launch-figure ${className}`} aria-hidden="true" focusable="false">
      <g className="launch-frame" opacity={0.12}>
        <circle r={R} fill="none" stroke={FILM.cream} strokeWidth={1.2} />
        <path d={`M${f(-S / 2)} ${f(R - S)} H${f(S / 2)} V${R} H${f(-S / 2)} Z`} fill="none" stroke={FILM.cream} strokeWidth={1} />
      </g>
      {rest ? (
        <Layer fig={figs[3]} opacity={0.12} cls="launch-fig" />
      ) : (
        figs.map((fig, i) => (
          <Layer key={i} fig={fig} opacity={0.42} cls={`launch-fig launch-cycle${i === 0 ? " launch-cycle-lead" : ""}`}
            style={{ animationDelay: `${-((4 - i) % 4) * 12}s` }} />
        ))
      )}
      <g className="launch-man" opacity={0.92}>
        {man.map((d, k) => (
          <circle key={k} className="launch-dot" cx={f(d.x)} cy={f(d.y)} r={d.r.toFixed(2)} fill={FILM.cream}
            fillOpacity={d.o.toFixed(2)} style={{ animationDelay: `${d.delay.toFixed(2)}s` }} />
        ))}
        <circle r={1.2} fill="none" stroke={FILM.cream} strokeOpacity={0.6} strokeWidth={0.8} />
      </g>
    </svg>
  );
});

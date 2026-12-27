import React from "react";
import {
  D, tone, type Scene, type Shape, k, ek, path2, lerp, clamp, within,
  Label, Cursor as Pointer, menuRowY, peaks, wavePath,
} from "./kit";

/* The ten Tinies on the home page (Home.tsx, `SMALL`), also shown on their changelog entries.
   Drawn close up: the app's own clips, faders and playhead at two to three times their size, one idea
   per picture, and no sentences inside the drawing (the note beside it does the explaining). What you
   hear is always the meter on the right. Drawn from the shipped behaviour, not recorded from the app. */

const TOP = 22;
const BOTTOM = 218;

/* ── Pieces ───────────────────────────────────────────────────────── */

/** The app's clip colours: a full-colour band over a body that is a deep tint on dark themes and a strong
    one on light themes, with light ink on both. --daw-clip-strong is set in styles.css. */
const paint = (slot: number) => {
  const c = tone(slot);
  return {
    ...c,
    body: `color-mix(in srgb, ${c.strong} var(--daw-clip-strong, 0%), ${c.body})`,
    ink: `color-mix(in srgb, #fff var(--daw-clip-strong, 0%), ${c.ink})`,
  };
};

/** Bar lines running off both sides. `at` says where bar 1 sits and how wide a bar is. */
type Bars = { x: number; bar: number };
const barX = ({ x, bar }: Bars) => (b: number) => x + (b - 1) * bar;
const Grid = ({ at, y = TOP, h = BOTTOM - TOP, right = 536, numbers = true }: { at: Bars; y?: number; h?: number; right?: number; numbers?: boolean }) => {
  const g = barX(at);
  const n = Math.ceil((right - at.x) / at.bar);
  const top = numbers ? y + 18 : y;
  return (
    <g>
      {Array.from({ length: n * 4 + 1 }, (_, i) => {
        const x = g(1 + i / 4);
        if (x > right) return null;
        return <line key={i} x1={x} x2={x} y1={i % 4 ? top + 6 : numbers ? y : top} y2={y + h} stroke={i % 4 ? "var(--daw-grid-minor)" : "var(--daw-grid-major)"} strokeWidth={i % 4 ? 1 : 1.5} />;
      })}
      {numbers && Array.from({ length: n }, (_, i) => g(1 + i) + 24 < right && (
        <Label key={i} x={g(1 + i) + 6} y={y + 12} size={13} weight={600} color={D.t3}>{1 + i}</Label>
      ))}
    </g>
  );
};

/** A waveform that fills its clip: drums as separate hits with a sharp front, everything else from the kit. */
const HITS = [0.98, 0.4, 0.78, 0.45, 0.92, 0.6, 0.82, 0.36];
const waveform = (n: number, seed: number, shape: Shape) => {
  if (shape === "drum") {
    const every = 11;
    return Array.from({ length: n }, (_, i) => HITS[(Math.floor(i / every) + seed) % 8] * Math.exp(-(i % every) / 3.1) + 0.04);
  }
  const p = peaks(n, seed, shape);
  const top = Math.max(...p);
  return p.map((v) => (v / top) * 0.92);
};

/** The name band at the top of a clip. */
const BAND = 22;
type ClipNote = { s: number; l: number; r: number; hit?: boolean };
/** One clip, close up. Notes are in px from the clip's left edge and rows from the top. */
const Clip = ({ x, y, w, h, slot, name, notes, row = 13, wave, seed = 1, from = 0, to = 1, off = 0, hot = false, children }: {
  x: number; y: number; w: number; h: number; slot: number; name: string; notes?: ClipNote[]; row?: number;
  wave?: Shape | number[]; seed?: number; from?: number; to?: number; off?: number; hot?: boolean; children?: React.ReactNode;
}) => {
  if (w < 1) return null;
  const c = paint(slot);
  const cols = Math.round(w / 3.2 / Math.max(0.05, to - from));
  const p = Array.isArray(wave) ? wave : wave ? waveform(cols, seed, wave).slice(Math.floor(from * cols), Math.ceil(to * cols)) : [];
  return (
    <g opacity={1 - off * 0.62}>
      <rect x={x} y={y} width={w} height={h} fill={c.body} />
      <rect x={x} y={y} width={w} height={BAND} fill={c.band} />
      {w > 34 && <path d={`M${x + 8} ${y + 7.5}h9M${x + 8} ${y + 11}h9M${x + 8} ${y + 14.5}h9`} stroke="#12100e" strokeWidth={1.5} />}
      {w > 34 + name.length * 8 && <Label x={x + 23} y={y + 16} size={14} weight={650} color="#12100e">{name}</Label>}
      {wave && p.length > 1 && <path d={wavePath(p, x + 2, y + BAND + 5, w - 4, h - BAND - 10)} fill={hot ? D.t1 : c.ink} />}
      {notes?.map((n, i) => (
        <rect key={i} x={x + n.s} y={y + BAND + 7 + n.r * row} width={n.l - 2} height={row - 4} rx={1.5} fill={n.hit ? "#fff" : c.ink} opacity={n.hit ? 1 : 0.72} />
      ))}
      {children}
    </g>
  );
};

/** Playhead: the app's marker and a full-height line. */
const Head = ({ x, y = TOP, h = BOTTOM - TOP }: { x: number; y?: number; h?: number }) => (
  <g>
    <line x1={x} x2={x} y1={y + 6} y2={y + h} stroke={D.t1} strokeWidth={2} />
    <path d={`M${x - 8} ${y - 4}h16v7l-8 8l-8 -8z`} fill={D.primary} />
  </g>
);

/** What you hear: the output meter, always at the right edge. */
const Out = ({ level, x = 556, y = TOP, h = BOTTOM - TOP, w = 13, n = 16 }: { level: number; x?: number; y?: number; h?: number; w?: number; n?: number }) => {
  const step = h / n;
  return (
    <g>
      {[0, 1].map((side) => Array.from({ length: n }, (_, i) => {
        const at = (i + 0.5) / n;
        const lit = at < level * (side ? 0.95 : 1);
        return <rect key={`${side}${i}`} x={x + side * (w + 3)} y={y + h - (i + 1) * step + 1.5} width={w} height={step - 3} rx={1.5}
          fill={lit ? (at > 0.86 ? D.warn : D.meter) : D.raised} />;
      }))}
    </g>
  );
};
const beatLevel = (t: number, s = 0) => 0.62 + 0.16 * Math.sin(t * 8.5 + s) + 0.05 * Math.sin(t * 23 + s);

const Cursor = ({ x, y, down = 0, hand = false }: { x: number; y: number; down?: number; hand?: boolean }) => (
  <g transform={`translate(${x} ${y}) scale(1.55)`}><Pointer x={0} y={0} down={down} hand={hand} /></g>
);

/** A solid button, as the app draws them: a raised plate, no outline. */
const Key = ({ x, y, w, h = 34, on = false, fill, down = false, children }: { x: number; y: number; w: number; h?: number; on?: boolean; fill?: string; down?: boolean; children: React.ReactNode }) => (
  <g transform={down ? "translate(0 1.5)" : undefined}>
    <rect x={x} y={y} width={w} height={h} rx={7} fill={fill ?? (on ? D.t1 : D.raised)} />
    {children}
  </g>
);
const KeyText = ({ x, y, w, h = 34, on, down, color, children }: { x: number; y: number; w: number; h?: number; on?: boolean; down?: boolean; color?: string; children: string }) => (
  <Key x={x} y={y} w={w} h={h} on={on} down={down}>
    <Label x={x + w / 2} y={y + h / 2 + 5} size={14} weight={650} anchor="middle" color={color ?? (on ? D.chrome : D.t1)}>{children}</Label>
  </Key>
);

/** The place where something should be and is not. */
const Hole = ({ x, y, w, h, color = D.t3 }: { x: number; y: number; w: number; h: number; color?: string }) => (
  <rect x={x + 1} y={y + 1} width={Math.max(0, w - 2)} height={h - 2} fill="none" stroke={color} strokeWidth={2} strokeDasharray="7 6" />
);

/* ── 1. Trim a MIDI clip from the left ────────────────────────────── */
const leftTrim: Scene = {
  title: "Trim a clip, notes stay put", dur: 8, still: 7.1, split: 4, fit: true,
  draw: (t) => {
    const now = t >= 4;
    const tt = now ? t - 4 : t;
    const at = { x: 34, bar: 125 };
    const y = 58, h = 146, x0 = 34, x1 = 534;
    const edge = lerp(x0, 144, ek(tt, 0.35, 1.1));
    const trimmed = 110;
    // where each note is drawn, on the stage
    const all = [
      { x: 44, l: 44, r: 5 }, { x: 96, l: 40, r: 3 }, { x: 159, l: 52, r: 4 }, { x: 221, l: 52, r: 2 },
      { x: 284, l: 84, r: 0 }, { x: 378, l: 40, r: 3 }, { x: 430, l: 88, r: 5 },
    ];
    const play = lerp(144, 534, k(tt, 1.5, 3.9));
    const late = now ? 0 : trimmed * 0.55;
    const live = tt > 1.5 && tt < 3.9;
    const heard = (n: { x: number; l: number }) => live && n.x > 144 && play >= n.x + late && play < n.x + n.l + late;
    const c = path2(tt, [[0, 40, 176], [0.35, 40, 150], [1.1, 148, 150], [1.7, 128, 252]]);
    return (
      <g>
        <Grid at={at} />
        <Hole x={x0} y={y} w={edge - x0} h={h} />
        <Clip x={edge} y={y} w={x1 - edge} h={h} slot={1} name="Keys" row={19}
          notes={all.filter((n) => n.x >= edge).map((n) => ({ s: n.x - edge, l: n.l, r: n.r, hit: now && heard(n) }))} />
        {/* before the fix: the note is drawn in one place and sounds in another */}
        {!now && all.filter((n) => heard(n)).map((n) => (
          <rect key={n.x} x={n.x + late} y={y + BAND + 7 + n.r * 19} width={Math.min(n.l, x1 - n.x - late) - 2} height={15} rx={1.5} fill="none" stroke="#fff" strokeWidth={2} strokeDasharray="5 4" />
        ))}
        {tt > 1.2 && <Head x={play} />}
        <Out level={all.some(heard) ? beatLevel(t) : 0.03} />
        <Cursor x={c.x} y={c.y} />
      </g>
    );
  },
};

/* ── 2. Split an automation clip ──────────────────────────────────── */
const automationClips: Scene = {
  title: "Split an automation clip", dur: 8.2, still: 6.2, fit: true,
  draw: (t) => {
    const y = 58, h = 146, x0 = 34, x1 = 434, cut = 254;
    const pts: [number, number][] = [[0, 0.22], [0.2, 0.3], [0.42, 0.86], [0.55, 0.7], [0.74, 0.28], [1, 0.8]];
    const val = (p: number) => {
      const i = Math.max(1, pts.findIndex(([a]) => a >= p));
      const [a, va] = pts[i - 1], [b, vb] = pts[i];
      return lerp(va, vb, (1 - Math.cos(Math.PI * clamp((p - a) / (b - a)))) / 2);
    };
    const X = (p: number) => lerp(x0, x1, p);
    const Y = (v: number) => y + h - 14 - v * (h - BAND - 32);
    const curve = (a: number, b: number) => Array.from({ length: 61 }, (_, i) => { const p = lerp(a, b, i / 60); return `${i ? "L" : "M"}${X(p).toFixed(1)} ${Y(val(p)).toFixed(1)}`; }).join("");
    const split = t > 4.2;
    const pass = t < 4.2 ? k(t, 0.2, 2.2) : k(t, 4.9, 7.6);
    const playing = within(t, 0.2, 2.2) || within(t, 4.9, 7.6);
    const v = val(pass);
    const gap = split ? 4 : 0;
    const m = (cut - x0) / (x1 - x0);
    const c = path2(t, [[2, 330, 260], [2.8, cut, 118], [3.3, cut, 118], [3.9, cut + 40, menuRowY(120, 1, 28)], [4.3, cut + 40, menuRowY(120, 1, 28)], [5, 330, 262]]);
    const col = paint(5);
    const open = k(t, 3.1, 3.3) * (split ? 0 : 1);
    const part = (a: number, b: number, l: number, r: number) => (
      <Clip x={l} y={y} w={r - l} h={h} slot={5} name="Cutoff">
        <path d={`${curve(a, b)}L${X(b)} ${y + h}L${X(a)} ${y + h}Z`} fill={col.ink} opacity={0.2} />
        <path d={curve(a, b)} fill="none" stroke={col.ink} strokeWidth={3.5} strokeLinejoin="round" />
      </Clip>
    );
    const ang = Math.PI * (0.75 + v * 1.5);
    const kx = 511, ky = 122, kr = 42;
    const arcTo = (a1: number, stroke: string) => {
      const p = (a: number) => `${(kx + kr * Math.cos(a)).toFixed(1)} ${(ky + kr * Math.sin(a)).toFixed(1)}`;
      return <path d={`M${p(Math.PI * 0.75)}A${kr} ${kr} 0 ${a1 - Math.PI * 0.75 > Math.PI ? 1 : 0} 1 ${p(a1)}`} stroke={stroke} strokeWidth={9} fill="none" />;
    };
    return (
      <g>
        <Grid at={{ x: 34, bar: 100 }} right={440} />
        {split ? <>{part(0, m, x0, cut - gap / 2)}{part(m, 1, cut + gap / 2, x1)}</> : part(0, 1, x0, x1)}
        {playing && <><circle cx={X(pass)} cy={Y(v)} r={7} fill="#fff" /><Head x={X(pass)} /></>}
        {arcTo(Math.PI * 2.25, D.raised)}
        {arcTo(ang, D.primary)}
        <circle cx={kx} cy={ky} r={27} fill={D.raised} />
        <line x1={kx + 9 * Math.cos(ang)} y1={ky + 9 * Math.sin(ang)} x2={kx + 24 * Math.cos(ang)} y2={ky + 24 * Math.sin(ang)} stroke={D.t1} strokeWidth={4} strokeLinecap="round" />
        <Label x={kx} y={ky + 66} size={14} weight={600} anchor="middle" color={D.t2}>Cutoff</Label>
        {open > 0 && (
          <g opacity={open}>
            <rect x={cut + 4} y={120} width={132} height={64} rx={8} fill={D.raised} />
            {c.y > 150 && <rect x={cut + 8} y={152} width={124} height={28} rx={5} fill={D.primary} />}
            <Label x={cut + 18} y={141} size={14} color={D.t1}>Duplicate</Label>
            <Label x={cut + 18} y={171} size={14} color={c.y > 150 ? D.onPrimary : D.t1}>Split here</Label>
          </g>
        )}
        <Cursor x={c.x} y={c.y} down={within(t, 2.9, 3.2) ? k(t, 2.9, 3.2) : within(t, 4, 4.3) ? k(t, 4, 4.3) : 0} />
      </g>
    );
  },
};

/* ── 3. An empty volume curve ─────────────────────────────────────── */
const unityCurve: Scene = {
  title: "An empty volume curve", dur: 6, still: 4.6, split: 3, fit: true,
  draw: (t) => {
    const now = t >= 3;
    const tt = now ? t - 3 : t;
    const at = { x: 34, bar: 105 };
    const x = lerp(34, 454, k(tt, 0, 3));
    const lineY = now ? 160 : 214;
    return (
      <g>
        <Grid at={at} right={456} />
        <Clip x={34} y={46} w={420} h={78} slot={2} name="Vocal" wave="vox" seed={4} off={now ? 0 : 0.7} />
        {/* the lane: no points, so one flat line, tied to the fader that sets its height */}
        <rect x={34} y={130} width={420} height={88} fill={D.panel} />
        <Label x={46} y={149} size={14} weight={600} color={D.t2}>Volume</Label>
        <path d={`M34 ${lineY}H${now ? 486 : 454}`} stroke={now ? D.primary : D.error} strokeWidth={3.5} />
        <Head x={x} />
        <rect x={502} y={TOP} width={6} height={BOTTOM - TOP} rx={3} fill={D.raised} />
        <rect x={485} y={160 - 15} width={40} height={30} rx={6} fill={D.borderStrong} />
        <rect x={491} y={160 - 1.75} width={28} height={3.5} rx={1.5} fill={D.t1} />
        <Out level={now ? beatLevel(t) : 0} />
      </g>
    );
  },
};

/* ── 4. Stop once ─────────────────────────────────────────────────── */
const stopOnce: Scene = {
  title: "Stop returns to the top", dur: 5, still: 3.4, fit: true,
  draw: (t) => {
    const at = { x: 34, bar: 125 };
    const g = barX(at);
    const stopAt = 2.5;
    const from = 4.15;
    const playing = t < stopAt;
    const ph = playing ? lerp(2.5, from, t / stopAt) : lerp(from, 1, ek(t, stopAt, stopAt + 0.28));
    const bar = Math.floor(ph + 0.001), beat = Math.floor((ph - bar) * 4 + 0.001) + 1;
    const trail = 1 - k(t, stopAt + 0.3, stopAt + 1.5);
    const c = path2(t, [[0, 300, 200], [1, 300, 200], [2.2, 100, 46], [3.4, 100, 46], [4.6, 170, 74]]);
    const pressed = within(t, stopAt - 0.1, stopAt + 0.2);
    return (
      <g>
        <Key x={34} y={20} w={44} h={38} on={playing}><path d="M50 30v18l15 -9z" fill={playing ? D.chrome : D.t1} /></Key>
        <Key x={84} y={20} w={44} h={38} down={pressed}><rect x={98} y={31} width={16} height={16} rx={2} fill={D.t1} /></Key>
        <Label x={146} y={49} size={30} weight={650} mono color={D.t1}>{`${bar}.${beat}.1`}</Label>
        <Grid at={at} y={72} h={146} />
        <Clip x={g(1)} y={98} w={g(5) - g(1)} h={56} slot={0} name="Bass" row={8}
          notes={[0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ s: 8 + i * 62, l: i % 3 === 2 ? 28 : 52, r: [2, 2, 1, 0, 2, 2, 0, 1][i] }))} />
        <Clip x={g(2)} y={160} w={g(5) - g(2)} h={56} slot={6} name="Drums" wave="drum" seed={2} />
        {!playing && trail > 0 && <g opacity={0.45 * trail}><Head x={g(from)} y={72} h={146} /></g>}
        <Head x={g(ph)} y={72} h={146} />
        <Out level={playing ? beatLevel(t) : 0.7 * (1 - k(t, stopAt, stopAt + 0.25))} />
        <Cursor x={c.x} y={c.y} down={within(t, stopAt - 0.1, stopAt + 0.25) ? k(t, stopAt - 0.1, stopAt + 0.25) : 0} />
      </g>
    );
  },
};

/* ── 5. Takes land on the grid ────────────────────────────────────── */
const takesOnGrid: Scene = {
  title: "Takes land on the grid", dur: 8, still: 7.6, split: 4, fit: true,
  draw: (t) => {
    const now = t >= 4;
    const tt = now ? t - 4 : t;
    const x0 = 34, step = 62.5;
    const rec = lerp(x0, 534, k(tt, 0.1, 3));
    const late = now ? 0 : 17;
    const hit = (i: number) => peaks(16, i + 2, "hit");
    const beats = [0, 1, 2, 3, 4, 5, 6, 7];
    const on = beats.some((i) => { const d = rec - (x0 + i * step + late); return d >= 0 && d < 26 && tt < 3; });
    const red = "color-mix(in srgb, color-mix(in srgb, var(--daw-error) 74%, #000) var(--daw-clip-strong, 0%), color-mix(in srgb, var(--daw-error) 30%, #000))";
    return (
      <g>
        <Grid at={{ x: x0, bar: 250 }} />
        {beats.map((i) => <line key={i} x1={x0 + i * step} x2={x0 + i * step} y1={46} y2={BOTTOM} stroke={now ? D.meter : D.t2} strokeWidth={2} opacity={rec > x0 + i * step ? 1 : 0.25} />)}
        <g>
          <rect x={x0} y={64} width={Math.max(0, rec - x0)} height={140} fill={red} />
          <rect x={x0} y={64} width={Math.max(0, rec - x0)} height={BAND} fill={D.errorSolid} />
          {rec > 110 && <Label x={x0 + 12} y={80} size={14} weight={650} color={D.onError}>Take 1</Label>}
          {beats.map((i) => {
            const x = x0 + i * step + late;
            const shown = clamp((rec - x) / 40);
            if (shown <= 0) return null;
            const p = hit(i).slice(0, Math.max(2, Math.round(16 * shown)));
            return <path key={i} d={wavePath(p, x, 92, 40 * shown, 106)} fill="color-mix(in srgb, #fff var(--daw-clip-strong, 0%), color-mix(in srgb, var(--daw-error) 35%, #fff))" />;
          })}
          {/* the beat stays visible through the take */}
          {beats.map((i) => rec > x0 + i * step && <line key={i} x1={x0 + i * step} x2={x0 + i * step} y1={86} y2={204} stroke={now ? D.meter : "#fff"} strokeWidth={2} strokeDasharray={now ? undefined : "3 4"} />)}
        </g>
        {tt < 3.05 && <Head x={rec} />}
        <Out level={on ? 0.82 : 0.06} />
      </g>
    );
  },
};

/* ── 6. Edits while a loop plays ──────────────────────────────────── */
const rescheduleLive: Scene = {
  title: "Edits while a loop plays", dur: 7, still: 5.2, fit: true,
  draw: (t) => {
    const x0 = 110, x1 = 530;
    const loop = 3.5;
    const ph = lerp(x0, x1, ((t + 0.3) % loop) / loop);
    const muted = t > 1.5;
    const cut = 320;
    const gone = t > 4.3;
    const split = t > 3.5;
    const rows = [{ n: "Drums", s: 2 }, { n: "Bass", s: 0 }, { n: "Keys", s: 1 }];
    const yOf = (i: number) => 52 + i * 57;
    const c = path2(t, [[0, 200, 280], [1.3, 72, yOf(1) + 24], [1.9, 72, yOf(1) + 24], [3.3, cut, yOf(0) + 26], [3.7, cut, yOf(0) + 26], [4.2, cut + 70, yOf(0) + 30], [4.6, cut + 70, yOf(0) + 30], [5.2, cut + 60, 280]]);
    const click = [1.4, 3.4, 4.2].find((a) => within(t, a, a + 0.3));
    return (
      <g>
        <rect x={x0} y={20} width={x1 - x0} height={15} rx={4} fill={D.primary} />
        <Grid at={{ x: x0, bar: 105 }} y={40} h={178} right={x1 + 4} numbers={false} />
        {rows.map((r, i) => {
          const y = yOf(i);
          const off = i === 1 && muted;
          const silent = off || (i === 0 && gone && ph > cut);
          return (
            <g key={r.n}>
              <rect x={20} y={y} width={5} height={50} fill={paint(r.s).band} />
              <KeyText x={54} y={y + 9} w={36} h={32} on={off} down={i === 1 && within(t, 1.4, 1.6)}>M</KeyText>
              {i === 0 ? (
                <>
                  <Clip x={x0} y={y} w={split ? cut - x0 - 2 : x1 - x0} h={50} slot={r.s} name={r.n} wave="drum" seed={1} to={split ? 0.5 : 1} />
                  {!split ? null : gone ? <Hole x={cut + 2} y={y} w={x1 - cut - 2} h={50} /> : <Clip x={cut + 2} y={y} w={x1 - cut - 2} h={50} slot={r.s} name={r.n} wave="drum" seed={1} from={0.5} />}
                </>
              ) : (
                <Clip x={x0} y={y} w={x1 - x0} h={50} slot={r.s} name={r.n} wave={i === 1 ? undefined : "keys"} seed={i + 2} row={7} off={off ? 1 : 0}
                  notes={i === 1 ? [0, 1, 2, 3, 4, 5, 6].map((j) => ({ s: 6 + j * 59, l: j % 2 ? 30 : 50, r: [1, 0, 1, 2, 1, 0, 2][j] })) : undefined} />
              )}
              <Out x={550} y={y} h={50} n={5} level={silent ? 0 : beatLevel(t, i * 2)} />
            </g>
          );
        })}
        <Head x={ph} y={42} h={176} />
        <Cursor x={c.x} y={c.y} down={click ? k(t, click, click + 0.3) : 0} />
      </g>
    );
  },
};

/* ── 7. Through a channel, same level ─────────────────────────────── */
const channelLevel: Scene = {
  title: "Through a channel, same level", dur: 6, still: 4.4, split: 3, fit: true,
  draw: (t) => {
    const now = t >= 3;
    const lv = 0.7 + 0.05 * Math.sin(t * 8.5) + 0.03 * Math.sin(t * 21);
    const c = paint(4);
    const mx = 330, mw = 246, n = 16;
    const meter = (y: number, level: number) => Array.from({ length: n }, (_, i) => (
      <rect key={i} x={mx + (i * mw) / n} y={y} width={mw / n - 3} height={38} rx={2} fill={(i + 0.5) / n < level ? (i > 13 ? D.warn : D.meter) : D.raised} />
    ));
    const flow = (t * 60) % 24;
    const wire = (d: string) => (
      <g fill="none" strokeLinecap="round">
        <path d={d} stroke={c.band} strokeWidth={5} />
        <path d={d} stroke="#fff" strokeWidth={5} strokeDasharray="0.1 24" strokeDashoffset={-flow} />
      </g>
    );
    const y1 = 75, y2 = 175;
    const peakX = mx + mw * 0.78;
    return (
      <g>
        {wire(`M104 125C140 125 130 ${y1} 172 ${y1}H${mx - 12}`)}
        {wire(`M104 125C140 125 130 ${y2} 172 ${y2}H${mx - 12}`)}
        <rect x={24} y={100} width={92} height={50} fill={c.body} />
        <rect x={24} y={100} width={92} height={BAND} fill={c.band} />
        <Label x={34} y={116} size={14} weight={650} color="#12100e">Guitar</Label>
        <path d={wavePath(waveform(26, 6, "keys"), 28, 124, 84, 24)} fill={c.ink} />
        <rect x={190} y={y2 - 37} width={96} height={74} rx={8} fill={D.raised} />
        <rect x={204} y={y2 + 12} width={68} height={5} rx={2.5} fill={D.borderStrong} />
        <rect x={244} y={y2 + 4} width={14} height={21} rx={3} fill={D.t1} />
        <Label x={238} y={y2 - 12} size={14} weight={600} anchor="middle" color={D.t1}>Channel</Label>
        <Label x={mx} y={y1 - 28} size={14} weight={600} color={D.t2}>Straight to Master</Label>
        <Label x={mx} y={y2 - 28} size={14} weight={600} color={D.t2}>Through a channel</Label>
        {meter(y1 - 19, lv)}
        {meter(y2 - 19, now ? lv : lv * 0.62)}
        <line x1={peakX} x2={peakX} y1={y1 - 24} y2={y1 + 24} stroke={D.t1} strokeWidth={2.5} />
        <line x1={peakX} x2={peakX} y1={y2 - 24} y2={y2 + 24} stroke={now ? D.t1 : D.error} strokeWidth={2.5} strokeDasharray={now ? undefined : "4 4"} />
      </g>
    );
  },
};

/* The reverb is told apart from the sound itself by hue: amber on every clip body, 3.4:1 or better. */
const TAIL = "#ffd24d";

/* ── 8. A bounce keeps its sends ──────────────────────────────────── */
const bounceSends: Scene = {
  title: "A bounce keeps its reverb", dur: 7, still: 6.6, split: 3.5, fit: true,
  draw: (t) => {
    const now = t >= 3.5;
    const tt = now ? t - 3.5 : t;
    const x0 = 34, dry = 300, w = 500;
    const voice = waveform(150, 7, "keys");
    const p = Array.from({ length: 150 }, (_, i) => {
      const s = i / 150;
      const base = voice[i];
      return s < dry / w ? base : 0;
    });
    const wet = Array.from({ length: 150 }, (_, i) => {
      const s = (i / 150) * w;
      const r = 0.72 + 0.28 * Math.sin(i * 12.9898) * Math.sin(i * 4.1);
      return s < dry ? 0.3 * r * clamp(s / 60) : 0.62 * Math.exp(-(s - dry) / 78) * r;
    });
    const done = k(tt, 0.4, 2.9);
    const c = paint(6);
    const lane = (y: number, name: string, upTo: number, tail: boolean) => {
      const m = Math.max(2, Math.round(150 * upTo));
      const full = w * upTo;
      return (
        <g>
          <rect x={x0} y={y} width={full} height={88} fill={c.body} />
          <rect x={x0} y={y} width={full} height={BAND} fill={c.band} />
          {full > 150 && <Label x={x0 + 12} y={y + 16} size={14} weight={650} color="#12100e">{name}</Label>}
          {tail && <path d={wavePath(wet.slice(0, m), x0, y + 26, full, 58)} fill={TAIL} />}
          <path d={wavePath(p.slice(0, Math.min(m, 90)), x0, y + 26, Math.min(full, dry), 58)} fill={c.ink} />
        </g>
      );
    };
    const x = x0 + w * done;
    return (
      <g>
        <Grid at={{ x: x0, bar: 125 }} numbers={false} />
        {lane(26, "In the full mix", 1, true)}
        {lane(126, "Bounced", done, now)}
        {!now && done >= 1 && <Hole x={x0 + dry + 8} y={154} w={w - dry - 16} h={52} color={D.t2} />}
        {done < 1 && <Head x={x} />}
        <Out level={done < 1 ? (done * w < dry ? beatLevel(t) : now ? 0.6 * Math.exp(-(done * w - dry) / 90) : 0) : 0} />
      </g>
    );
  },
};

/* ── 9. Undo a route, refuse a loop ───────────────────────────────── */
const routingUndo: Scene = {
  title: "Undo a route, refuse a loop", dur: 7.4, still: 5.1, fit: true,
  draw: (t) => {
    const box = [{ x: 30, n: "Drums", s: 2 }, { x: 238, n: "Bus A", s: 1 }, { x: 446, n: "Bus B", s: 4 }];
    const y = 84, w = 124, h = 62, mid = y + h / 2;
    // the new cable from Drums to Bus A: plugged in, then undone
    const pull = t < 2.3 ? ek(t, 0.5, 1.3) : 1 - ek(t, 2.3, 2.7);
    const undo = within(t, 2.1, 2.5);
    // then a cable from Bus B back round to Drums: refused
    const loop = t < 4.9 ? ek(t, 3.3, 4.4) : 1 - ek(t, 5.6, 6.1);
    const refused = within(t, 4.4, 6.1);
    const end = { x: lerp(446 + 62, 30 + 62, loop), y: 146 + 62 * Math.sin(Math.PI * clamp(loop)) + 0 };
    const shake = refused && t < 4.9 ? Math.sin(t * 60) * 2.5 : 0;
    const c = path2(t, [[0, 158, 128], [0.5, 158, mid], [1.3, 238, mid], [1.9, 196, 168], [2.8, 440, 186], [3.3, 508, 148]]);
    const cur = t < 3.3 ? c : t < 5.2 ? end : { x: lerp(end.x, 200, 0), y: end.y };
    const plug = (px: number, py: number, color: string) => <circle cx={px} cy={py} r={7} fill={color} />;
    const loopPath = `M508 ${y + h}C508 ${lerp(y + h, 232, loop)} ${lerp(508, 440, loop)} ${lerp(y + h, 212, loop)} ${lerp(508, 300, loop)} ${lerp(y + h, 212, loop)}S${end.x} ${lerp(y + h, 226, loop)} ${end.x} ${y + h}`;
    return (
      <g>
        <path d={`M92 ${y}C92 26 508 26 508 ${y}`} fill="none" stroke={paint(2).band} strokeWidth={5} opacity={1 - 0.75 * pull} />
        <path d={`M362 ${mid}H446`} stroke={paint(1).band} strokeWidth={5} />
        {pull > 0.01 && <><path d={`M154 ${mid}H${lerp(154, 238, pull)}`} stroke={paint(2).band} strokeWidth={5} />{plug(lerp(154, 238, pull), mid, paint(2).band)}</>}
        {loop > 0.01 && <g transform={`translate(${shake} 0)`}><path d={loopPath} fill="none" stroke={refused ? D.error : paint(4).band} strokeWidth={5} strokeDasharray={refused ? "9 7" : undefined} />{plug(end.x, y + h + 3, refused ? D.error : paint(4).band)}</g>}
        {box.map((b) => (
          <g key={b.n}>
            <rect x={b.x} y={y} width={w} height={h} rx={8} fill={D.raised} />
            <path d={`M${b.x} ${y + 8}a8 8 0 0 1 8 -8h${w - 16}a8 8 0 0 1 8 8v2h-${w}z`} fill={paint(b.s).band} />
            <Label x={b.x + w / 2} y={y + 42} size={17} weight={650} anchor="middle" color={D.t1}>{b.n}</Label>
          </g>
        ))}
        {refused && (
          <g transform="translate(300 212)">
            <circle r={18} fill={D.errorSolid} />
            <path d="M-7 -7L7 7M7 -7L-7 7" stroke={D.onError} strokeWidth={4} strokeLinecap="round" />
          </g>
        )}
        <g opacity={t < 3.2 ? k(t, 1.5, 1.8) : 1 - k(t, 3.2, 3.4)}><KeyText x={252} y={178} w={96} h={36} on={undo} down={undo}>Ctrl + Z</KeyText></g>
        {t < 5.6 && <Cursor x={cur.x} y={t < 3.3 ? cur.y : y + h + 4} />}
      </g>
    );
  },
};

/* ── 10. Relink moved files ───────────────────────────────────────── */
const relink: Scene = {
  title: "Relink moved files", dur: 6.6, still: 1.4, fit: true,
  draw: (t) => {
    const press = 2.4;
    const found = [k(t, press + 0.3, press + 1), k(t, press + 0.65, press + 1.35)];
    const open = k(t, 0.3, 0.6) * (1 - k(t, press + 0.25, press + 0.5));
    const rows = [{ n: "Vocal", s: 3, x: 34, w: 440, y: 24, wave: "vox" as Shape }, { n: "Pad", s: 5, x: 134, w: 400, y: 90, wave: "pad" as Shape }];
    const c = path2(t, [[0, 400, 280], [0.8, 400, 280], [2.1, 486, 164], [2.8, 486, 164], [3.6, 420, 290]]);
    return (
      <g>
        <Grid at={{ x: 34, bar: 100 }} numbers={false} />
        {rows.map((r, i) => (
          <g key={r.n}>
            {found[i] < 1 && (
              <g>
                <Hole x={r.x} y={r.y} w={r.w} h={60} color={D.error} />
                <Label x={r.x + 14} y={r.y + 35} size={14} weight={600} color="var(--daw-error-text)">{`${r.n}.wav is missing`}</Label>
              </g>
            )}
            {found[i] > 0 && <Clip x={r.x} y={r.y} w={r.w * found[i]} h={60} slot={r.s} name={r.n} wave={r.wave} seed={i + 5} to={Math.max(0.05, found[i])} />}
          </g>
        ))}
        <Clip x={34} y={156} w={500} h={60} slot={2} name="Drums" wave="drum" seed={3} />
        <Out level={t > press + 1.4 ? beatLevel(t) : 0.32 + 0.06 * Math.sin(t * 8)} />
        {open > 0 && (
          <g opacity={open}>
            <rect x={296} y={46} width={232} height={146} rx={12} fill={D.raised} />
            <Label x={314} y={73} size={15} weight={650} color={D.t1}>2 files moved</Label>
            {["Vocal.wav", "Pad.wav"].map((n, i) => (
              <g key={n}>
                <rect x={314} y={84 + i * 24} width={196} height={21} rx={4} fill={D.panel} />
                <Label x={323} y={99 + i * 24} size={13} color={D.t1}>{n}</Label>
              </g>
            ))}
            <Key x={432} y={144} w={78} h={34} fill={D.primary} down={within(t, press - 0.1, press + 0.15)}>
              <Label x={471} y={166} size={14} weight={650} anchor="middle" color={D.onPrimary}>Relink</Label>
            </Key>
          </g>
        )}
        <Cursor x={c.x} y={c.y} down={within(t, press - 0.1, press + 0.25) ? k(t, press - 0.1, press + 0.25) : 0} />
      </g>
    );
  },
};

export const TINIES: Record<string, Scene> = {
  "v0.8.0-alpha:left-trimmed-midi-clips-now-play": leftTrim,
  "v0.8.0-alpha:automation-clips-a-stretch-of-a": automationClips,
  "v0.8.0-alpha:a-volume-curve-with-no-points": unityCurve,
  "v0.7.1-alpha:pressing-stop-once-now-returns-the": stopOnce,
  "v0.7.1-alpha:recorded-takes-now-land-on-the": takesOnGrid,
  "v0.7.1-alpha:splitting-clips-or-mutingunmuting-lanes-while": rescheduleLive,
  "v0.7.0-alpha:routing-audio-through-a-mixer-channel": channelLevel,
  "v0.7.0-alpha:solo-bouncing-a-track-now-includes": bounceSends,
  "v0.7.0-alpha:routing-changes-are-now-undoable-ctrlz": routingUndo,
  "v0.7.1-alpha:opening-a-project-with-moved-audio": relink,
};

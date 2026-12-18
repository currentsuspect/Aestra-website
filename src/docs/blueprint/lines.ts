import { useEffect, useState } from "react";

/* ── Linework from a capture, at the capture's own resolution ──
   Run once per capture in the browser, then used as a CSS mask filled with the theme's
   accent, so the drawing always follows the theme and the browser only ever scales a
   finished image. (An SVG filter on the <img> worked on the scaled pixels instead, which
   smeared small text into blobs.)

   Two passes over the luminance of a dark capture:
     ink    what is brighter than its surroundings: text, icons, strokes. Kept solid,
            so labels stay readable.
     edges  a thin gradient outline for the shapes themselves: panels, rows, clips,
            kept off the text so letters don't gain a rim.
   The mask is the stronger of the two. Geometry is the same in every theme variant, so
   the dark capture serves all of them. */

const cache = new Map<string, Promise<string>>();

const boxBlur = (src: Float32Array, w: number, h: number, r: number) => {
  const tmp = new Float32Array(w * h);
  const out = new Float32Array(w * h);
  const n = 2 * r + 1;
  for (let y = 0; y < h; y++) {
    const row = y * w;
    let acc = 0;
    for (let i = -r - 1; i < r; i++) acc += src[row + Math.min(w - 1, Math.max(0, i))];
    for (let x = 0; x < w; x++) {
      acc += src[row + Math.min(w - 1, x + r)] - src[row + Math.max(0, x - r - 1)];
      tmp[row + x] = acc / n;
    }
  }
  for (let x = 0; x < w; x++) {
    let acc = 0;
    for (let i = -r - 1; i < r; i++) acc += tmp[Math.min(h - 1, Math.max(0, i)) * w + x];
    for (let y = 0; y < h; y++) {
      acc += tmp[Math.min(h - 1, y + r) * w + x] - tmp[Math.max(0, y - r - 1) * w + x];
      out[y * w + x] = acc / n;
    }
  }
  return out;
};

const drawLines = (url: string): Promise<string> =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = "async";
    img.onerror = () => reject(new Error(`Could not load ${url}`));
    img.onload = () => {
      const w = img.naturalWidth, h = img.naturalHeight;
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return reject(new Error("No 2D canvas"));
      ctx.drawImage(img, 0, 0);
      const px = ctx.getImageData(0, 0, w, h);
      const d = px.data;

      const lum = new Float32Array(w * h);
      for (let i = 0, j = 0; j < lum.length; i += 4, j++) lum[j] = (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2]) / 255;
      const blur = boxBlur(boxBlur(lum, w, h, 3), w, h, 3);

      const ink = new Float32Array(w * h);
      for (let j = 0; j < ink.length; j++) ink[j] = Math.min(1, Math.max(0, (lum[j] - blur[j] - 0.02) * 6));
      // Outlines stay off text, so letters keep their own shape instead of gaining a rim.
      const near = boxBlur(ink, w, h, 3);

      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const j = y * w + x;
          const gx = x > 0 && x < w - 1 ? lum[j + 1] - lum[j - 1] : 0;
          const gy = y > 0 && y < h - 1 ? lum[j + w] - lum[j - w] : 0;
          const edge = Math.min(1, Math.max(0, (Math.hypot(gx, gy) - 0.09) * 3.2)) * 0.38 * Math.max(0, 1 - 3 * near[j]);
          const a = Math.max(ink[j], edge);
          const i = j * 4;
          d[i] = d[i + 1] = d[i + 2] = 255;
          d[i + 3] = Math.round(a * 255);
        }
      }
      ctx.putImageData(px, 0, 0);
      canvas.toBlob((blob) => (blob ? resolve(URL.createObjectURL(blob)) : reject(new Error("toBlob failed"))), "image/png");
    };
    img.src = url;
  });

/** The capture's linework as a mask image (object URL): null while it's drawn, "failed"
    if the browser couldn't read the capture's pixels. */
export const useLineMask = (url: string) => {
  const [mask, setMask] = useState<string | null>(null);
  useEffect(() => {
    let live = true;
    let job = cache.get(url);
    if (!job) {
      job = drawLines(url);
      cache.set(url, job);
      job.catch(() => cache.delete(url));
    }
    job.then((m) => live && setMask(m)).catch(() => live && setMask("failed"));
    return () => { live = false; };
  }, [url]);
  return mask;
};

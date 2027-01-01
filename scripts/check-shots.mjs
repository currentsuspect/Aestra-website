#!/usr/bin/env node
// Every shipped screenshot ships as PNG/JPG (the fallback) plus a WebP sibling
// (what browsers actually download, about a third of the size). The <picture>
// elements point at the .webp, and a <picture> source does not fall back to
// the <img> when it 404s, so a missing sibling would be a broken image.
//
//   node scripts/check-shots.mjs          check
//   node scripts/check-shots.mjs --write  make the missing WebPs (needs ImageMagick)
import { readdirSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { execFileSync } from "node:child_process";

const PUBLIC = new URL("../public/", import.meta.url).pathname;
const DIRS = ["changelog", "sessions", "plugins", "about", "docs-guide"].map((d) => join(PUBLIC, d));
const write = process.argv.includes("--write");

const shots = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(png|jpe?g)$/i.test(name)) shots.push(p);
  }
};
for (const dir of DIRS) if (existsSync(dir)) walk(dir);

const webpOf = (p) => p.replace(/\.(png|jpe?g)$/i, ".webp");
const missing = shots.filter((p) => !existsSync(webpOf(p)));
if (missing.length && write) {
  for (const p of missing) {
    execFileSync("magick", [p, "-quality", "82", "-define", "webp:method=6", "-define", "webp:sns-strength=70", webpOf(p)]);
    console.log(`wrote ${webpOf(p).replace(PUBLIC, "public/")}`);
  }
  process.exit(0);
}
if (missing.length) {
  console.error(`check-shots: ${missing.length} screenshot(s) have no .webp sibling:`);
  for (const p of missing) console.error(`  ${p.replace(PUBLIC, "public/")}`);
  console.error("Run: node scripts/check-shots.mjs --write");
  process.exit(1);
}
console.log(`check-shots: ${shots.length} screenshots, all have a WebP`);

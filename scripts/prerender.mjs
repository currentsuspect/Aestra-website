import { createServer } from "node:http";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { extname, join, resolve, sep } from "node:path";
import process from "node:process";
import { execFileSync } from "node:child_process";

import chromium from "@sparticuz/chromium";
import puppeteer from "puppeteer-core";

const DIST_DIR = resolve("dist");
const CANONICAL_ORIGIN = "https://www.aestra.studio";
const CONTENT_TIMEOUT_MS = 60_000;

const routes = [
  { path: "/", output: "index.html", threshold: 500 },
  { path: "/features", output: "features/index.html", threshold: 500 },
  { path: "/pricing", output: "pricing/index.html", threshold: 500 },
  { path: "/changelog", output: "changelog/index.html", threshold: 3_000 },
  { path: "/docs", output: "docs/index.html", threshold: 500 },
  { path: "/download", output: "download/index.html", threshold: 500 },
  { path: "/plugins", output: "plugins/index.html", threshold: 500 },
  { path: "/privacy", output: "privacy/index.html", threshold: 500 },
  { path: "/terms", output: "terms/index.html", threshold: 500 },
  { path: "/about", output: "about/index.html", threshold: 500 },
  { path: "/roadmap", output: "roadmap/index.html", threshold: 500 },
  { path: "/recovery", output: "recovery/index.html", threshold: 500 },
  { path: "/donate", output: "donate/index.html", threshold: 500 },
  { path: "/404", output: "404/index.html", threshold: 500 },
];

/* The guide's pages, from the same list the site reads (src/docs/guide/pages.json). */
const guide = JSON.parse(await readFile("src/docs/guide/pages.json", "utf8")).groups
  .flatMap((group) => group.pages)
  .filter((page) => page.written)
  .map((page) => page.slug);
routes.push(...guide.map((slug) => ({ path: `/docs/${slug}`, output: `docs/${slug}/index.html`, threshold: 1_500 })));

const excludedRoutes = ["/login", "/account"];

/* Where each indexable route's content comes from, for its sitemap lastmod. */
const ROUTE_SOURCES = {
  "/": ["src/pages/Home.tsx", "src/components/mock", "index.html"],
  "/features": ["src/pages/Features.tsx", "src/features"],
  "/pricing": ["src/pages/Pricing.tsx"],
  "/changelog": ["src/pages/Changelog.tsx", "src/content/changelog"],
  "/docs": ["src/pages/Docs.tsx", "src/docs/guide"],
  ...Object.fromEntries(guide.map((slug) => [`/docs/${slug}`, [`src/docs/guide/content/${slug}.ts`]])),
  "/download": ["src/pages/Downloads.tsx"],
  "/plugins": ["src/pages/Plugins.tsx", "public/plugins"],
  "/privacy": ["src/pages/Privacy.tsx"],
  "/terms": ["src/pages/Terms.tsx"],
  "/about": ["src/pages/About.tsx"],
  "/roadmap": ["src/pages/Roadmap.tsx"],
  "/recovery": ["src/pages/Recovery.tsx"],
  "/donate": ["src/pages/Donate.tsx"],
};

const git = (...args) => {
  try {
    return execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return "";
  }
};

/* A lastmod is only worth sending when it is true. A shallow clone (as on
   some CI) dates every file to the tip commit, so there we omit it rather
   than tell crawlers everything changed today. */
const REPO_URL = "https://github.com/currentsuspect/Aestra-website.git";
let historyChecked = false;
const ensureHistory = () => {
  if (historyChecked) return;
  historyChecked = true;
  if (git("rev-parse", "--is-shallow-repository") !== "true") return;
  // Hosted builds clone shallow. Commit and tree history is enough for
  // `git log -- path`, so fetch that without file contents.
  try {
    execFileSync("git", ["fetch", "--quiet", "--unshallow", "--filter=blob:none", REPO_URL], {
      stdio: "ignore",
      timeout: 60_000,
    });
  } catch {
    /* no network or no git: lastmod is omitted below */
  }
};

const lastModified = (route) => {
  ensureHistory();
  if (git("rev-parse", "--is-shallow-repository") !== "false") return null;
  const date = git("log", "-1", "--format=%cI", "--", ...(ROUTE_SOURCES[route] ?? []));
  return date ? date.slice(0, 10) : null;
};

const xmlEscape = (v) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* The sitemap is written from the pages that were actually prerendered, so
   it cannot list a route that does not exist or miss one that does. Images
   are the same-origin raster images each page really shows. */
const writeSitemap = async (snapshots) => {
  const entries = snapshots
    .filter(({ path, head }) => path !== "/404" && !/noindex/.test(head.robots))
    .map(({ path, html }) => {
      const images = [...new Set(
        [...html.matchAll(/<img[^>]+src="(\/[^"]+\.(?:png|jpe?g|webp))"/g)]
          .map((m) => m[1])
          .filter((src) => src !== "/logo.png"),
      )];
      const lastmod = lastModified(path);
      return [
        "  <url>",
        `    <loc>${xmlEscape(canonicalFor(path))}</loc>`,
        ...(lastmod ? [`    <lastmod>${lastmod}</lastmod>`] : []),
        ...images.map((src) => `    <image:image><image:loc>${xmlEscape(CANONICAL_ORIGIN + src)}</image:loc></image:image>`),
        "  </url>",
      ].join("\n");
    });
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...entries,
    "</urlset>",
    "",
  ].join("\n");
  await writeFile(join(DIST_DIR, "sitemap.xml"), xml);
  console.log(`sitemap: ${entries.length} URLs`);
};

const launchBrowser = async () =>
  puppeteer.launch({
    args: await puppeteer.defaultArgs({
      args: chromium.args,
      headless: "shell",
    }),
    defaultViewport: chromium.defaultViewport,
    executablePath: await chromium.executablePath(),
    headless: "shell",
  });

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".mp4": "video/mp4",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
};

const normalizedTextLength = (html) => {
  const body = html.match(/<body[^>]*>(.*)<\/body>/s)?.[1] ?? "";
  const withoutCode = body.replace(/<(script|style)[^>]*>.*?<\/\1>/gs, " ");
  const withoutTags = withoutCode.replace(/<[^>]+>/g, " ");
  return withoutTags.split(/\s+/).filter(Boolean).join(" ").length;
};

const canonicalFor = (path) =>
  `${CANONICAL_ORIGIN}${path === "/" ? "/" : path}`;

const serveDist = async () => {
  const fallback = await readFile(join(DIST_DIR, "index.html"));
  const server = createServer(async (request, response) => {
    try {
      const pathname = decodeURIComponent(
        new URL(request.url ?? "/", "http://localhost").pathname,
      );
      const candidate = resolve(DIST_DIR, `.${pathname}`);
      const insideDist =
        candidate === DIST_DIR || candidate.startsWith(`${DIST_DIR}${sep}`);

      if (insideDist) {
        const staticCandidate = extname(candidate)
          ? candidate
          : join(candidate, "index.html");
        try {
          const body = await readFile(staticCandidate);
          response.writeHead(200, {
            "Content-Type":
              mimeTypes[extname(staticCandidate)] ?? "application/octet-stream",
          });
          response.end(body);
          return;
        } catch (error) {
          if (error?.code !== "ENOENT") throw error;
        }
      }

      response.writeHead(200, { "Content-Type": mimeTypes[".html"] });
      response.end(fallback);
    } catch (error) {
      response.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      response.end(String(error));
    }
  });

  await new Promise((resolveListen, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolveListen);
  });

  const address = server.address();
  if (!address || typeof address === "string") {
    server.close();
    throw new Error("Prerender server did not expose a TCP port");
  }

  return {
    origin: `http://127.0.0.1:${address.port}`,
    close: () => new Promise((resolveClose, reject) => {
      server.close((error) => error ? reject(error) : resolveClose());
    }),
  };
};

const assertHead = async (page, route) => {
  const head = await page.evaluate(() => ({
    title: document.title,
    description:
      document.querySelector('meta[name="description"]')?.getAttribute("content") ?? "",
    canonical:
      document.querySelector('link[rel="canonical"]')?.getAttribute("href") ?? "",
    ogTitle:
      document.querySelector('meta[property="og:title"]')?.getAttribute("content") ?? "",
    ogDescription:
      document.querySelector('meta[property="og:description"]')?.getAttribute("content") ?? "",
    ogUrl:
      document.querySelector('meta[property="og:url"]')?.getAttribute("content") ?? "",
    robots:
      document.querySelector('meta[name="robots"]')?.getAttribute("content") ?? "",
  }));

  const expectedCanonical = canonicalFor(route.path);
  if (
    !head.title ||
    !head.description ||
    head.canonical !== expectedCanonical ||
    head.ogTitle !== head.title ||
    head.ogDescription !== head.description ||
    head.ogUrl !== expectedCanonical
  ) {
    throw new Error(
      `${route.path}: invalid route head ${JSON.stringify(head)}`,
    );
  }

  // The homepage title must lead with the name (it may go on to say what Aestra is: "Aestra: a free DAW for ...").
  if (route.path === "/" && !head.title.startsWith("Aestra")) {
    throw new Error("/: homepage title lost the required \"Aestra\" title");
  }

  if (route.path === "/404" && head.robots !== "noindex, nofollow") {
    throw new Error(`/404: expected noindex, nofollow, got "${head.robots}"`);
  }

  return head;
};

/* Three rows (Windows, Linux, Source) since macOS was cut. Windows and Linux
   link to their installers on update.aestra.studio, also in the static HTML.
   A page that silently loses its actions should fail the build. */
const DOWNLOAD_ANCHOR_COUNT = 3;
const DOWNLOAD_CTA_LABELS = ["Download for Windows", "Download for Linux", "View source"];

const assertDownloadAnchors = async (page) => {
  const actions = await page.evaluate((labels) =>
    [...document.querySelectorAll("a")].flatMap((anchor) => {
      const text = anchor.textContent?.replace(/\s+/g, " ").trim() ?? "";
      if (!labels.some((label) => text.includes(label))) {
        return [];
      }
      return [{ text, href: anchor.getAttribute("href") ?? "" }];
    }),
  DOWNLOAD_CTA_LABELS);

  if (actions.length !== DOWNLOAD_ANCHOR_COUNT) {
    throw new Error(
      `/download: expected ${DOWNLOAD_ANCHOR_COUNT} download anchors, found ${actions.length}`,
    );
  }

  for (const action of actions) {
    let url;
    try {
      url = new URL(action.href, CANONICAL_ORIGIN);
    } catch {
      throw new Error(`/download: invalid href for "${action.text}": ${action.href}`);
    }
    if (!["http:", "https:"].includes(url.protocol)) {
      throw new Error(`/download: unresolvable href for "${action.text}": ${action.href}`);
    }
  }
};

const assertVisualGeometry = async (page, route) => {
  const result = await page.evaluate(() => {
    return {
      turntable: document.querySelectorAll(".tt-wrap").length,
      finale: document.querySelectorAll("#end").length,
      tracks: ["a1", "a2", "b1", "b2", "c1", "c2"].filter((id) => document.getElementById(id)?.querySelector("h3")).length,
    };
  });

  // /features is the inside of a record: a turntable hero, six tracks, a finale, and a turntable outro,
  // each with its copy in the prerendered HTML (the demos hydrate on top of it).
  if (route.path === "/features" && (result.turntable !== 2 || result.finale !== 1 || result.tracks !== 6)) {
    throw new Error(`${route.path}: expected 2 turntables (hero and outro), the finale and 6 tracks, found ${result.turntable}, ${result.finale} and ${result.tracks}`);
  }
};

const prerender = async () => {
  const server = await serveDist();
  let browser;
  const snapshots = [];

  try {
    browser = await launchBrowser();
    for (const route of routes) {
      const page = await browser.newPage();
      const errors = [];
      page.on("console", (message) => {
        const ignoredBrowserPolicyNotice =
          /frame-ancestors.*ignored|X-Frame-Options may only be set via an HTTP header/i;
        if (
          message.type() === "error" &&
          !ignoredBrowserPolicyNotice.test(message.text())
        ) {
          errors.push(`${message.type()}: ${message.text()}`);
        }
      });
      page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));

      try {
        await page.setUserAgent("Aestra-Prerender/1.0");
        await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 1 });
        await page.goto(`${server.origin}${route.path}`, {
          waitUntil: "networkidle0",
          timeout: CONTENT_TIMEOUT_MS,
        });
        await page.waitForFunction(
          (minimum) => {
            const content = document.querySelector("#main-content");
            const text = content?.textContent?.replace(/\s+/g, " ").trim() ?? "";
            return text.length >= minimum;
          },
          { timeout: CONTENT_TIMEOUT_MS },
          route.threshold,
        );

        const head = await assertHead(page, route);
        if (route.path === "/download") await assertDownloadAnchors(page);
        await assertVisualGeometry(page, route);

        // The prerender browser's color preference is a build-machine detail,
        // not a user preference. Leaving its data-theme attribute in the
        // snapshot would force every visitor into that theme before React
        // starts. The inline bootstrap restores a saved or OS-level choice
        // when the static document is parsed in the visitor's browser.
        await page.evaluate(() => {
          document.documentElement.removeAttribute("data-theme");
        });

        const html = await page.content();
        if (/<html[^>]*\sdata-theme=/i.test(html)) {
          throw new Error(`${route.path}: prerender leaked a build-time theme`);
        }
        const textLength = normalizedTextLength(html);
        if (textLength < route.threshold) {
          throw new Error(
            `${route.path}: raw HTML contains ${textLength} visible-text characters; requires ${route.threshold}`,
          );
        }

        if (route.path === "/changelog") {
          const required = [
            "coherence milestone",
            "Routing audio through a mixer channel",
            "Piano Roll harmony choices",
            "Soloing a track now silences",
            "The Piano Roll view no longer follows",
          ];
          for (const substring of required) {
            if (!html.includes(substring)) {
              throw new Error(`/changelog: missing required substring "${substring}"`);
            }
          }
        }

        if (errors.length > 0) {
          throw new Error(`${route.path}: browser runtime error(s): ${errors.join(" | ")}`);
        }

        snapshots.push({ ...route, html, textLength, head, errors });
        console.log(`prerender ${route.path}: ${textLength} characters`);
      } catch (error) {
        const diagnostic = await page.evaluate(() => {
          const content = document.querySelector("#main-content");
          return {
            mainTextLength:
              content?.textContent?.replace(/\s+/g, " ").trim().length ?? 0,
            rootHTMLLength: document.querySelector("#root")?.innerHTML.length ?? 0,
          };
        }).catch(() => ({ mainTextLength: 0, rootHTMLLength: 0 }));
        throw new Error(
          `${route.path}: ${error?.message ?? error}; diagnostics=${JSON.stringify(diagnostic)}; browser=${JSON.stringify(errors)}`,
          { cause: error },
        );
      } finally {
        await page.close();
      }
    }

    const titles = new Set(snapshots.map(({ head }) => head.title));
    const descriptions = new Set(snapshots.map(({ head }) => head.description));
    if (titles.size !== snapshots.length || descriptions.size !== snapshots.length) {
      throw new Error("Route titles and descriptions must be unique");
    }

    // Every link into the docs has to land: on a page that was built, and on a section that is in it.
    const built = new Map(snapshots.map(({ path, html }) => [path, html]));
    for (const { path, html } of snapshots) {
      for (const [, to, id] of html.matchAll(/href="(\/docs(?:\/[^"#]*)?)(?:#([^"]+))?"/g)) {
        if (!built.has(to)) throw new Error(`${path}: links to ${to}, which is not a page`);
        if (id && !built.get(to).includes(`id="${id}"`)) throw new Error(`${path}: links to ${to}#${id}, which is not there`);
      }
    }

    for (const route of excludedRoutes) {
      if (snapshots.some((snapshot) => snapshot.path === route)) {
        throw new Error(`${route}: excluded SPA route was unexpectedly prerendered`);
      }
    }

    // Do not create any route file until every in-memory snapshot has passed.
    for (const snapshot of snapshots) {
      const outputPath = join(DIST_DIR, snapshot.output);
      await mkdir(resolve(outputPath, ".."), { recursive: true });
      await writeFile(outputPath, snapshot.html);
    }

    // Vercel recognizes a root-level 404.html and serves it with an actual
    // 404 status when no static route matches. Keep /404 itself available too.
    const notFoundSnapshot = snapshots.find(({ path }) => path === "/404");
    if (!notFoundSnapshot) throw new Error("Missing /404 snapshot");
    await writeFile(join(DIST_DIR, "404.html"), notFoundSnapshot.html);

    return snapshots;
  } finally {
    if (browser) await browser.close();
    await server.close();
  }
};

const hydrationWarningPattern =
  /hydration|hydrating|did not match|error-decoder\.html\?invariant=(418|423|425)/i;

const assertHydration = async (snapshots) => {
  const server = await serveDist();
  let browser;

  try {
    browser = await launchBrowser();
    for (const snapshot of snapshots) {
      const page = await browser.newPage();
      const warnings = [];
      page.on("console", (message) => {
        if (hydrationWarningPattern.test(message.text())) {
          warnings.push(`${message.type()}: ${message.text()}`);
        }
      });
      page.on("pageerror", (error) => {
        if (hydrationWarningPattern.test(error.message)) {
          warnings.push(`pageerror: ${error.message}`);
        }
      });

      try {
        await page.setUserAgent("Aestra-Prerender/1.0");
        await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 1 });
        await page.goto(`${server.origin}${snapshot.path}`, {
          waitUntil: "networkidle0",
          timeout: CONTENT_TIMEOUT_MS,
        });
        await page.waitForFunction(
          (minimum) => {
            const content = document.querySelector("#main-content");
            const text = content?.textContent?.replace(/\s+/g, " ").trim() ?? "";
            return text.length >= minimum;
          },
          { timeout: CONTENT_TIMEOUT_MS },
          snapshot.threshold,
        );
      } finally {
        await page.close();
      }

      if (warnings.length > 0) {
        throw new Error(
          `${snapshot.path}: hydration emitted ${warnings.length} warning(s): ${warnings.join(" | ")}`,
        );
      }
      console.log(`client ${snapshot.path}: 0 hydration warnings`);
    }
  } finally {
    if (browser) await browser.close();
    await server.close();
  }
};

try {
  const snapshots = await prerender();
  await assertHydration(snapshots);
  await writeSitemap(snapshots);
} catch (error) {
  console.error(`Prerender failed: ${error?.stack ?? error}`);
  process.exitCode = 1;
}

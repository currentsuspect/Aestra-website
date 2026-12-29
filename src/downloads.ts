// The beta's download links, version and size, and the donate link, asked from /api/launch once per visit and shared
// by every page that shows them. Until the server answers (and in the pre-rendered page) the links are the standing
// addresses in shared/downloads.ts, so a download button is never dead and never says the installer is missing by
// mistake; the server's answer then has the last word.
import { useSyncExternalStore } from "react";
import { DOWNLOAD_HOST, downloadUrl, type Downloads } from "../shared/downloads";
import { sourceWord, withSource } from "../shared/source";
import { donateUrl } from "../shared/donate";

type State = { downloads: Downloads; donate: string | null };

// Read once, when the page opens, before moving around the site changes the address. The pre-rendered page has none.
const source = typeof window === "undefined" ? "" : sourceWord(window.location.search, document.referrer);
const labelled = (d: Downloads): Downloads => ({
  ...d,
  windows: withSource(d.windows, source, DOWNLOAD_HOST),
  linux: withSource(d.linux, source, DOWNLOAD_HOST),
});

let state: State = {
  downloads: { windows: downloadUrl("windows"), linux: downloadUrl("linux"), version: null, sizeMb: null },
  donate: null,
};
const listeners = new Set<() => void>();
const RETRY_MS = 5000;
const MAX_TRIES = 60;
let asked = false;

/** Ask the server; while a platform has no build up, ask again every few seconds for five minutes. */
async function ask(tries = 1) {
  let settled = false;
  try {
    const res = await fetch("/api/launch", { cache: "no-store" });
    if (res.ok) {
      const body = await res.json() as { downloads: Downloads | null; donate?: string | null };
      state = {
        downloads: labelled(body.downloads ?? { windows: null, linux: null, version: null, sizeMb: null }),
        donate: donateUrl(body.donate), // checked again here: only a Paystack Payment Page link is ever shown
      };
      listeners.forEach((l) => l());
      settled = Boolean(state.downloads.windows && state.downloads.linux);
    }
  } catch {
    /* offline, or local dev without functions: the standing addresses stay */
  }
  if (!settled && tries < MAX_TRIES) window.setTimeout(() => void ask(tries + 1), RETRY_MS);
}

function subscribe(l: () => void) {
  listeners.add(l);
  if (!asked) {
    asked = true;
    // After the first render, so the page still matches its pre-rendered copy.
    if (source) queueMicrotask(() => { state = { ...state, downloads: labelled(state.downloads) }; listeners.forEach((each) => each()); });
    void ask();
  }
  return () => { listeners.delete(l); };
}

const snapshot = () => state;
export const useDownloads = () => useSyncExternalStore(subscribe, snapshot, snapshot);

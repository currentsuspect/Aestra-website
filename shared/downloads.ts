/** Where the beta's installers are served from (Cloudflare). */
export const DOWNLOAD_HOST = "https://update.aestra.studio";

export type Platform = "windows" | "linux";

/** Always redirects to the newest published installer, so a new build needs no change here. */
export const downloadUrl = (platform: Platform) => `${DOWNLOAD_HOST}/download/${platform}`;

/** What /api/launch says about the downloads: a link is null while that platform has no published build. */
export type Downloads = { windows: string | null; linux: string | null; version: string | null; sizeMb: string | null };

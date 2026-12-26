// Donations go through a Paystack Payment Page: Paystack hosts the card and M-Pesa form, so the site loads no payment
// script, holds no key and needs no change to its Content-Security-Policy. The page's link is set in Vercel as
// PAYSTACK_DONATE_URL and reaches the browser through /api/launch, so it can be set or changed without a rebuild.
//
// Only a Paystack Payment Page link is accepted. Anything else (a typo, another site) is treated as "not set", and the
// donate page says donations aren't open yet rather than sending people somewhere unexpected.

const PAYSTACK_HOSTS = new Set(["paystack.shop", "paystack.com"]);

/** The Paystack Payment Page link, or null when it is missing or isn't one. */
export function donateUrl(raw: string | null | undefined): string | null {
  const value = raw?.trim();
  if (!value || value.length > 200) return null;
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" || url.username || url.password || url.port) return null;
  if (!PAYSTACK_HOSTS.has(url.hostname)) return null;
  if (!/^\/pay\/[A-Za-z0-9_-]{1,80}\/?$/.test(url.pathname)) return null;
  return `https://${url.hostname}${url.pathname}`;
}

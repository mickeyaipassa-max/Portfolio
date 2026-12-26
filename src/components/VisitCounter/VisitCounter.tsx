"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

/** Site token of mickeyaipassa.nl in Cloudflare Web Analytics. Not a secret: it is in the page. */
const TOKEN = "d6aa8d14d8434c798a088307a7cdc670";

/**
 * Counts page views with Cloudflare Web Analytics, which stores nothing on the
 * visitor's device: no cookies, so no cookie notice. It follows navigation
 * between pages by itself. The library shows its previews in iframes, each of
 * which would count as a visit, so it is left out.
 */
export function VisitCounter() {
  const pathname = usePathname();
  if (process.env.NODE_ENV !== "production" || pathname.startsWith("/library")) return null;

  return (
    <Script
      id="visit-counter"
      type="module"
      src="https://static.cloudflareinsights.com/beacon.min.js"
      data-cf-beacon={JSON.stringify({ token: TOKEN })}
    />
  );
}

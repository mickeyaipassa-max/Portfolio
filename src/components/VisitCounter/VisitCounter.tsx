"use client";

import { useEffect, useSyncExternalStore } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";

/** Site token of mickeyaipassa.nl in Cloudflare Web Analytics. Not a secret: it is in the page. */
const TOKEN = "d6aa8d14d8434c798a088307a7cdc670";

/** Opening the site once with ?niet-meten stops counting this browser, ?wel-meten starts it again. */
const STOP = "niet-meten";
const START = "wel-meten";
const STORAGE_KEY = "niet-meten";

/** What the address asks for, or null when it asks for nothing. */
function requestedCounting(): boolean | null {
  const params = new URLSearchParams(window.location.search);
  if (params.has(STOP)) return false;
  if (params.has(START)) return true;
  return null;
}

function isCounted(): boolean {
  const requested = requestedCounting();
  if (requested !== null) return requested;
  try {
    return localStorage.getItem(STORAGE_KEY) === null;
  } catch {
    return true; // Storage is blocked, so no choice can have been kept.
  }
}

const subscribe = () => () => {};

/**
 * Counts page views with Cloudflare Web Analytics, which stores nothing on the
 * visitor's device: no cookies, so no cookie notice. It follows navigation
 * between pages by itself. The library shows its previews in iframes, each of
 * which would count as a visit, so it is left out.
 *
 * Only a browser that opened the ?niet-meten link keeps something: that choice.
 */
export function VisitCounter() {
  const pathname = usePathname();
  // The server cannot know the choice, so the script waits for the browser.
  const counted = useSyncExternalStore(subscribe, isCounted, () => false);

  useEffect(() => {
    const requested = requestedCounting();
    if (requested === null) return;
    try {
      if (requested) localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Storage is blocked: the choice holds for this page only.
    }
  }, []);

  if (!counted || process.env.NODE_ENV !== "production" || pathname.startsWith("/library")) return null;

  return (
    <Script
      id="visit-counter"
      type="module"
      src="https://static.cloudflareinsights.com/beacon.min.js"
      data-cf-beacon={JSON.stringify({ token: TOKEN })}
    />
  );
}

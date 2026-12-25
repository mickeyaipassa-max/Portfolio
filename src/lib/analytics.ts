/**
 * Measurement ID of the Google Analytics property for this site ("G-…").
 * Empty: nothing is measured and visitors get no cookie notice.
 */
export const GA_ID: string = "G-8NFQ17PDB4";

export type Consent = "granted" | "denied";

const KEY = "analytics-consent";
const CHANGED = "analytics-consent-changed";

/** Used when the browser blocks storage: the choice then lasts for this visit. */
let fallback: Consent | null = null;

export function readConsent(): Consent | null {
  try {
    const value = localStorage.getItem(KEY);
    return value === "granted" || value === "denied" ? value : fallback;
  } catch {
    return fallback;
  }
}

/** Pass null to ask again. */
export function saveConsent(consent: Consent | null) {
  fallback = consent;
  // Undoes an earlier stopMeasuring() on this same page.
  if (consent === "granted") setDisabled(false);
  try {
    if (consent) localStorage.setItem(KEY, consent);
    else localStorage.removeItem(KEY);
  } catch {
    // Storage is blocked; the fallback above does the work.
  }
  window.dispatchEvent(new Event(CHANGED));
}

export function onConsentChange(callback: () => void) {
  window.addEventListener(CHANGED, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CHANGED, callback);
    window.removeEventListener("storage", callback);
  };
}

/** The switch Google Analytics itself looks at before it sends anything. */
function setDisabled(disabled: boolean) {
  (window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = disabled;
}

/** Stops measuring at once and removes the cookies Google Analytics has set. */
export function stopMeasuring() {
  setDisabled(true);
  const domain = location.hostname.replace(/^www\./, "");
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!name.startsWith("_ga")) continue;
    document.cookie = `${name}=; max-age=0; path=/`;
    document.cookie = `${name}=; max-age=0; path=/; domain=.${domain}`;
  }
}

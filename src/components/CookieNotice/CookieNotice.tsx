"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { Button } from "@/components/Button/Button";
import { Glass } from "@/components/Glass/Glass";
import { GA_ID, onConsentChange, readConsent, saveConsent, stopMeasuring } from "@/lib/analytics";
import styles from "./CookieNotice.module.css";

/**
 * Asks once whether the visit may be counted. Google Analytics is only
 * requested after a yes; until then nothing goes to Google.
 */
export function CookieNotice() {
  const pathname = usePathname();
  // On the server the answer is unknown: render nothing.
  const consent = useSyncExternalStore(onConsentChange, readConsent, () => "unknown" as const);

  if (!GA_ID || consent === "unknown" || pathname.startsWith("/library")) return null;

  if (consent === "granted") {
    return (
      <>
        <Script id="ga-setup">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}',{allow_google_signals:false,allow_ad_personalization_signals:false});`}
        </Script>
        <Script id="ga" src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
      </>
    );
  }

  if (consent === "denied") return null;

  return (
    <section aria-label="Cookies" className={styles.notice}>
      <Glass layers={0} className={styles.card}>
        <div className={styles.text}>
          <h2 className={styles.title}>May I count your visit?</h2>
          <p>
            I use Google Analytics to see how many people visit and which pages they view. It places
            cookies, only if you say yes. No ads.
          </p>
        </div>
        {/* Both answers look the same on purpose: saying no is as easy as saying yes. */}
        <div className={styles.buttons}>
          <Button
            type="secondary"
            size="s"
            onClick={() => {
              stopMeasuring();
              saveConsent("denied");
            }}
          >
            No, thanks
          </Button>
          <Button type="secondary" size="s" onClick={() => saveConsent("granted")}>
            Yes, that’s fine
          </Button>
        </div>
      </Glass>
    </section>
  );
}

/** In the footer: lets visitors change their answer. */
export function CookieSettings({ className }: { className?: string }) {
  if (!GA_ID) return null;
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        stopMeasuring();
        saveConsent(null);
      }}
    >
      Cookie settings
    </button>
  );
}

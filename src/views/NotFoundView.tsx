import { Button } from "@/components/Button/Button";
import { Footer } from "@/components/Footer/Footer";
import { Accent, Headline } from "@/components/Headline/Headline";
import { Navigation } from "@/components/Navigation/Navigation";
import { pathTo, type Lang } from "@/lib/i18n";
import styles from "./NotFoundView.module.css";

const TEXT: Record<Lang, { title: string; accent: string; body: string; home: string }> = {
  en: { title: "Page not", accent: "found", body: "This address does not exist, or no longer does.", home: "Go to the homepage" },
  nl: { title: "Pagina niet", accent: "gevonden", body: "Dit adres bestaat niet, of niet meer.", home: "Naar de homepage" },
};

export function NotFoundView({ lang }: { lang: Lang }) {
  const text = TEXT[lang];
  return (
    <>
      <Navigation lang={lang} page="home" />
      <div className={`grid-container ${styles.message}`}>
        <Headline size="case" lines={[text.title, <Accent key="accent">{text.accent}</Accent>]} />
        <p className="body-text">{text.body}</p>
        <Button type="primary" size="m" href={pathTo("home", lang)}>
          {text.home}
        </Button>
      </div>
      <Footer lang={lang} page="home" />
    </>
  );
}

import type { Lang } from "@/lib/i18n";
import type { PhotoTextCardProps } from "./PhotoTextCard";

/** The "Beyond the pixels" content, as set in Figma (Foto and text card). */
export const BEYOND_THE_PIXELS: Record<Lang, PhotoTextCardProps> = {
  en: {
    backPhoto: {
      src: "/photo-text-card/museum.webp",
      alt: "Mickey in front of a mural in a museum",
    },
    frontPhoto: {
      src: "/photo-text-card/motorcycle.webp",
      alt: "Mickey on a motorcycle on the race track",
      crop: { width: "149.75%", height: "100%", left: "-18.13%", top: "0" },
    },
    heading: "Beyond the pixels",
    subheading: "When I’m not designing, I like to switch things up.",
    paragraphs: [
      "You’ll often find me wandering through a museum, painting, working out, camping somewhere away from the noise, or doing something with a little more speed riding my motorcycle or taking it to the track.",
      "I like the contrast: finding inspiration in art and culture, creating something with my hands, being outdoors, and occasionally chasing the perfect line through a corner.",
      "Different worlds, but they all give me new energy, inspiration and perspective to bring back into my work.",
    ],
  },
  nl: {
    backPhoto: {
      src: "/photo-text-card/museum.webp",
      alt: "Mickey voor een muurschildering in een museum",
    },
    frontPhoto: {
      src: "/photo-text-card/motorcycle.webp",
      alt: "Mickey op een motor op het circuit",
      crop: { width: "149.75%", height: "100%", left: "-18.13%", top: "0" },
    },
    heading: "Voorbij de pixels",
    subheading: "Als ik niet ontwerp, doe ik graag iets heel anders.",
    paragraphs: [
      "Je vindt me vaak in een museum, met een kwast in mijn hand, in de sportschool of op een camping ver weg van de drukte. Of op iets met wat meer snelheid: mijn motor, soms ook op het circuit.",
      "Ik hou van dat contrast: inspiratie halen uit kunst en cultuur, iets met mijn handen maken, buiten zijn, en af en toe zoeken naar de perfecte lijn door een bocht.",
      "Verschillende werelden, maar ze geven me allemaal nieuwe energie, inspiratie en een frisse blik die ik meeneem in mijn werk.",
    ],
  },
};

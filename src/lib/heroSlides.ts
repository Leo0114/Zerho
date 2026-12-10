import { getImage } from "astro:assets";
import type { HeroSlide } from "@/components/home/HeroSlider";

import vientos1 from "@/assets/images/vientos1/one.jpg";
import balcones from "@/assets/images/balconesCampestre/one.jpg";
import encinos8 from "@/assets/homeAssets/images/encinos8.jpeg";
import encinos11 from "@/assets/homeAssets/images/encinos11.png";
import encinos8Interior from "@/assets/homeAssets/images/FPENC8_01.jpg";
import picture1 from "@/assets/homeAssets/images/Picture1.png";
import tenerife from "@/assets/homeAssets/images/TENERIFE FF_HD.png";

/**
 * Fotografías del hero de la portada, en orden de aparición. La primera es la
 * que pinta al cargar (LCP): conviene que sea la residencia destacada.
 *
 * Para cambiar el slider basta con editar esta lista.
 */
const SOURCES: { image: ImageMetadata; alt: string }[] = [
  { image: vientos1, alt: "Fachada de la residencia Los Vientos #1" },
  { image: balcones, alt: "Residencia en Balcones del Campestre" },
  { image: encinos8, alt: "Residencia Encinos 8 diseñada por Zerho" },
  { image: encinos11, alt: "Residencia Encinos 11 diseñada por Zerho" },
  { image: encinos8Interior, alt: "Interior de residencia diseñada por Zerho" },
  { image: picture1, alt: "Residencia contemporánea diseñada por Zerho" },
  { image: tenerife, alt: "Fachada de residencia diseñada por Zerho" },
];

const WIDTHS = [640, 1024, 1600, 2400];

/** Optimiza en build: WebP en varios anchos en lugar del PNG/JPG original. */
export async function getHeroSlides(): Promise<HeroSlide[]> {
  return Promise.all(
    SOURCES.map(async ({ image, alt }) => {
      const widths = WIDTHS.filter((w) => w <= image.width);
      const optimized = await getImage({
        src: image,
        widths: widths.length ? widths : [image.width],
        sizes: "100vw",
        format: "webp",
        quality: 80,
      });
      return {
        src: optimized.src,
        srcSet: optimized.srcSet.attribute,
        alt,
      };
    }),
  );
}

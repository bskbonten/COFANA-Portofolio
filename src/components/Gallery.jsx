import Reveal from "./ui/Reveal.jsx";
import Photo from "./ui/Photo.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";
import { photos } from "../data/images.js";

// span mengatur bentuk mosaik: mobile 2 kolom, desktop 4 kolom (tanpa sel kosong)
const items = [
  { photo: photos.brewing, caption: "Brewing", span: "col-span-2 row-span-2" },
  { photo: photos.beans, caption: "Coffee Beans", span: "" },
  { photo: photos.latteTop, caption: "Latte Art", span: "row-span-2" },
  { photo: photos.ground, caption: "The Grind", span: "" },
  { photo: photos.serving, caption: "Serving", span: "col-span-2" },
  { photo: photos.interior, caption: "Atmosphere", span: "col-span-2" },
];

export default function Gallery() {
  return (
    <section id="gallery" aria-label="Galeri" className="bg-espresso py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <Reveal>
          <SectionHeading eyebrow="Gallery" title="Momen di balik cangkir." />
        </Reveal>
        <div className="mt-14 grid auto-rows-[11rem] grid-flow-dense grid-cols-2 gap-3 md:auto-rows-[16rem] md:gap-4 lg:grid-cols-4">
          {items.map((item, i) => (
            <Reveal key={item.caption} delay={(i % 3) * 0.08} className={item.span}>
              <figure className="group relative h-full">
                <Photo photo={item.photo} sizes="(min-width: 1024px) 50vw, 100vw" className="h-full rounded-xl" />
                <figcaption className="absolute bottom-3 left-3 rounded-full bg-espresso/85 px-4 py-1.5 font-display text-lg italic">
                  {item.caption}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

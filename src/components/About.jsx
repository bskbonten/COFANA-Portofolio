import Reveal from "./ui/Reveal.jsx";
import Photo from "./ui/Photo.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";
import { photos } from "../data/images.js";

// Draf cerita & nilai brand — sesuaikan dengan cerita asli COFANA.
const values = [
  { name: "Kualitas", text: "Bahan dipilih dengan teliti dan disiapkan dengan standar yang konsisten." },
  { name: "Rasa", text: "Setiap racikan dicari keseimbangannya, bukan sekadar kuat atau manis." },
  { name: "Pengalaman", text: "Secangkir kopi menjadi jeda yang layak dinikmati." },
  { name: "Pelayanan", text: "Disajikan dengan hangat, ramah, dan penuh perhatian." },
];

export default function About() {
  return (
    <section id="about" aria-label="Tentang COFANA" className="bg-cream py-24 text-espresso md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <Reveal className="relative pb-16 pr-12">
            <div className="group">
              <Photo photo={photos.portafilters} sizes="(min-width: 1024px) 40vw, 85vw" className="aspect-[4/5] rounded-t-full" />
            </div>
            <div className="group absolute bottom-0 right-0 w-1/2">
              <Photo photo={photos.pourOver} sizes="(min-width: 1024px) 20vw, 45vw" className="aspect-square border-8 border-cream" />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="self-center">
            <SectionHeading eyebrow="About COFANA" title="The Story Behind Every Cup." />
            <div className="mt-8 space-y-5 leading-relaxed text-espresso/80">
              <p>
                COFANA adalah brand usaha kopi yang mengutamakan kualitas, rasa, pengalaman, dan pelayanan. Kami percaya
                kopi yang baik lahir dari perhatian pada hal-hal kecil.
              </p>
              <p>
                Dari pemilihan biji hingga cangkir sampai di tangan Anda, setiap langkah adalah bagian dari cerita yang
                ingin kami bagikan.
              </p>
            </div>
            <blockquote className="mt-10 border-l-2 border-coffee pl-6 font-display text-3xl italic leading-snug text-coffee">
              Crafted with Passion, Served with Purpose.
            </blockquote>
          </Reveal>
        </div>

        <div className="mt-24 grid border-t border-espresso/20 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, i) => (
            <Reveal key={value.name} delay={i * 0.08} className="border-b border-espresso/20 py-8 sm:pr-8 lg:border-b-0">
              <h3 className="font-display text-3xl font-semibold">{value.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-espresso/75">{value.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

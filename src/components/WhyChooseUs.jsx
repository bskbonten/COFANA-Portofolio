import { Bean, HandHeart, Leaf, Sparkles } from "lucide-react";
import Reveal from "./ui/Reveal.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";

const reasons = [
  { icon: Bean, title: "Selected Coffee Beans", text: "Biji kopi dipilih dengan cermat untuk menjaga karakter rasa." },
  { icon: HandHeart, title: "Crafted with Passion", text: "Setiap cangkir diracik dengan perhatian dan ketelitian." },
  { icon: Leaf, title: "Quality Ingredients", text: "Bahan pendamping dipilih agar selaras dengan rasa kopi." },
  { icon: Sparkles, title: "Memorable Experience", text: "Pelayanan dan suasana yang membuat Anda ingin kembali." },
];

export default function WhyChooseUs() {
  return (
    <section aria-label="Keunggulan COFANA" className="bg-beige py-24 text-espresso md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-10 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal>
          <SectionHeading eyebrow="Why Choose COFANA" title="Hal kecil yang kami jaga." />
        </Reveal>
        <ul className="border-t border-espresso/25">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="border-b border-espresso/25">
              <Reveal delay={i * 0.08} className="flex gap-6 py-8">
                <Icon aria-hidden="true" className="mt-1 size-8 shrink-0" strokeWidth={1.25} />
                <div>
                  <h3 className="font-display text-3xl font-semibold leading-tight">{title}</h3>
                  <p className="mt-2 max-w-md leading-relaxed text-espresso/80">{text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

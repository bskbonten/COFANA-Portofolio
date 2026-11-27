import { ArrowRight } from "lucide-react";
import Reveal from "./ui/Reveal.jsx";
import Photo from "./ui/Photo.jsx";
import Button from "./ui/Button.jsx";
import { photos } from "../data/images.js";
import { whatsappProps } from "../lib/links.js";

export default function CTA() {
  return (
    <section aria-label="Pesan kopi" className="relative isolate overflow-hidden py-32 text-center md:py-48">
      <Photo photo={photos.beansMug} className="absolute inset-0 -z-20" />
      <div className="absolute inset-0 -z-10 bg-espresso/75" />
      <Reveal className="mx-auto max-w-4xl px-5">
        <h2 className="text-balance font-display text-5xl font-medium leading-none md:text-7xl">
          Your Next Favorite Coffee Is Waiting.
        </h2>
        <p className="mx-auto mt-6 max-w-md text-cream/85">Temukan pengalaman kopi yang berbeda bersama COFANA.</p>
        <Button {...whatsappProps()} className="mt-10">
          Order Your Coffee
          <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
        </Button>
      </Reveal>
    </section>
  );
}

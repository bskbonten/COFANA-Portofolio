import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Button from "./ui/Button.jsx";
import Photo from "./ui/Photo.jsx";
import { photos } from "../data/images.js";
import { brand } from "../data/brand.js";

const rise = (delay) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  return (
    <section id="home" className="relative grid min-h-svh bg-espresso lg:grid-cols-[1.1fr_0.9fr]">
      <div className="flex flex-col justify-end px-5 pb-12 pt-28 md:px-10 lg:justify-center lg:pb-20 lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] lg:pr-12">
        <motion.p {...rise(0.05)} className="text-xs font-bold uppercase tracking-[0.35em] text-beige">
          Welcome to COFANA
        </motion.p>
        <motion.h1 {...rise(0.15)} className="mt-6 font-display text-[clamp(3.25rem,7.2vw,6.75rem)] font-medium leading-[0.95] tracking-[-0.015em]">
          A Better Day Starts With <em className="text-beige">Better Coffee.</em>
        </motion.h1>
        <motion.p {...rise(0.3)} className="mt-8 max-w-md leading-relaxed text-cream/80">
          Nikmati pengalaman kopi yang diracik dengan penuh perhatian, menghadirkan cita rasa dan cerita dalam setiap cangkir.
        </motion.p>
        <motion.div {...rise(0.42)} className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Button href="#about">
            Discover Our Story
            <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button href="#contact" variant="outline">Contact Us</Button>
        </motion.div>
        <p className="mt-14 border-t border-cream/15 pt-5 font-display text-xl italic text-beige">{brand.tagline}</p>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 1.06 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
        className="group relative h-[62svh] overflow-hidden lg:h-auto"
      >
        <Photo photo={photos.latteArtPour} priority sizes="(min-width: 1024px) 45vw, 100vw" className="absolute inset-0" />
        {/* peneduh tipis agar menu navbar tetap terbaca di atas foto */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-espresso/80 to-transparent" />
      </motion.div>
    </section>
  );
}

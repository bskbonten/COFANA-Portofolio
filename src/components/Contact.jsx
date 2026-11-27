import { Clock, MapPin, MessageCircle } from "lucide-react";
import Reveal from "./ui/Reveal.jsx";
import Button from "./ui/Button.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";
import InstagramIcon from "./ui/InstagramIcon.jsx";
import { brand } from "../data/brand.js";
import { hasWhatsApp, instagramProps, whatsappProps } from "../lib/links.js";

function Row({ icon, label, children }) {
  return (
    <div className="flex gap-5 border-b border-espresso/20 py-7">
      <span className="mt-1" aria-hidden="true">{icon}</span>
      <div className="min-w-0">
        <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-coffee">{label}</h3>
        <div className="mt-2 break-words font-display text-2xl md:text-3xl">{children}</div>
      </div>
    </div>
  );
}

export default function Contact() {
  const icon = { className: "size-6", strokeWidth: 1.5 };
  const instagram = instagramProps();

  return (
    <section id="contact" aria-label="Kontak" className="bg-cream py-24 text-espresso md:py-36">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-10 lg:grid-cols-2 lg:gap-24">
        <Reveal>
          <SectionHeading eyebrow="Contact" title="Mari ngopi bersama.">
            Punya pertanyaan atau ingin memesan? Hubungi kami.
          </SectionHeading>
          {hasWhatsApp ? (
            <Button {...whatsappProps()} variant="dark" className="mt-10">
              <MessageCircle aria-hidden="true" className="size-4" /> Chat via WhatsApp
            </Button>
          ) : (
            <p className="mt-10 max-w-md rounded-xl border border-dashed border-coffee p-5 text-sm leading-relaxed">
              Tombol WhatsApp aktif setelah <code className="font-bold">whatsappNumber</code> diisi di{" "}
              <code className="font-bold">src/data/brand.js</code>.
            </p>
          )}
        </Reveal>

        <Reveal delay={0.1}>
          <address className="border-t border-espresso/20 not-italic">
            <Row label="WhatsApp" icon={<MessageCircle {...icon} />}>
              {hasWhatsApp ? <a {...whatsappProps()} className="hover:underline">{brand.whatsappLabel}</a> : brand.whatsappLabel}
            </Row>
            <Row label="Instagram" icon={<InstagramIcon className="size-6" />}>
              {instagram.href ? <a {...instagram} className="hover:underline">{brand.instagramLabel}</a> : brand.instagramLabel}
            </Row>
            <Row label="Lokasi Usaha" icon={<MapPin {...icon} />}>
              {brand.mapsUrl ? (
                <a href={brand.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">{brand.address}</a>
              ) : (
                brand.address
              )}
            </Row>
            <Row label="Jam Operasional" icon={<Clock {...icon} />}>
              <dl>
                {brand.hours.map((slot) => (
                  <div key={slot.days} className="flex flex-wrap justify-between gap-x-6">
                    <dt>{slot.days}</dt>
                    <dd>{slot.time}</dd>
                  </div>
                ))}
              </dl>
            </Row>
          </address>
        </Reveal>
      </div>
    </section>
  );
}

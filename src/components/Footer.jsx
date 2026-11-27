import { MessageCircle } from "lucide-react";
import Logo from "./ui/Logo.jsx";
import InstagramIcon from "./ui/InstagramIcon.jsx";
import { brand, navLinks } from "../data/brand.js";
import { hasWhatsApp, instagramProps, whatsappProps } from "../lib/links.js";

export default function Footer() {
  const instagram = instagramProps();
  const social = [
    { name: "Instagram", icon: <InstagramIcon />, props: instagram, active: Boolean(instagram.href) },
    { name: "WhatsApp", icon: <MessageCircle aria-hidden="true" className="size-5" strokeWidth={1.5} />, props: whatsappProps(), active: hasWhatsApp },
  ];

  return (
    <footer className="bg-espresso pb-8 pt-20">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid gap-12 md:grid-cols-[2fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm leading-relaxed text-cream/70">{brand.shortDescription}</p>
          </div>
          <nav aria-label="Navigasi footer">
            <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-beige">Navigasi</h2>
            <ul className="mt-4 space-y-2 text-cream/80">
              {navLinks.map((link) => (
                <li key={link.href}><a href={link.href} className="hover:text-white hover:underline">{link.label}</a></li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="text-xs font-bold uppercase tracking-[0.25em] text-beige">Social</h2>
            <ul className="mt-4 space-y-3">
              {social.map((item) => (
                <li key={item.name}>
                  {item.active ? (
                    <a {...item.props} className="inline-flex items-center gap-3 hover:underline">{item.icon}{item.name}</a>
                  ) : (
                    <span className="inline-flex items-center gap-3 text-cream/55">{item.icon}{item.name} (segera)</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p aria-hidden="true" className="mt-16 select-none border-t border-cream/10 pt-6 text-center font-display text-[19vw] font-medium leading-none tracking-[0.06em] text-roast xl:text-[15rem]">
          COFANA
        </p>
        <div className="mt-6 flex flex-col justify-between gap-2 text-sm text-cream/60 sm:flex-row">
          <p>© {new Date().getFullYear()} COFANA. All rights reserved.</p>
          <p className="font-display text-lg italic">{brand.tagline}</p>
        </div>
      </div>
    </footer>
  );
}

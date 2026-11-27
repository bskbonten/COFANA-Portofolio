import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu as MenuIcon, X } from "lucide-react";
import Logo from "./ui/Logo.jsx";
import Button from "./ui/Button.jsx";
import { navLinks } from "../data/brand.js";
import { whatsappProps } from "../lib/links.js";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (e) => e.key === "Escape" && close();
    const desktop = window.matchMedia("(min-width: 1024px)");
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  // kunci scroll harus dilepas sebelum browser menggulir ke anchor
  const closeMenu = () => {
    document.body.style.overflow = "";
    setOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b text-cream transition-colors duration-500 ${
        scrolled || open ? "border-cream/10 bg-espresso/95 backdrop-blur" : "border-transparent"
      }`}
    >
      <nav aria-label="Navigasi utama" className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 md:px-10">
        <Logo />
        <ul className="hidden items-center gap-9 text-sm font-medium lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="relative py-2 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <Button {...whatsappProps()}>Order Now</Button>
          </div>
          <button
            type="button"
            className="grid size-11 place-items-center lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Tutup menu" : "Buka menu"}
          >
            {open ? <X aria-hidden="true" /> : <MenuIcon aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="h-[calc(100dvh-4.5rem)] overflow-y-auto bg-espresso px-5 pb-10 lg:hidden"
          >
            <ul>
              {navLinks.map((link, i) => (
                <motion.li key={link.href} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i }} className="border-b border-cream/10">
                  <a href={link.href} onClick={closeMenu} className="block py-4 font-display text-4xl">{link.label}</a>
                </motion.li>
              ))}
            </ul>
            <Button {...whatsappProps()} onClick={closeMenu} className="mt-8 w-full">Order Now</Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

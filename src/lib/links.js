import { brand } from "../data/brand.js";

const digits = brand.whatsappNumber.replace(/\D/g, "");
export const hasWhatsApp = digits.length >= 9;
export const hasInstagram = brand.instagram.trim() !== "";

/** Props untuk <a>: buka chat wa.me, atau ke section Contact bila nomor belum diisi. */
export function whatsappProps(message = `Halo ${brand.name}, saya ingin memesan.`) {
  if (!hasWhatsApp) return { href: "#contact" };
  return {
    href: `https://wa.me/${digits}?text=${encodeURIComponent(message)}`,
    target: "_blank",
    rel: "noopener noreferrer",
  };
}

export function instagramProps() {
  if (!hasInstagram) return {};
  return {
    href: `https://instagram.com/${brand.instagram}`,
    target: "_blank",
    rel: "noopener noreferrer",
  };
}

# COFANA — Landing Page

React + Vite + Tailwind CSS v4 + Framer Motion + Lucide.

## Menjalankan
Butuh Node.js 22 (minimal 20.19).

    npm install
    npm run dev       # http://localhost:5173
    npm run build     # hasil di folder dist/
    npm run preview

Tidak ada dependency tambahan di luar `package.json`.

## Konsep desain
- Editorial kopi: section espresso dan cream bergantian, garis tipis, foto besar, ruang kosong lapang.
- Warna: espresso #1C1410, roast #2B1D17, coffee #6F4E37, cream #F2E8D8, beige #D8C3A5, putih.
- Tipografi: Cormorant Garamond (judul), Manrope (teks).
- Token warna dan font ada di `src/index.css`.

## Struktur
    index.html              meta SEO dan font
    public/                 favicon, robots.txt, _headers (Cloudflare)
    src/App.jsx             urutan section
    src/components/         Navbar, Hero, About, WhyChooseUs, Gallery,
                            CTA, Contact, Footer
    src/components/ui/      Button, Reveal, Photo, SectionHeading, Logo, InstagramIcon
    src/data/               brand.js, images.js
    src/lib/links.js        tautan wa.me dan Instagram
    src/assets/             tempat foto milik sendiri

## Yang harus diedit sebelum dipublikasikan
1. `src/data/brand.js`: nomor WhatsApp, Instagram, alamat, jam buka.
2. `src/data/images.js`: foto. Cek semua foto saat `npm run dev` dan ganti yang kurang cocok.
3. Cerita dan nilai brand di `About.jsx` serta `WhyChooseUs.jsx` adalah draf; pastikan sesuai kenyataan.
4. `index.html`: tambahkan canonical, og:url, og:image setelah punya domain.

## Deploy ke Cloudflare Pages
1. Jalankan `npm install` sekali, commit `package-lock.json`, push ke GitHub.
2. Cloudflare Dashboard > Workers & Pages > Create > Pages > Connect to Git.
3. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
4. Bila build memakai Node lama, set environment variable `NODE_VERSION=22`.

Tanpa Git: `npm run build`, lalu `npx wrangler pages deploy dist`.

## Foto
Foto dimuat dari images.unsplash.com (Unsplash License). Jika gagal dimuat, tampil panel cokelat berikon cangkir.
Untuk performa dan kestabilan jangka panjang, unduh foto pilihan ke `src/assets/`, lalu di `images.js`:

    import hero from "../assets/hero.webp";
    latteArtPour: { src: hero, alt: "..." },

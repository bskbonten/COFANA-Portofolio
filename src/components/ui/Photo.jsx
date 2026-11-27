import { useState } from "react";
import { Coffee } from "lucide-react";

const url = (id, w) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

/** Gambar responsif + lazy load. Bila gagal dimuat, tampil panel pengganti (bukan ikon rusak). */
export default function Photo({ photo, className = "", sizes = "100vw", priority = false }) {
  const [failed, setFailed] = useState(false);
  const wrapper = `overflow-hidden bg-coffee ${className}`;

  if (failed) {
    return (
      <div role="img" aria-label={photo.alt} className={`flex items-center justify-center ${wrapper}`}>
        <Coffee aria-hidden="true" className="size-8 text-beige" strokeWidth={1.25} />
      </div>
    );
  }

  const local = Boolean(photo.src);
  return (
    <div className={wrapper}>
      <img
        src={local ? photo.src : url(photo.id, 1200)}
        srcSet={local ? undefined : [480, 800, 1200, 1800].map((w) => `${url(photo.id, w)} ${w}w`).join(", ")}
        sizes={sizes}
        alt={photo.alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        onError={() => setFailed(true)}
        className="size-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
      />
    </div>
  );
}

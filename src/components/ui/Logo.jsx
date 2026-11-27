export default function Logo({ className = "" }) {
  return (
    <a href="#home" aria-label="COFANA, kembali ke atas" className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
        <ellipse cx="16" cy="16" rx="9" ry="13" fill="currentColor" transform="rotate(28 16 16)" />
        <path d="M21 6C14 12.5 19 20 10.5 25.5" fill="none" stroke="#1c1410" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <span className="font-display text-2xl font-semibold tracking-[0.28em]">COFANA</span>
    </a>
  );
}

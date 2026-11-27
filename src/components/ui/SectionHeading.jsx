export default function SectionHeading({ eyebrow, title, children, className = "" }) {
  return (
    <header className={className}>
      <p className="mb-4 text-xs font-bold uppercase tracking-[0.3em] opacity-80">{eyebrow}</p>
      <h2 className="text-balance font-display text-5xl font-medium leading-[1.02] md:text-6xl lg:text-7xl">{title}</h2>
      {children && <p className="mt-6 max-w-xl leading-relaxed opacity-80">{children}</p>}
    </header>
  );
}

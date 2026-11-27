const variants = {
  cream: "bg-cream text-espresso hover:bg-white",
  dark: "bg-espresso text-cream hover:bg-coffee",
  outline: "border border-current hover:bg-cream hover:text-espresso",
};

export default function Button({ variant = "cream", className = "", children, ...props }) {
  return (
    <a
      className={`group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 text-sm font-semibold transition duration-300 hover:-translate-y-0.5 active:translate-y-0 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}

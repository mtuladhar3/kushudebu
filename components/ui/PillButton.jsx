const styles = {
  accent: { button: "bg-accent text-white", dot: "bg-white text-accent" },
  glass: { button: "border border-white/40 bg-white/10 text-white backdrop-blur", dot: "bg-white text-deep" },
  outline: { button: "border border-deep/30 text-deep", dot: "bg-accent text-white" },
};

// Pill button with a round arrow that turns on hover.
export default function PillButton({ href = "#", variant = "accent", className = "", children }) {
  const style = styles[variant];
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-4 rounded-full py-1.5 pl-6 pr-1.5 text-xs font-bold uppercase tracking-wider ${style.button} ${className}`}
    >
      {children}
      <span aria-hidden="true" className={`grid size-8 place-items-center rounded-full text-base transition-transform duration-300 group-hover:rotate-45 ${style.dot}`}>
        ↗
      </span>
    </a>
  );
}

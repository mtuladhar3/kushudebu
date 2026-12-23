import Arrow from "./Arrow";

// Square arrow and label side by side: the main button on this page.
export default function ArrowButton({ href = "#", compact = false, className = "", children }) {
  const block = "flex h-11 items-center justify-center rounded-md bg-brand-red text-white transition-colors duration-300 group-hover:bg-brand-sky";
  return (
    <a href={href} className={`group inline-flex gap-1.5 text-sm font-semibold ${className}`}>
      <span className={`${block} w-12 ${compact ? "max-sm:hidden" : ""}`}>
        <Arrow className="size-4 transition-transform duration-300 group-hover:rotate-45" />
      </span>
      <span className={`${block} whitespace-nowrap ${compact ? "px-4 sm:px-6" : "px-6"}`}>{children}</span>
    </a>
  );
}

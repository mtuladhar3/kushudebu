import RisingText from "./RisingText";

// Tag, heading and short text. `action` sits on the right of left-aligned headings.
export default function SectionTop({ tag, title, text, action, centered = false, onWhite = false, className = "" }) {
  return (
    <div className={`flex flex-col gap-8 ${centered ? "items-center text-center" : "lg:flex-row lg:items-end lg:justify-between"} ${className}`}>
      <div className={`max-w-xl ${centered ? "flex flex-col items-center" : ""}`}>
        <p className={`inline-flex items-center gap-2 rounded-full border border-edge px-4 py-2 text-xs font-semibold uppercase tracking-wider ${onWhite ? "bg-mist" : "bg-white"}`}>
          <span aria-hidden="true" className="size-2 rounded-full bg-brand-red" />
          {tag}
        </p>
        <RisingText className="mt-5 text-[2rem] sm:text-[2.75rem]">{title}</RisingText>
        {text && <p className="mt-4 leading-7 text-muted">{text}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

import Image from "next/image";

// Preview of the next slide.
export default function HeroNext({ slide, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Next slide: ${slide.tab}`}
      className="group hidden shrink-0 items-center gap-4 rounded-2xl border border-white/20 bg-deep/85 p-2 pr-5 text-left backdrop-blur lg:flex"
    >
      <span className="relative block h-16 w-20 overflow-hidden rounded-xl">
        <Image src={slide.image} alt="" fill sizes="80px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
      </span>
      <span>
        <span className="block text-[11px] font-bold uppercase tracking-widest text-[#f0a58f]">Next</span>
        <span className="block font-display font-semibold">{slide.tab}</span>
      </span>
      <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </button>
  );
}

export default function HeroControls({ slides, index, stopped, onSelect, onToggle }) {
  return (
    <div className="flex w-full max-w-xl items-center gap-4 sm:gap-6">
      <div className="grid flex-1 grid-cols-3 gap-3 sm:gap-4">
        {slides.map((slide, i) => (
          <button key={slide.tab} type="button" onClick={() => onSelect(i)} aria-current={i === index} className="group py-2 text-left">
            <span className="block h-0.5 overflow-hidden bg-white/35">
              <span data-bar className="block h-full origin-left scale-x-0 bg-[#f0a58f]" />
            </span>
            <span className={`mt-3 block text-sm font-medium transition-colors ${i === index ? "text-white" : "text-white/75 group-hover:text-white"}`}>
              {slide.tab}
            </span>
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={onToggle}
        aria-label={stopped ? "Play slides" : "Pause slides"}
        className="grid size-10 shrink-0 place-items-center rounded-full border border-white/30 transition-colors hover:bg-white hover:text-deep motion-reduce:hidden"
      >
        <svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true" className="size-3">
          <path d={stopped ? "M3 1.500v9l7-4.500z" : "M2.500 1.500h2.500v9H2.500zM7 1.500h2.500v9H7z"} />
        </svg>
      </button>
    </div>
  );
}

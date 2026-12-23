import PillButton from "@/components/ui/PillButton";

// All slides share one grid cell, so the height never jumps between them.
export default function HeroText({ slides, index }) {
  return (
    <div className="grid self-center">
      {slides.map((slide, i) => (
        <div key={slide.tab} data-text inert={i !== index} className={`[grid-area:1/1] self-center ${i ? "invisible opacity-0" : ""}`}>
          <h2 className="text-[2.5rem] font-semibold leading-[1.02] sm:text-6xl xl:text-7xl">
            {slide.lines.map((line) => (
              <span key={line} className="block overflow-hidden pb-2">
                <span data-line className="block">
                  {line}
                </span>
              </span>
            ))}
          </h2>
          <p data-fade className="mt-4 max-w-md leading-7 text-white/85">
            {slide.text}
          </p>
          <div data-fade className="mt-7">
            <PillButton href={slide.cta.href}>{slide.cta.label}</PillButton>
          </div>
        </div>
      ))}
    </div>
  );
}

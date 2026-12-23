import Marquee from "./Marquee";
import { marqueeWords } from "@/data/home1Data";

const Words = () =>
  marqueeWords.map((word) => (
    <span key={word} className="flex items-center text-2xl font-semibold uppercase sm:text-3xl">
      <span className="px-8 sm:px-12">{word}</span>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" className="size-7">
        <path d="M10 3c.8 5 2.5 6.7 7.5 7.500C12.5 11.3 10.8 13 10 18c-.8-5-2.5-6.7-7.5-7.500C7.5 9.7 9.2 8 10 3ZM19 15c.3 2 1 2.7 3 3-2 .3-2.7 1-3 3-.3-2-1-2.7-3-3 2-.3 2.7-1 3-3Z" />
      </svg>
    </span>
  ));

// Decoration only: the same words are links in the section above.
export default function Ribbons() {
  return (
    <div aria-hidden="true" className="relative h-64 overflow-hidden sm:h-80">
      <div className="absolute -inset-x-10 top-1/2 -translate-y-1/2 -rotate-12 sm:-rotate-6 bg-[#dfe4f3] py-5 text-brand/45">
        <Marquee reverse copies={6} seconds={90}>
          <Words />
        </Marquee>
      </div>
      <div className="absolute -inset-x-10 top-1/2 -translate-y-1/2 rotate-12 sm:rotate-6 bg-brand py-5 text-white">
        <Marquee copies={6} seconds={90}>
          <Words />
        </Marquee>
      </div>
    </div>
  );
}

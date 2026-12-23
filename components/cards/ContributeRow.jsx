"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, MOTION_OK } from "@/components/ui/gsap";

// A large photo beside a coloured card. Layers scroll at different speeds.
export default function ContributeRow({ art, title, text, cta, photo, note, colors, index, flipped }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const scrollTrigger = { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: 0.4 };
        gsap.utils.toArray("[data-depth]").forEach((layer) => {
          const depth = Number(layer.dataset.depth);
          gsap.fromTo(layer, { y: depth }, { y: -depth, ease: "none", scrollTrigger });
        });
        gsap.fromTo("[data-photo]", { y: 26 }, { y: -26, ease: "none", scrollTrigger });
        gsap.fromTo("[data-note]", { y: 60 }, { y: -40, ease: "none", scrollTrigger });
      });
    },
    { scope: ref }
  );

  return (
    // The top padding is a white band between a card and the one it covers.
    // --h is the row height. Rows stick just below the header, or, when taller than the
    // screen, once their bottom edge is visible, so nothing is ever covered unread.
    <li
      ref={ref}
      data-row
      className="sticky h-(--h) bg-white pt-6 [--h:41.75rem] sm:[--h:55.75rem] lg:[--h:30.5rem]"
      style={{ top: `min(${5 + index * 2.25}rem, calc(100svh - var(--h) - 1rem))` }}
    >
      <div data-inner className="grid h-full origin-top gap-6 lg:grid-cols-12">
      <div className={`relative h-48 overflow-hidden rounded-xl sm:h-[26rem] lg:col-span-7 lg:h-[29rem] ${flipped ? "lg:order-2" : ""}`}>
        {/* Taller than its frame, so the parallax shift never shows a gap */}
        <div data-depth="40" className="absolute inset-x-0 -inset-y-10">
          <Image src={`/images/dummy/cards/${art}.jpg`} alt="" fill sizes="(min-width: 1024px) 720px, 100vw" className="object-cover" />
        </div>
      </div>

      <div className={`flex h-[27rem] flex-col justify-between gap-10 overflow-hidden rounded-xl p-7 sm:p-9 lg:col-span-5 lg:h-[29rem] ${colors}`}>
        <div className={`relative w-44 ${flipped ? "" : "ml-auto"}`}>
          <div data-photo className="relative size-44 overflow-hidden rounded-2xl border-[5px] border-white bg-white">
            <Image src={photo} alt="" fill sizes="176px" className="rounded-xl object-cover" />
          </div>
          <p
            data-note
            className={`absolute w-44 rounded-lg border border-b-[3px] border-[#1c1c1c] bg-white/90 px-3 py-2 font-note text-sm italic leading-snug text-[#1c1c1c] ${
              flipped ? "left-32 top-6" : "right-32 top-20"
            }`}
          >
            {note}
          </p>
        </div>
        <div>
          <h3 className="text-3xl font-semibold leading-[1.1] sm:text-4xl">{title}</h3>
          <p className="mt-3 max-w-sm leading-7 opacity-85">{text}</p>
          <a href="/support" className="mt-5 inline-block rounded-md bg-brand-red px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-sky">
            {cta}
          </a>
        </div>
      </div>
      </div>
    </li>
  );
}

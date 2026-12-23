"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, MOTION_OK } from "@/components/ui/gsap";
import { journey } from "@/data/aboutData";

// One card for each leg. Each sticks while the next slides over it, and the covered ones shrink back.
export default function PhotoJourney() {
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const cards = gsap.utils.toArray("[data-leg]");
        cards.slice(0, -1).forEach((card, i) => {
          gsap.to(card.firstElementChild, {
            scale: 1 - (cards.length - 1 - i) * 0.025,
            ease: "none",
            scrollTrigger: { trigger: cards[i + 1], start: "top bottom", end: "top 20%", scrub: true },
          });
        });
      });
    },
    { scope: ref }
  );

  return (
    <ol ref={ref} className="space-y-10">
      {journey.map((leg, i) => (
        // The top padding is a white band between a card and the one it covers
        <li key={leg.title} data-leg className="sticky bg-white pt-6" style={{ top: `min(${5 + i * 1.75}rem, calc(100svh - 41rem))` }}>
          <div className="grid origin-top gap-6 lg:h-[30rem] lg:grid-cols-12">
            <div className="relative h-72 overflow-hidden rounded-3xl lg:col-span-8 lg:h-full">
              <Image src={leg.image} alt={leg.alt} fill sizes="(min-width: 1024px) 820px, 100vw" className="object-cover" />
              <p className="absolute left-4 top-4 rounded-full border border-white/60 bg-white/85 px-4 py-2 text-xs font-semibold backdrop-blur-md">{leg.route}</p>
            </div>
            <div className="flex flex-col justify-between gap-8 rounded-3xl border border-edge bg-mist p-7 sm:p-9 lg:col-span-4">
              <p>
                <span className="font-display text-8xl font-bold leading-none text-brand-red lg:text-9xl">{leg.figure}</span>
                <span className="mt-1 block text-xl font-semibold">{leg.unit}</span>
              </p>
              <div>
                <h3 className="text-2xl font-semibold">{leg.title}</h3>
                <p className="mt-2 leading-7 text-muted">{leg.text}</p>
              </div>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

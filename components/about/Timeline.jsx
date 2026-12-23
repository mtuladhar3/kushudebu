"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/components/ui/gsap";

// A line that draws itself down the page, with the milestones on alternate sides.
export default function Timeline({ items }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from("[data-line]", { scaleY: 0, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 75%", end: "bottom 60%", scrub: true } });
        gsap.utils.toArray("[data-card]").forEach((card) => {
          gsap.from(card, { y: 40, autoAlpha: 0, duration: 0.7, ease: "power3.out", scrollTrigger: { trigger: card, start: "top 85%", once: true } });
        });
      });
    },
    { scope: ref }
  );

  return (
    <ol ref={ref} className="relative mt-14 space-y-8">
      <span data-line aria-hidden="true" className="absolute bottom-0 left-4 top-0 w-0.5 origin-top bg-brand-red md:left-1/2 md:-ml-px" />
      {items.map((item, i) => (
        <li key={item.year} className={`relative pl-12 md:w-1/2 md:pl-0 ${i % 2 ? "md:ml-auto md:pl-12" : "md:pr-12 md:text-right"}`}>
          <span aria-hidden="true" className={`absolute left-4 top-8 size-4 -translate-x-1/2 rounded-full border-4 border-white bg-brand ${i % 2 ? "md:left-0" : "md:left-full"}`} />
          <div data-card className="rounded-3xl border border-edge bg-white p-7 transition-colors duration-300 hover:border-brand">
            <p className="font-display text-4xl font-bold text-brand-red">{item.year}</p>
            <h3 className="mt-3 text-xl font-semibold">{item.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

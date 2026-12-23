"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP } from "@/components/ui/gsap";

const FINE_POINTER = "(pointer: fine) and (prefers-reduced-motion: no-preference)";

// Full-width photos behind the text. They drift slightly with the mouse for depth.
export default function HeroPhotos({ slides, index }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(FINE_POINTER, () => {
        const layer = ref.current.querySelector("[data-drift]");
        const x = gsap.quickTo(layer, "xPercent", { duration: 1.2, ease: "power3.out" });
        const y = gsap.quickTo(layer, "yPercent", { duration: 1.2, ease: "power3.out" });
        const onMove = (e) => {
          x((0.5 - e.clientX / window.innerWidth) * 2.5);
          y((0.5 - e.clientY / window.innerHeight) * 2.5);
        };
        window.addEventListener("pointermove", onMove);
        return () => window.removeEventListener("pointermove", onMove);
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="absolute inset-0 isolate overflow-hidden">
      <div data-drift className="absolute -inset-[2%]">
        {slides.map((slide, i) => (
          <div key={slide.image} data-frame aria-hidden={i !== index} className={`absolute inset-0 overflow-hidden ${i ? "invisible opacity-0" : ""}`}>
            <div data-zoom className="relative size-full">
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                draggable={false}
                preload={i === 0}
                loading={i === 0 ? undefined : "eager"}
                sizes="100vw"
                className={`object-cover ${slide.focus}`}
              />
            </div>
          </div>
        ))}
      </div>
      {/* Plain, even overlay so the text is readable everywhere */}
      <div className="absolute inset-0 z-10 bg-black/55" />
    </div>
  );
}

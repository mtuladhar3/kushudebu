"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/components/ui/gsap";

// Endless row. `copies` must be enough to fill a wide screen; copies after the first are
// hidden from screen readers. Runs only while on screen and pauses under the pointer.
export default function Marquee({ children, reverse = false, seconds = 40, copies = 2, className = "" }) {
  const ref = useRef(null);
  const tween = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const end = -100 / copies;
        tween.current = gsap.fromTo(
          "[data-track]",
          { xPercent: reverse ? end : 0 },
          {
            xPercent: reverse ? 0 : end,
            duration: seconds,
            ease: "none",
            repeat: -1,
            scrollTrigger: { trigger: ref.current, toggleActions: "play pause resume pause" },
          }
        );
      });
    },
    { scope: ref }
  );

  return (
    <div
      ref={ref}
      className={`overflow-hidden motion-reduce:overflow-x-auto ${className}`}
      onPointerEnter={() => tween.current?.timeScale(0)}
      onPointerLeave={() => tween.current?.timeScale(1)}
    >
      <div data-track className="flex w-max">
        {Array.from({ length: copies }, (_, i) => (
          <div key={i} aria-hidden={i > 0} className="flex shrink-0">
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}

"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "./gsap";

// Moves its content slower than the page. Put it inside an `overflow-hidden relative` frame.
export default function Parallax({ children }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo(ref.current, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: ref.current.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="absolute inset-x-0 -inset-y-[8%]">
      {children}
    </div>
  );
}

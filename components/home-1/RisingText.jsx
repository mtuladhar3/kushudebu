"use client";

import { useRef } from "react";
import { SplitText } from "gsap/SplitText";
import { gsap, useGSAP, MOTION_OK } from "@/components/ui/gsap";

gsap.registerPlugin(SplitText);

// Heading whose letters rise one after another when it scrolls into view.
export default function RisingText({ as: Heading = "h2", className = "", children }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const split = SplitText.create(ref.current, { type: "words,chars" });
        gsap.from(split.chars, {
          y: "0.7em",
          autoAlpha: 0,
          duration: 0.6,
          stagger: 0.022,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
        });
        return () => split.revert();
      });
    },
    { scope: ref }
  );

  return (
    <Heading ref={ref} className={`font-bold leading-[1.12] ${className}`}>
      {children}
    </Heading>
  );
}

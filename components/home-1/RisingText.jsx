"use client";

import { useRef } from "react";
import { SplitText } from "gsap/SplitText";
import { gsap, useGSAP, MOTION_OK } from "@/components/ui/gsap";

gsap.registerPlugin(SplitText);

// Heading whose letters rise one after another when it scrolls into view.
export default function RisingText({ as: Heading = "h2", className = "", children }) {
  const ref = useRef(null);

  useGSAP(
    (context, contextSafe) => {
      gsap.matchMedia().add(MOTION_OK, () => {
        let split;
        // Splitting text forces the page to be measured again, so it waits until the
        // heading is actually on screen rather than doing every heading on page load.
        const animate = contextSafe(() => {
          split = SplitText.create(ref.current, { type: "words,chars" });
          gsap.from(split.chars, { y: "0.7em", autoAlpha: 0, duration: 0.6, stagger: 0.022, ease: "power3.out" });
        });
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (!entry.isIntersecting) return;
            observer.disconnect();
            animate();
          },
          { rootMargin: "0px 0px -12% 0px" }
        );
        observer.observe(ref.current);

        return () => {
          observer.disconnect();
          split?.revert();
        };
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

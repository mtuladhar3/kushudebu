"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/components/ui/gsap";

// Counts up to a value such as "3,370+" when it scrolls into view, keeping its commas and suffix.
export default function CountUp({ value }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const el = ref.current;
        const [, digits, suffix] = value.match(/^([\d,]+)(.*)$/);
        const counter = { n: 0 };
        const show = () => {
          const n = Math.round(counter.n);
          el.textContent = (digits.includes(",") ? n.toLocaleString("en-US") : n) + suffix;
        };
        show();
        gsap.to(counter, {
          n: Number(digits.replaceAll(",", "")),
          duration: 2,
          ease: "power2.out",
          onUpdate: show,
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
        // Puts the real value back if the user turns on reduced motion.
        return () => (el.textContent = value);
      });
    },
    { dependencies: [value], scope: ref }
  );

  return <span ref={ref}>{value}</span>;
}

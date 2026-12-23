"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "./gsap";

const REPEAT = 8;

// A curved band with text flowing along it.
export default function CurvedRibbon({ id, words, path, speed = 60, className = "" }) {
  const ref = useRef(null);
  const text = `${words.join("  •  ")}  •  `;

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        // Wait for the web font so the loop length is measured correctly.
        document.fonts.ready.then(() => {
          if (!ref.current) return;
          const textPath = ref.current.querySelector("textPath");
          const unit = textPath.getComputedTextLength() / REPEAT;
          gsap.fromTo(
            textPath,
            { attr: { startOffset: 0 } },
            { attr: { startOffset: -unit }, duration: unit / speed, ease: "none", repeat: -1 }
          );
        });
      });
    },
    { scope: ref }
  );

  return (
    <svg ref={ref} viewBox="0 0 1440 320" role="img" aria-label={words.join(", ")} className={className}>
      <path id={id} d={path} fill="none" stroke="#eef2f7" strokeWidth="64" />
      <text fill="var(--color-deep)" dy="9" aria-hidden="true" className="font-display text-[26px] font-semibold">
        <textPath href={`#${id}`} xmlSpace="preserve">
          {text.repeat(REPEAT)}
        </textPath>
      </text>
    </svg>
  );
}

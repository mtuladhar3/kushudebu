"use client";

import { useRef } from "react";
import PillButton from "@/components/ui/PillButton";
import OrbitPhotos from "@/components/ui/OrbitPhotos";
import { gsap, useGSAP, MOTION_OK } from "@/components/ui/gsap";

// The banner grows from a card to full width as it scrolls in.
export default function CallToAction() {
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-panel]",
          { clipPath: "inset(6% 7% 6% 7% round 32px)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 0px)",
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top 85%", end: "top 15%", scrub: true },
          }
        );
        gsap.from("[data-cta] > *", {
          y: 40,
          autoAlpha: 0,
          stagger: 0.12,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 55%", once: true },
        });
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="bg-white">
      <div data-panel className="relative flex min-h-[46rem] items-center justify-center overflow-hidden bg-accent px-6 py-40 text-center text-white">
        <OrbitPhotos />
        <div data-cta className="relative z-10 flex flex-col items-center">
          <h2 className="max-w-2xl text-4xl font-semibold leading-[1.05] sm:text-6xl">Help care reach the next village.</h2>
          <p className="mt-6 max-w-md leading-7 text-white/90">
            Give, send supplies, sponsor the programme or volunteer with us in Solukhumbu.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <PillButton variant="glass">Donate now</PillButton>
            <PillButton variant="glass">Contact us</PillButton>
          </div>
        </div>
      </div>
    </section>
  );
}

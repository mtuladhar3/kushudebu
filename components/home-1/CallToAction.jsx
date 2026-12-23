"use client";

import { useRef } from "react";
import Image from "next/image";
import ArrowButton from "./ArrowButton";
import RisingText from "./RisingText";
import { gsap, useGSAP, MOTION_OK } from "@/components/ui/gsap";

// Mirrored positions, so both sides stay balanced.
const photos = [
  { src: "/images/dummy/clinic.jpg", place: "left-[6%] top-8 lg:top-[12%] size-20 lg:size-32" },
  { src: "/images/dummy/activities.jpg", place: "left-[20%] top-[42%] size-20 max-lg:hidden" },
  { src: "/images/dummy/team.jpg", place: "left-[8%] bottom-[14%] size-16 lg:size-28" },
  { src: "/images/dummy/village.jpg", place: "right-[6%] top-8 lg:top-[12%] size-20 lg:size-32" },
  { src: "/images/dummy/health-camp.jpg", place: "right-[20%] top-[42%] size-20 max-lg:hidden" },
  { src: "/images/dummy/hero/village.jpg", place: "right-[8%] bottom-[14%] size-16 lg:size-28" },
];

export default function CallToAction() {
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const scrollTrigger = { trigger: ref.current, start: "top 70%", once: true };
        gsap.from("[data-photo]", { scale: 0, duration: 0.8, stagger: 0.08, ease: "back.out(1.6)", scrollTrigger });
        gsap.utils.toArray("[data-float]").forEach((el, i) => {
          gsap.to(el, { y: i % 2 ? 14 : -14, duration: 2.6 + (i % 3) * 0.4, repeat: -1, yoyo: true, ease: "sine.inOut" });
        });
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} className="relative overflow-hidden px-5 pb-52 pt-40 text-center lg:pb-60 lg:pt-44">
      {photos.map(({ src, place }) => (
        <div key={src} data-float aria-hidden="true" className={`absolute ${place}`}>
          <div data-photo className="relative size-full overflow-hidden rounded-full border-4 border-white">
            <Image src={src} alt="" fill sizes="160px" className="object-cover" />
          </div>
        </div>
      ))}
      <div className="relative mx-auto max-w-lg">
        <RisingText className="text-[2rem] sm:text-5xl">Help Care Reach the Next Village</RisingText>
        <p className="mt-5 leading-7 text-muted">Give, send supplies, sponsor the program or volunteer with us in Solukhumbu.</p>
        <ArrowButton href="/support" className="mt-8">
          Support Us
        </ArrowButton>
      </div>
    </section>
  );
}

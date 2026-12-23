"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, MOTION_OK } from "./gsap";
import { galleryItems } from "@/data/siteData";

// Round photos travelling along an oval around the content.
export default function OrbitPhotos() {
  const ref = useRef(null);

  useGSAP(
    () => {
      const photos = gsap.utils.toArray("[data-orbit]");
      const orbit = { angle: 0 };
      const place = () => {
        const { offsetWidth: w, offsetHeight: h } = ref.current;
        photos.forEach((photo, i) => {
          const a = orbit.angle + (i / photos.length) * Math.PI * 2;
          gsap.set(photo, { x: Math.cos(a) * w * 0.41, y: Math.sin(a) * h * 0.39, xPercent: -50, yPercent: -50 });
        });
      };
      place();
      window.addEventListener("resize", place);

      gsap.matchMedia().add(MOTION_OK, () => {
        const spin = gsap.to(orbit, { angle: Math.PI * 2, duration: 45, ease: "none", repeat: -1, onUpdate: place, paused: true });
        // Only animate while the banner is on screen.
        const observer = new IntersectionObserver(([entry]) => spin.paused(!entry.isIntersecting));
        observer.observe(ref.current);
        return () => observer.disconnect();
      });

      return () => window.removeEventListener("resize", place);
    },
    { scope: ref }
  );

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute left-[9%] top-[11%] h-[78%] w-[82%] rounded-[50%] border border-dashed border-white/30" />
      {galleryItems.map((item) => (
        <div key={item.src} data-orbit className="absolute left-1/2 top-1/2 size-16 overflow-hidden rounded-full border-4 border-white max-sm:opacity-60 sm:size-28">
          <Image src={item.src} alt="" fill sizes="112px" className="object-cover" />
        </div>
      ))}
    </div>
  );
}

"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, MOTION_OK } from "@/components/ui/gsap";

// A large photo with a corner cut out. On desktop the small photo starts inside the hero
// and travels down into that corner while scrolling.
export default function AboutPhotos() {
  const slot = useRef(null);
  const photo = useRef(null);

  useGSAP(() => {
    gsap.matchMedia().add(`${MOTION_OK} and (min-width: 1024px)`, () => {
      const start = document.querySelector("[data-travel-start]");
      const box = (el) => el.getBoundingClientRect();
      gsap.fromTo(
        photo.current,
        {
          x: () => box(start).left - box(slot.current).left,
          y: () => box(start).top - box(slot.current).top,
          width: () => box(start).width,
          height: () => box(start).height,
        },
        {
          x: 0,
          y: 0,
          width: () => box(slot.current).width,
          height: () => box(slot.current).height,
          ease: "none",
          scrollTrigger: { start: 0, endTrigger: slot.current, end: "center 55%", scrub: 0.3, invalidateOnRefresh: true },
        }
      );
    });
  });

  return (
    <div className="relative aspect-[10/9]">
      <div className="absolute inset-0 overflow-hidden rounded-2xl">
        <Image src="/images/dummy/clinic.jpg" alt="Villagers and children gathered at the clinic" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
      </div>

      {/* White corner with rounded inner edges */}
      <div className="absolute -right-px -top-px h-[40%] w-[46%] rounded-bl-2xl bg-white">
        <span className="absolute right-full top-0 size-4 rounded-tr-2xl shadow-[6px_-6px_0_4px_#fff]" />
        <span className="absolute right-0 top-full size-4 rounded-tr-2xl shadow-[6px_-6px_0_4px_#fff]" />
      </div>

      <div ref={slot} className="absolute right-0 top-0 h-[calc(40%-0.75rem)] w-[calc(46%-0.75rem)]">
        <div ref={photo} className="relative size-full overflow-hidden rounded-xl">
          <Image src="/images/dummy/village.jpg" alt="The mission buildings and stupa at Junbesi" fill sizes="320px" className="object-cover" />
        </div>
      </div>
    </div>
  );
}

"use client";

import { useRef } from "react";
import MobileMenuItem from "./MobileMenuItem";
import { gsap, useGSAP } from "@/components/ui/gsap";
import { mainMenu } from "@/data/siteData";

export default function MobileMenu({ open, onNavigate }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap.to(ref.current, { autoAlpha: open ? 1 : 0, y: open ? 0 : -12, duration: 0.3, ease: "power2.out" });
    },
    { dependencies: [open], scope: ref }
  );

  return (
    <nav
      ref={ref}
      id="mobile-menu"
      aria-label="Mobile"
      className="invisible mt-2 max-h-[75dvh] overflow-y-auto rounded-xl border border-white/15 bg-deep px-5 py-2 text-white opacity-0 xl:hidden"
    >
      <ul>
        {mainMenu.map((item) => (
          <MobileMenuItem key={item.label} item={item} onNavigate={onNavigate} />
        ))}
      </ul>
    </nav>
  );
}

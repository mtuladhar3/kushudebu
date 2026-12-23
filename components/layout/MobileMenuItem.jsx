"use client";

import { useRef, useState } from "react";
import Chevron from "@/components/ui/Chevron";
import { gsap, useGSAP } from "@/components/ui/gsap";

const row = "flex w-full items-center justify-between py-3.5 text-left text-sm font-semibold";

export default function MobileMenuItem({ item, onNavigate }) {
  const [open, setOpen] = useState(false);
  const panel = useRef(null);

  useGSAP(
    () => {
      if (panel.current) gsap.to(panel.current, { height: open ? "auto" : 0, autoAlpha: open ? 1 : 0, duration: 0.3, ease: "power2.inOut" });
    },
    { dependencies: [open] }
  );

  return (
    <li className="border-b border-white/10 last:border-0">
      {item.children ? (
        <>
          <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className={row}>
            {item.label}
            <Chevron open={open} />
          </button>
          <div ref={panel} className="invisible h-0 overflow-hidden">
            <ul className="mb-3 border-l border-white/20 pl-4">
              {item.children.map((child) => (
                <li key={child.label}>
                  <a href={child.href} onClick={onNavigate} className="block py-2.5 text-sm text-white/75">
                    {child.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </>
      ) : (
        <a href={item.href} onClick={onNavigate} className={`${row} ${item.highlight ? "text-[#f0a58f]" : ""}`}>
          {item.label}
        </a>
      )}
    </li>
  );
}

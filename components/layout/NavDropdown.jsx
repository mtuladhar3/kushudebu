"use client";

import { useRef } from "react";
import Chevron from "@/components/ui/Chevron";
import { gsap, useGSAP } from "@/components/ui/gsap";

// Opens on hover with a mouse, and on click or keyboard otherwise.
export default function NavDropdown({ item, open, onChange }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap.to("[data-panel]", { autoAlpha: open ? 1 : 0, y: open ? 0 : 10, duration: 0.25, ease: "power2.out" });
      if (open) gsap.fromTo("[data-option]", { x: -8, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.25, stagger: 0.05 });
    },
    { dependencies: [open], scope: ref }
  );

  return (
    <li
      ref={ref}
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && onChange(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && onChange(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && onChange(false)}
      onKeyDown={(e) => e.key === "Escape" && onChange(false)}
    >
      <button
        type="button"
        onClick={(e) => onChange(e.nativeEvent.pointerType === "mouse" ? true : !open)}
        aria-expanded={open}
        className={`flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2.5 transition-colors ${open ? "bg-white/10 text-white" : "text-white/85"}`}
      >
        {item.label}
        <Chevron open={open} />
      </button>

      {/* The top padding bridges the gap so the menu stays open while the pointer moves down */}
      <div data-panel className="invisible absolute left-0 top-full pt-4 opacity-0">
        <ul className="w-52 rounded-xl border border-white/15 bg-deep p-2">
          {item.children.map((child) => (
            <li key={child.label} data-option>
              <a
                href={child.href}
                onClick={() => onChange(false)}
                className="group flex items-center justify-between rounded-lg px-4 py-3 text-white/85 transition-colors hover:bg-white/10 hover:text-white"
              >
                {child.label}
                <span aria-hidden="true" className="text-[#f0a58f] transition-transform group-hover:rotate-45">
                  ↗
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

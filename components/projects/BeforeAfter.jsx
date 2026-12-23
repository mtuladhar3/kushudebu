"use client";

import { useState } from "react";
import Image from "next/image";

// Drag (or use the arrow keys) to reveal more of the "before" or the "after" photo.
export default function BeforeAfter({ title, before, after }) {
  const [split, setSplit] = useState(50);
  const sizes = "(min-width: 1024px) 780px, 100vw";
  const tag = "absolute top-3 rounded-full border border-white/60 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-brand backdrop-blur-md";

  return (
    <figure>
      <div className="relative aspect-[4/3] select-none overflow-hidden rounded-2xl has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-brand-sky sm:aspect-[16/9]">
        <Image src={after} alt={`${title}, after`} fill sizes={sizes} className="object-cover" />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
          <Image src={before} alt={`${title}, before`} fill sizes={sizes} className="object-cover" />
        </div>
        <span className={`${tag} left-3`}>Before</span>
        <span className={`${tag} right-3`}>After</span>

        <div aria-hidden="true" className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white" style={{ left: `${split}%` }}>
          <span className="absolute left-1/2 top-1/2 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-edge bg-white text-brand">↔</span>
        </div>
        <input type="range" min="0" max="100" value={split} onChange={(event) => setSplit(Number(event.target.value))} aria-label={`Compare before and after: ${title}`} className="absolute inset-0 size-full cursor-ew-resize opacity-0" />
      </div>
      <figcaption className="mt-3 text-sm text-muted">{title}</figcaption>
    </figure>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";

// Photo panels: the one you point at or tap opens wide. On phones they stack.
export default function PeoplePanels({ items }) {
  const [active, setActive] = useState(0);

  return (
    <ul className="flex flex-col gap-3 md:h-[34rem] md:flex-row">
      {items.map((item, i) => {
        const open = i === active;
        return (
          <li key={item.title} className={`min-w-0 transition-[flex-grow] duration-700 ease-out motion-reduce:transition-none ${open ? "md:grow-[5]" : "md:grow"} md:basis-0`}>
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              className="relative block h-72 w-full overflow-hidden rounded-[2rem] text-left text-white md:h-full"
            >
              <Image src={item.image} alt="" fill sizes="(min-width: 768px) 800px, 100vw" className={`object-cover transition-transform duration-700 ${open ? "md:scale-100" : "md:scale-110"}`} />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-brand via-brand/20 to-transparent" />
              <span aria-hidden="true" className="absolute left-5 top-5 font-display text-sm font-bold">
                0{i + 1}
              </span>
              {/* Upright title while the panel is closed */}
              <span aria-hidden="true" className={`absolute bottom-6 left-1/2 hidden -translate-x-1/2 rotate-180 whitespace-nowrap text-xl font-semibold transition-opacity [writing-mode:vertical-rl] md:block ${open ? "opacity-0" : "opacity-100 delay-300"}`}>
                {item.title}
              </span>
              <span className={`absolute inset-x-5 bottom-5 block transition-opacity duration-500 ${open ? "md:opacity-100 md:delay-300" : "md:opacity-0"}`}>
                <span className="block font-display text-3xl font-bold md:whitespace-nowrap md:text-5xl">{item.title}</span>
                <span className="mt-3 inline-block rounded-2xl border border-white/30 bg-white/15 px-4 py-2.5 text-sm backdrop-blur-md">{item.text}</span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

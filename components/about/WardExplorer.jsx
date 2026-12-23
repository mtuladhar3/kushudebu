"use client";

import { useState } from "react";
import Image from "next/image";
import { wards } from "@/data/aboutData";

const photo = (no) => `/images/dummy/wards/${no}.jpg`;

// Choose a ward from the list to see its photo, villages and figures.
export default function WardExplorer() {
  const [active, setActive] = useState(4);
  const ward = wards.find((item) => item.no === active);

  return (
    <div className="mt-14 grid gap-10 lg:grid-cols-2">
      <div className="hidden lg:block">
        <div className="sticky top-28 h-[min(40rem,calc(100svh-9rem))] overflow-hidden rounded-[2rem]">
          {wards.map((item) => (
            <Image key={item.no} src={photo(item.no)} alt="" fill sizes="640px" className={`object-cover transition-all duration-700 ${item.no === active ? "scale-100 opacity-100" : "scale-110 opacity-0"}`} />
          ))}
          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4 rounded-3xl border border-white/60 bg-white/85 p-6 backdrop-blur-md">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-red">Ward {ward.no}</p>
              <p className="mt-1 font-display text-3xl font-bold">{ward.name}</p>
            </div>
            <dl className="flex gap-6 text-right">
              {[["People", ward.population], ["Houses", ward.houses]].map(([label, value]) => (
                <div key={label} className="flex flex-col-reverse">
                  <dt className="text-xs text-muted">{label}</dt>
                  <dd className="font-display text-3xl font-bold tabular-nums">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <ul className="border-t border-brand/20">
        {wards.map((item) => {
          const open = item.no === active;
          return (
            <li key={item.no} className="border-b border-brand/20">
              <button
                type="button"
                aria-expanded={open}
                onClick={() => setActive(item.no)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setActive(item.no)}
                className="flex w-full items-baseline gap-4 py-5 text-left sm:gap-6"
              >
                <span className={`w-8 shrink-0 text-sm font-bold ${open ? "text-brand-red" : "text-muted"}`}>0{item.no}</span>
                <span className={`font-display text-3xl font-bold transition-all duration-300 sm:text-4xl ${open ? "translate-x-2" : "text-brand/45"}`}>{item.name}</span>
                <span aria-hidden="true" className={`ml-auto size-3 shrink-0 self-center rounded-full transition-colors ${open ? "bg-brand-red" : "bg-edge"}`} />
              </button>
              {/* Opens from no height to its own height */}
              <div className={`grid transition-all duration-500 ${open ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}>
                <div className="overflow-hidden">
                  <div className="pb-6 pl-12 sm:pl-16">
                    <div className="relative mb-4 h-52 overflow-hidden rounded-2xl lg:hidden">
                      <Image src={photo(item.no)} alt="" fill sizes="100vw" className="object-cover" />
                    </div>
                    {item.villages && <p className="leading-7">{item.villages}</p>}
                    <p className="mt-1 text-sm text-muted">
                      {item.population} people in {item.houses} houses
                    </p>
                    {item.notes && (
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {item.notes.map((note) => (
                          <li key={note} className="rounded-2xl border border-edge bg-mist px-4 py-2.5 text-xs font-medium">
                            {note}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

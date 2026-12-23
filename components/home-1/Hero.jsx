"use client";

import { useRef } from "react";
import Image from "next/image";
import Arrow from "./Arrow";
import RisingText from "./RisingText";
import { gsap, useGSAP, MOTION_OK } from "@/components/ui/gsap";
import { heroPills } from "@/data/home1Data";

const indents = ["", "lg:ml-5", "lg:ml-10"];

export default function Hero() {
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from("[data-rise]", { y: 24, autoAlpha: 0, duration: 0.8, stagger: 0.1, delay: 0.4, ease: "power3.out" });
        gsap.from("[data-pill]", { x: 60, autoAlpha: 0, duration: 0.8, stagger: 0.15, delay: 0.7, ease: "power3.out" });
        gsap.to("[data-arrow]", { y: 5, duration: 0.8, repeat: -1, yoyo: true, ease: "sine.inOut" });
        gsap.fromTo("[data-bg]", { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true } });
      });
    },
    { scope: ref }
  );

  return (
    <section id="top" ref={ref} className="px-4 pb-16 pt-4 sm:px-8 lg:pb-28">
      <div className="relative mx-auto flex min-h-[calc(100svh-6.5rem)] max-w-[1776px] flex-col justify-end overflow-hidden rounded-2xl p-5 pt-32 text-white sm:p-9 lg:min-h-[max(36rem,calc(100svh-6.5rem))]">
        {/* The photo is enlarged from a small file: replace it with an original 2000px wide or more */}
        <div data-bg className="absolute -inset-y-[6%] inset-x-0">
          <Image src="/images/dummy/hero/team.jpg" alt="Volunteers and staff at a community health camp" fill sizes="100vw" preload fetchPriority="high" quality={60} className="object-cover object-[45%_50%]" />
        </div>
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative max-w-2xl pb-20 lg:pb-4">
          <p data-rise className="inline-block rounded-full border border-white/50 bg-white/15 px-4 py-2 text-xs font-medium">Solukhumbu, Nepal</p>
          <RisingText as="h1" className="mt-5 text-[2.5rem] sm:text-6xl">
            Better Health Care for Remote Villages
          </RisingText>
          <p data-rise className="mt-5 max-w-lg leading-7 text-white/90">
            A non-profit, non-government organization assisting the disadvantaged, orphaned and remote villages of Solukhumbu.
          </p>
          <div data-rise className="mt-7 flex flex-wrap gap-3 text-sm font-semibold">
            <a href="/support" className="rounded-md border border-brand-red bg-brand-red px-6 py-3.5 text-white transition-colors hover:border-brand-sky hover:bg-brand-sky">
              Support Us
            </a>
            <a href="#projects" className="rounded-md border border-white/70 px-6 py-3.5 transition-colors hover:border-brand-sky hover:bg-brand-sky">
              Our Projects
            </a>
          </div>
        </div>

        <ul className="relative order-first mb-auto flex flex-wrap gap-2.5 pb-10 text-sm font-medium lg:absolute lg:right-[12%] lg:top-[20%] lg:block lg:space-y-4 lg:pb-0">
          {heroPills.map((pill, i) => (
            <li key={pill} data-pill className={`flex w-fit items-center gap-2 rounded-full border border-white/30 bg-black/40 px-4 py-2 ${indents[i]}`}>
              <span aria-hidden="true" className="size-2 rounded-full bg-brand-sky" />
              {pill}
            </li>
          ))}
        </ul>

        {/* Where the travelling photo starts. The photo itself lives in the About section. */}
        <div data-travel-start aria-hidden="true" className="absolute bottom-9 right-[12%] hidden h-48 w-80 lg:block" />

        <a href="#about" aria-label="Scroll to About Us" className="absolute bottom-5 left-1/2 flex h-16 w-11 -translate-x-1/2 items-center justify-center rounded-full border border-white/60 bg-white/20 transition-colors hover:bg-white hover:text-brand">
          <span data-arrow>
            <Arrow to="down" className="size-5" />
          </span>
        </a>
      </div>
    </section>
  );
}

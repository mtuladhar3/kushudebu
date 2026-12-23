"use client";

import { useRef, useState } from "react";
import Container from "@/components/ui/Container";
import HeroControls from "@/components/hero/HeroControls";
import HeroNext from "@/components/hero/HeroNext";
import HeroPhotos from "@/components/hero/HeroPhotos";
import HeroStats from "@/components/hero/HeroStats";
import HeroText from "@/components/hero/HeroText";
import { gsap, useGSAP, MOTION_OK } from "@/components/ui/gsap";
import { heroSlides } from "@/data/siteData";

const SECONDS = 6;
const BLINDS = 8;
const total = heroSlides.length;

// Comb-shaped clip: each blind has its own height, from 0 (closed) to 1 (open).
const blindsClip = (heights) => {
  const points = heights.flatMap((h, i) => {
    const y = (1 - h) * 100;
    return [`${(i / BLINDS) * 100}% ${y}%`, `${((i + 1) / BLINDS) * 100}% ${y}%`];
  });
  return `polygon(0% 100%, ${points.join(", ")}, 100% 100%)`;
};

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [resting, setResting] = useState(false); // pointer is on the controls, or keyboard focus is in the slider
  const ref = useRef(null);
  const startX = useRef(null);
  const previous = useRef(0);
  const change = useRef(null);
  const countdown = useRef(null);

  const go = (step) => setIndex((i) => (i + step + total) % total);

  // Slide change
  useGSAP(
    () => {
      const animate = window.matchMedia(MOTION_OK).matches;
      const frames = gsap.utils.toArray("[data-frame]");
      const texts = gsap.utils.toArray("[data-text]");
      const bars = gsap.utils.toArray("[data-bar]");
      const from = previous.current;
      previous.current = index;

      change.current?.kill();
      countdown.current?.kill();
      gsap.set(bars, { scaleX: 0 });

      frames.forEach((frame, i) => {
        gsap.set(frame, { zIndex: i === index ? 2 : i === from ? 1 : 0, autoAlpha: i === index || i === from ? 1 : 0, clipPath: "none" });
      });
      texts.forEach((text, i) => gsap.set(text, { autoAlpha: i === index ? 1 : 0 }));

      if (!animate) {
        gsap.set(bars[index], { scaleX: 1 });
        return;
      }

      const heights = Array(BLINDS).fill(0);
      const draw = () => gsap.set(frames[index], { clipPath: blindsClip(heights) });
      const timeline = gsap.timeline();
      draw();
      heights.forEach((_, i) => {
        timeline.to(heights, { [i]: 1, duration: 0.9, ease: "power3.inOut", onUpdate: draw }, i * 0.07);
      });
      timeline
        .set(frames[index], { clipPath: "none" })
        .fromTo(frames[index].querySelector("[data-zoom]"), { scale: 1.18 }, { scale: 1, duration: 1.8, ease: "power2.out" }, 0)
        .fromTo(texts[index].querySelectorAll("[data-line]"), { yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.1, ease: "power4.out" }, 0.25)
        .fromTo(texts[index].querySelectorAll("[data-fade]"), { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.1, ease: "power2.out" }, 0.55);
      change.current = timeline;

      countdown.current = gsap.fromTo(
        bars[index],
        { scaleX: 0 },
        { scaleX: 1, duration: SECONDS, ease: "none", onComplete: () => setIndex((i) => (i + 1) % total) }
      );
    },
    { dependencies: [index], scope: ref }
  );

  // Hold the countdown while paused. Declared second so it also applies to a new slide's countdown.
  useGSAP(() => {
    countdown.current?.paused(stopped || resting);
  }, { dependencies: [index, stopped, resting], scope: ref });

  return (
    <section
      ref={ref}
      id="top"
      aria-roledescription="carousel"
      aria-label="Introduction"
      className="relative flex min-h-svh flex-col overflow-hidden bg-deep text-white"
    >
      <h1 className="sr-only">Kushudebu Public Health Mission Nepal</h1>

      <div
        className="relative flex flex-1 touch-pan-y items-end pb-10 pt-[42svh] lg:items-center lg:pb-14 lg:pt-32"
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={(e) => {
          const moved = e.clientX - (startX.current ?? e.clientX);
          startX.current = null;
          if (e.pointerType !== "mouse" && Math.abs(moved) > 50) go(moved < 0 ? 1 : -1);
        }}
        onFocus={(e) => e.target.matches(":focus-visible") && setResting(true)}
        onBlur={() => setResting(false)}
      >
        <HeroPhotos slides={heroSlides} index={index} />

        <Container className="relative z-10">
          <HeroText slides={heroSlides} index={index} />
          <div
            className="mt-10 flex items-end justify-between gap-10 lg:mt-14"
            onPointerEnter={(e) => e.pointerType === "mouse" && setResting(true)}
            onPointerLeave={() => setResting(false)}
          >
            <HeroControls slides={heroSlides} index={index} stopped={stopped} onSelect={setIndex} onToggle={() => setStopped((v) => !v)} />
            <HeroNext slide={heroSlides[(index + 1) % total]} onClick={() => go(1)} />
          </div>
        </Container>
      </div>

      <HeroStats />
    </section>
  );
}

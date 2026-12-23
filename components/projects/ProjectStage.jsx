"use client";

import { useRef } from "react";
import Image from "next/image";
import CampArt from "@/components/illustrations/CampArt";
import DentalArt from "@/components/illustrations/DentalArt";
import ScholarArt from "@/components/illustrations/ScholarArt";
import TrainingArt from "@/components/illustrations/TrainingArt";
import { gsap, useGSAP, MOTION_OK } from "@/components/ui/gsap";

const arts = { camp: CampArt, dental: DentalArt, training: TrainingArt, scholar: ScholarArt };

export default function ProjectStage({ projects, active }) {
  const ref = useRef(null);
  const previous = useRef(active);
  const change = useRef(null);

  // The new picture wipes in from the list side, over the old one.
  useGSAP(
    () => {
      const scenes = gsap.utils.toArray("[data-scene]");
      const from = previous.current;
      previous.current = active;
      change.current?.kill();
      scenes.forEach((scene, i) => {
        gsap.set(scene, { zIndex: i === active ? 2 : i === from ? 1 : 0, autoAlpha: i === active || i === from ? 1 : 0, clipPath: "none" });
      });
      if (from === active || !window.matchMedia(MOTION_OK).matches) return;

      const scene = scenes[active];
      change.current = gsap
        .timeline()
        .fromTo(scene, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "power3.inOut" })
        .fromTo(scene.querySelector("[data-art]"), { scale: 1.15 }, { scale: 1, duration: 1.2, ease: "power3.out" }, 0.1);
      const badge = scene.querySelector("[data-badge]");
      if (badge) change.current.fromTo(badge, { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: "back.out(1.6)" }, 0.55);
    },
    { dependencies: [active], scope: ref }
  );

  // With a mouse, the layers shift by different amounts for depth.
  useGSAP(
    () => {
      gsap.matchMedia().add(`(pointer: fine) and ${MOTION_OK}`, () => {
        const box = ref.current;
        const layers = gsap.utils.toArray("[data-depth]").map((el) => ({
          depth: Number(el.dataset.depth) * 0.6,
          move: gsap.quickTo(el, "x", { duration: 0.8, ease: "power3.out" }),
        }));
        const onMove = (e) => {
          const rect = box.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          layers.forEach((layer) => layer.move(x * layer.depth));
        };
        const onLeave = () => layers.forEach((layer) => layer.move(0));
        box.addEventListener("pointermove", onMove);
        box.addEventListener("pointerleave", onLeave);
        return () => {
          box.removeEventListener("pointermove", onMove);
          box.removeEventListener("pointerleave", onLeave);
        };
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="relative isolate h-72 overflow-hidden rounded-xl sm:h-[26rem] lg:col-span-7 lg:h-full">
      {projects.map((project, i) => {
        const Art = arts[project.art];
        return (
          <div key={project.art} data-scene className={`absolute inset-0 ${i ? "invisible opacity-0" : ""}`}>
            <div data-art className="absolute inset-0">
              <Art />
            </div>
            {project.photo && (
              <figure data-badge className="absolute right-4 top-4 rounded-2xl bg-white p-1.5 sm:right-6 sm:top-6">
                <div className="relative h-20 w-24 overflow-hidden rounded-xl sm:h-32 sm:w-40">
                  <Image src={project.photo.src} alt={project.photo.note} fill sizes="160px" className="object-cover" />
                </div>
                <figcaption className="px-1 pb-0.5 pt-1.5 text-center font-note text-[10px] italic sm:text-xs">{project.photo.note}</figcaption>
              </figure>
            )}
          </div>
        );
      })}
    </div>
  );
}

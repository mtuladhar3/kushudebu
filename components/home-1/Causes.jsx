"use client";

import { useRef } from "react";
import ArrowButton from "./ArrowButton";
import SectionTop from "./SectionTop";
import ContributeRow from "@/components/cards/ContributeRow";
import Container from "@/components/ui/Container";
import { gsap, useGSAP, MOTION_OK } from "@/components/ui/gsap";
import { contributions } from "@/data/siteData";

// Rows stack: each one sticks while the next slides over it (the sticking itself is CSS,
// see ContributeRow). Here the covered rows shrink back a little for depth.
export default function Causes() {
  const ref = useRef(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const rows = gsap.utils.toArray("[data-row]");
        rows.slice(0, -1).forEach((row, i) => {
          gsap.to(row.querySelector("[data-inner]"), {
            scale: 1 - (rows.length - 1 - i) * 0.025,
            ease: "none",
            scrollTrigger: { trigger: rows[i + 1], start: "top bottom", end: "top 15%", scrub: true },
          });
        });
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="contribute" className="bg-white py-20 sm:py-28">
      <Container>
        <SectionTop
          onWhite
          tag="Ways to Help"
          title="Four Ways to Support the Mission"
          text="Give money, send supplies, become a sponsor or join us as a volunteer."
          action={<ArrowButton href="/contact">Contact Us</ArrowButton>}
        />

        <ul className="mt-12 [&>li+li]:mt-10">
          {contributions.map((item, i) => (
            <ContributeRow key={item.title} {...item} index={i} flipped={i % 2 === 1} />
          ))}
        </ul>
      </Container>
    </section>
  );
}

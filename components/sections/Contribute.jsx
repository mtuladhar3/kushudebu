"use client";

import { useRef } from "react";
import Container from "@/components/ui/Container";
import SectionIntro from "@/components/ui/SectionIntro";
import ContributeRow from "@/components/cards/ContributeRow";
import { gsap, useGSAP, MOTION_OK } from "@/components/ui/gsap";
import { contributions } from "@/data/siteData";

// Rows stack: each one sticks while the next slides over it (the sticking itself is CSS,
// see ContributeRow). Here the covered rows shrink back a little for depth.
export default function Contribute() {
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
    <section ref={ref} id="contribute" className="bg-cream py-20 sm:py-28">
      <Container>
        <SectionIntro tag="Get involved" tone="bg-accent" title="Four ways, one mission.">
          <p>Money, medicine, long-term sponsorship or your own time. Each one helps the programme continue.</p>
        </SectionIntro>
        <ul className="[&>li+li]:mt-10">
          {contributions.map((item, i) => (
            <ContributeRow key={item.title} {...item} index={i} flipped={i % 2 === 1} />
          ))}
        </ul>
      </Container>
    </section>
  );
}

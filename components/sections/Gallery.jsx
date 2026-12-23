"use client";

import { useRef } from "react";
import Container from "@/components/ui/Container";
import SectionIntro from "@/components/ui/SectionIntro";
import { gsap, useGSAP, MOTION_OK } from "@/components/ui/gsap";
import GalleryTile from "@/components/cards/GalleryTile";
import { galleryItems } from "@/data/siteData";

// The two sharpest photos lead; the rest sit in a row of four.
const order = ["/images/dummy/clinic.jpg", "/images/dummy/village.jpg", "/images/dummy/team.jpg", "/images/dummy/health-camp.jpg", "/images/dummy/activities.jpg", "/images/dummy/dental-camp.jpg"];
const photos = order.map((src) => galleryItems.find((item) => item.src === src));

export default function Gallery() {
  const ref = useRef(null);

  // Each photo is unveiled like a curtain lifting.
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.utils.toArray("[data-tile]").forEach((tile, i) => {
          gsap.from(tile, {
            clipPath: "inset(100% 0% 0% 0% round 16px)",
            duration: 1.1,
            delay: (i < 2 ? i : i - 2) * 0.12,
            ease: "power4.inOut",
            clearProps: "clipPath",
            scrollTrigger: { trigger: tile, start: "top 88%", once: true },
          });
        });
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="gallery" className="bg-white py-20 sm:py-28">
      <Container>
        <SectionIntro tag="Photo gallery" title="The people behind the work.">
          <p>Health camps, dental camps and daily life around Junbesi.</p>
        </SectionIntro>
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {photos.map((item, i) => (
            <GalleryTile key={item.src} {...item} large={i < 2} />
          ))}
        </ul>
      </Container>
    </section>
  );
}

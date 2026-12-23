import Image from "next/image";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import Tag from "@/components/ui/Tag";
import CurvedRibbon from "@/components/ui/CurvedRibbon";
import FocusCard from "@/components/cards/FocusCard";
import { focusAreas } from "@/data/siteData";

export default function Focus() {
  return (
    <section className="relative bg-deep py-20 text-white sm:pb-44 sm:pt-28">
      <Image src="/images/dummy/village.jpg" alt="" fill sizes="100vw" className="object-cover opacity-30" />
      <Container className="relative z-20">
        <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1.25fr_1fr]">
          <div data-reveal-item className="flex flex-col items-center justify-center rounded-xl bg-deep p-10 text-center sm:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <Tag tone="bg-accent">What we do</Tag>
            <h2 className="mt-6 text-4xl font-semibold leading-[1.05] sm:text-5xl">Where the mission works.</h2>
          </div>
          {focusAreas.map((area) => (
            <FocusCard key={area.title} {...area} />
          ))}
        </Reveal>
      </Container>

      {/* Sits on the boundary with the next section, passing behind the cards */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 translate-y-[30%] overflow-hidden">
        <CurvedRibbon
          id="focus-ribbon"
          words={["For Every Child", "For Every Family", "For Every Community"]}
          path="M-100 260 C 320 300, 820 90, 1540 70"
          className="relative left-1/2 block w-full min-w-[1000px] -translate-x-1/2"
        />
      </div>
    </section>
  );
}

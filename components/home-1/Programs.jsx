import Image from "next/image";
import Link from "next/link";
import Arrow from "./Arrow";
import ArrowButton from "./ArrowButton";
import SectionTop from "./SectionTop";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { programs } from "@/data/home1Data";

export default function Programs() {
  return (
    <section id="projects" className="py-20 sm:py-28">
      <Container>
        <SectionTop centered tag="Our Projects" title="Care That Reaches the Village" text="Health camps, dental care, training and scholarships for the villages of Solukhumbu." />

        <Reveal className="mt-12 grid gap-6 md:grid-cols-3">
          {programs.map(({ art, href, title, text }, i) => (
            <article key={title} data-reveal-item className={`group relative flex min-h-[30rem] flex-col justify-between overflow-hidden rounded-3xl p-4 ${i === 1 ? "md:translate-y-8" : ""}`}>
              <Image src={`/images/dummy/cards/${art}.jpg`} alt="" fill sizes="(min-width: 768px) 420px, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <span aria-hidden="true" className="relative self-start rounded-full border border-white/40 bg-black/30 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md">
                0{i + 1}
              </span>
              <div className="relative rounded-2xl border border-white/60 bg-white/85 p-5 backdrop-blur-md">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-xl font-semibold leading-snug">{title}</h3>
                  <Link href={href} aria-label={`More about ${title}`} className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-red text-white transition-colors group-hover:bg-brand-sky">
                    <Arrow to="right" />
                  </Link>
                </div>
                <p className="mt-2 text-sm leading-6 text-muted">{text}</p>
              </div>
            </article>
          ))}
        </Reveal>

        <div className="mt-10 text-center md:mt-20">
          <ArrowButton href="/projects">See All Projects</ArrowButton>
        </div>
      </Container>
    </section>
  );
}

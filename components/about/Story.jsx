import Image from "next/image";
import SectionTop from "@/components/home-1/SectionTop";
import Container from "@/components/ui/Container";
import Parallax from "@/components/ui/Parallax";
import Reveal from "@/components/ui/Reveal";

// A long text block beside a framed photo. `flipped` puts the photo on the left and uses a white background.
export default function Story({ id, tag, title, paragraphs, image, alt, flipped = false, children }) {
  const [lead, ...rest] = paragraphs;

  return (
    <section id={id} className={`overflow-hidden py-16 sm:py-28 ${flipped ? "bg-white" : ""}`}>
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionTop onWhite={flipped} tag={tag} title={title} />
            <Reveal className="mt-6 space-y-4 leading-7 text-muted">
              <p data-reveal-item className="border-l-2 border-brand-red pl-5 text-lg font-medium leading-8 text-brand">
                {lead}
              </p>
              {rest.map((paragraph) => (
                <p key={paragraph} data-reveal-item>
                  {paragraph}
                </p>
              ))}
              {children}
            </Reveal>
          </div>

          <Reveal className={`relative lg:col-span-6 ${flipped ? "lg:order-first" : ""}`}>
            {/* Offset outline behind the photo */}
            <span aria-hidden="true" className={`absolute inset-0 rounded-[2rem] border border-brand/30 ${flipped ? "-translate-x-4 translate-y-4" : "translate-x-4 translate-y-4"}`} />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] sm:aspect-[5/4] lg:aspect-[4/5] xl:aspect-square">
              <Parallax>
                <Image src={image} alt={alt} fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
              </Parallax>
              <p className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/40 bg-black/35 px-4 py-2 text-xs font-medium text-white backdrop-blur-md">
                <span aria-hidden="true" className="size-2 rounded-full bg-brand-sky" />
                {tag}
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

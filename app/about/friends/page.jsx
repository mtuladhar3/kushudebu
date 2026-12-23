import Image from "next/image";
import Link from "next/link";
import PageTitle from "@/components/about/PageTitle";
import SectionTop from "@/components/home-1/SectionTop";
import Container from "@/components/ui/Container";
import Contours from "@/components/ui/Contours";
import Reveal from "@/components/ui/Reveal";
import { craft, groups, newsletter, story, training, visit } from "@/data/friendsData";

export const metadata = {
  title: "Friends of Junbesi and Craft Nepal N.Z. | Kushudebu Public Health Mission Nepal",
  description: "News and stories from the supporters of the Junbesi Health Centre.",
};

export default function FriendsPage() {
  return (
    <>
      <PageTitle image="/images/dummy/cards/volunteer.jpg" title="Friends of Junbesi and Craft Nepal N.Z." text="Supporters who stand with the community of Junbesi." />

      {/* The two groups */}
      <section className="py-16 sm:py-24">
        <Container>
          <Reveal className="grid gap-6 lg:grid-cols-2">
            {groups.map((group, i) => (
              <a key={group.id} data-reveal-item href={`#${group.id}`} className={`relative flex flex-col overflow-hidden rounded-[2rem] p-8 text-white sm:p-12 ${i ? "bg-brand-red" : "bg-brand"}`}>
                <Contours className="-right-40 -top-40 size-[30rem] text-white/20" />
                <h2 className="relative text-3xl font-bold sm:text-4xl">{group.name}</h2>
                <p className="relative mt-4 max-w-md leading-7 text-white/85">{group.text}</p>
                <p className="relative mt-12 border-t border-white/25 pt-6">
                  <span className="block font-display text-5xl font-bold sm:text-7xl">{group.figure}</span>
                  <span className="mt-2 block text-sm text-white/80">{group.caption}</span>
                </p>
              </a>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* Newsletter: contents stay in view beside the articles */}
      <section id="friends" className="bg-white py-16 sm:py-24">
        <Container>
          <SectionTop onWhite tag="Newsletter, July 2009" title="News From Junbesi" />
          <div className="mt-12 grid gap-12 lg:grid-cols-[17rem_1fr]">
            <nav aria-label="In this newsletter" className="hidden self-start lg:sticky lg:top-28 lg:block">
              <ol className="border-l border-edge">
                {newsletter.map((article) => (
                  <li key={article.id}>
                    <a href={`#${article.id}`} className="-ml-px block border-l-2 border-transparent py-2.5 pl-5 text-sm font-semibold text-muted transition-colors hover:border-brand-red hover:text-brand">
                      {article.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div>
              {newsletter.map((article, i) => (
                <article key={article.id} id={article.id} className="grid scroll-mt-28 gap-4 border-t border-brand/20 py-10 first:border-0 first:pt-0 sm:grid-cols-[6rem_1fr]">
                  <span aria-hidden="true" className="font-display text-5xl font-bold text-brand/20">0{i + 1}</span>
                  <Reveal>
                    <h3 className="text-2xl font-semibold sm:text-3xl">{article.title}</h3>
                    <div className="mt-4 max-w-2xl space-y-4 leading-7 text-muted">
                      {article.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                    {article.quote && <p className="mt-8 font-note text-2xl italic leading-relaxed text-brand-red sm:text-3xl">“{article.quote}”</p>}
                  </Reveal>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Training programme */}
      <section className="relative overflow-hidden bg-brand py-16 text-white sm:py-24">
        <Contours className="-bottom-72 -left-40 size-[46rem] text-white/15" />
        <Container className="relative">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-brand-sky">Grow your own</p>
              <h2 className="mt-4 text-3xl font-bold sm:text-5xl">Junbesi Education and Health Training Programme</h2>
              <div className="mt-6 space-y-4 leading-7 text-white/85">
                {training.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <div className="self-center">
              <Reveal className="grid grid-cols-2 gap-px overflow-hidden rounded-[2rem] border border-white/20 bg-white/20">
                {training.figures.map((item) => (
                  <p key={item.label} data-reveal-item className="bg-brand p-6 sm:p-8">
                    <span className="block font-display text-3xl font-bold sm:text-5xl">{item.value}</span>
                    <span className="mt-2 block text-sm text-white/75">{item.label}</span>
                  </p>
                ))}
              </Reveal>
              <p className="mt-6 text-sm leading-6 text-white/70">{training.note}</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Long read */}
      <section className="bg-white py-16 sm:py-28">
        <Container>
          <header className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-red">A trekker’s story</p>
            <h2 className="mt-4 text-4xl font-bold sm:text-6xl">{story.title}</h2>
            <p className="mt-5 text-sm text-muted">{story.byline}</p>
            <p className="mt-8 font-note text-xl italic leading-relaxed sm:text-2xl">{story.opening}</p>
          </header>

          <div className="relative mt-12 aspect-[16/10] overflow-hidden rounded-[2rem] sm:aspect-[21/9]">
            <Image src="/images/dummy/journey/walk.jpg" alt="" fill sizes="100vw" className="object-cover" />
          </div>

          <div className="mx-auto mt-14 max-w-4xl space-y-12">
            {story.parts.map((part) => (
              <div key={part.heading} className="grid gap-4 md:grid-cols-[14rem_1fr] md:gap-10">
                <h3 className="self-start text-xl font-semibold md:sticky md:top-28">
                  <span aria-hidden="true" className="mb-3 block h-1 w-10 rounded-full bg-brand-red" />
                  {part.heading}
                </h3>
                <Reveal className="space-y-4 leading-8 text-muted">
                  {part.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </Reveal>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Craft Nepal */}
      <section id="craft" className="py-16 sm:py-24">
        <Container>
          <SectionTop centered tag="July 2009" title="Craft Nepal N.Z." text="Crafts sold in New Zealand, with the profits sent to the Health Centre at Junbesi." />
          <Reveal className="mt-14 grid gap-8 md:grid-cols-3">
            {craft.steps.map((step) => (
              <div key={step.year} data-reveal-item className="border-t-2 border-brand pt-6">
                <p className="font-display text-5xl font-bold text-brand-red">{step.year}</p>
                <p className="mt-4 text-sm leading-7 text-muted">{step.text}</p>
              </div>
            ))}
          </Reveal>
          <Reveal className="mt-14 flex flex-col gap-3 lg:flex-row">
            {craft.products.map((product) => (
              <article key={product.name} data-reveal-item className="group flex-1 rounded-[2rem] border border-edge bg-white p-8 transition-all duration-500 hover:border-brand hover:bg-brand hover:text-white lg:hover:flex-[1.6]">
                <h3 className="text-2xl font-semibold">{product.name}</h3>
                <p className="mt-3 text-sm leading-6 opacity-75">{product.text}</p>
              </article>
            ))}
          </Reveal>
        </Container>
      </section>

      {/* 2011 visit */}
      <section className="bg-white py-16 sm:py-24">
        <Container>
          <div className="grid overflow-hidden rounded-[2rem] border border-edge lg:grid-cols-2">
            <div className="relative min-h-80">
              <Image src="/images/dummy/journey/trail.jpg" alt="" fill sizes="(min-width: 1024px) 640px, 100vw" className="object-cover" />
            </div>
            <div className="p-8 sm:p-12">
              <h2 className="text-2xl font-bold sm:text-4xl">{visit.title}</h2>
              <div className="mt-5 space-y-4 leading-7 text-muted">
                {visit.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <Link href="/support" className="mt-8 inline-block rounded-md bg-brand-red px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-sky">
                Support the Mission
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

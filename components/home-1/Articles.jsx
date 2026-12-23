import Image from "next/image";
import Link from "next/link";
import ArrowButton from "./ArrowButton";
import SectionTop from "./SectionTop";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { posts } from "@/data/newsData";

export default function Articles() {
  return (
    <section id="news" className="py-20 sm:py-28">
      <Container>
        <SectionTop tag="News and Events" title="Latest From the Mission" text="Camps, meetings and stories from Junbesi." action={<ArrowButton href="/news">View All News</ArrowButton>} />

        {/* The newest story is large; the others sit beside it */}
        <Reveal className="mt-12 grid gap-6 lg:grid-cols-2">
          {posts.slice(0, 3).map((item, i) => (
            <article key={item.title} data-reveal-item className={`group rounded-3xl border border-edge bg-white p-3 transition-colors duration-300 hover:border-brand ${i === 0 ? "flex flex-col lg:row-span-2" : "grid gap-4 sm:grid-cols-[14rem_1fr]"}`}>
              <div className={`relative overflow-hidden rounded-2xl ${i === 0 ? "min-h-72 flex-1" : "min-h-52"}`}>
                <Image src={item.image} alt="" fill sizes={i === 0 ? "(min-width: 1024px) 640px, 100vw" : "(min-width: 640px) 240px, 100vw"} className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <p className="absolute left-3 top-3 rounded-full border border-white/60 bg-white/85 px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md">{item.category}</p>
              </div>
              <div className="flex flex-col items-start px-2 pb-2 pt-3 sm:justify-center sm:py-3">
                <h3 className={`font-semibold leading-snug ${i === 0 ? "text-2xl sm:text-3xl" : "text-xl"}`}>{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.excerpt}</p>
                <Link href={`/news/${item.slug}`} aria-label={`Read more: ${item.title}`} className="mt-4 rounded-md bg-brand-red px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-sky">
                  Read More
                </Link>
              </div>
            </article>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}

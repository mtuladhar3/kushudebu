import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleBody, { headingId } from "@/components/news/ArticleBody";
import CopyLink from "@/components/news/CopyLink";
import NewsCard from "@/components/news/NewsCard";
import Container from "@/components/ui/Container";
import { posts } from "@/data/newsData";

const find = (slug) => posts.find((post) => post.slug === slug);

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const post = find((await params).slug);
  return post ? { title: `${post.title} | KPHMN`, description: post.excerpt } : {};
}

export default function NewsDetailPage({ params }) {
  return <Suspense fallback={<div className="min-h-screen bg-white" />}>{params.then(({ slug }) => <Article slug={slug} />)}</Suspense>;
}

function Article({ slug }) {
  const post = find(slug);
  if (!post) notFound();

  const sections = post.body.filter((block) => block.type === "h2");
  const others = posts.filter((other) => other !== post);
  const words = post.body.flatMap((block) => [block.text, ...(block.items ?? [])]).join(" ").split(/\s+/).length;
  const card = "rounded-3xl border border-edge p-6";
  const label = "text-xs font-semibold uppercase tracking-wider text-brand";

  return (
    <div className="bg-white">
      <Container>
        <header className="pb-10 pt-10 sm:pt-16">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-muted">
            <Link href="/" className="hover:text-brand-red">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/news" className="hover:text-brand-red">News and Events</Link>
          </nav>
          <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-edge bg-mist px-4 py-2 text-xs font-semibold uppercase tracking-wider">
            <span aria-hidden="true" className="size-2 rounded-full bg-brand-red" />
            {post.category}
          </p>
          <h1 className="mt-5 max-w-4xl text-[2.25rem] font-bold leading-[1.12] sm:text-5xl lg:text-6xl">{post.title}</h1>
          <p className="mt-5 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted">
            <time dateTime={post.date}>{post.dateLabel}</time>
            <span aria-hidden="true">•</span>
            <span>{Math.max(1, Math.round(words / 200))} min read</span>
          </p>
        </header>

        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] sm:aspect-[21/9]">
          <Image src={post.image} alt="" fill sizes="(min-width: 1280px) 1200px, 100vw" preload className="object-cover" />
        </div>

        <div className="grid grid-cols-1 gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
          <article className="min-w-0">
            {post.sample && <p className="mb-8 rounded-2xl border border-dashed border-brand-red bg-mist p-4 text-sm font-semibold text-brand">Sample article: the text and figures on this page are placeholders, not a real report.</p>}
            <ArticleBody blocks={post.body} />
          </article>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            {sections.length > 0 && (
              <nav aria-label="On this page" className={card}>
                <p className={label}>On this page</p>
                <ul className="mt-3 text-sm font-semibold text-muted">
                  {sections.map(({ text }) => (
                    <li key={text} className="border-t border-edge first:border-0">
                      <a href={`#${headingId(text)}`} className="block py-3 hover:text-brand-red">{text}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            <div className={card}>
              <p className={label}>Recent news</p>
              <ul className="mt-4 space-y-4">
                {others.slice(0, 3).map((other) => (
                  <li key={other.slug}>
                    <Link href={`/news/${other.slug}`} className="group flex items-center gap-4">
                      <span className="relative size-16 shrink-0 overflow-hidden rounded-xl">
                        <Image src={other.image} alt="" fill sizes="64px" className="object-cover" />
                      </span>
                      <span className="text-sm font-semibold leading-snug text-brand group-hover:text-brand-red">{other.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className={card}>
              <p className={`${label} mb-4`}>Share this story</p>
              <CopyLink />
            </div>
          </aside>
        </div>

        <section aria-labelledby="more-news" className="border-t border-edge pb-24 pt-14">
          <h2 id="more-news" className="text-3xl font-bold">More News</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Same category first */}
            {[...others].sort((a, b) => (b.category === post.category) - (a.category === post.category)).slice(0, 3).map((other) => (
              <li key={other.slug}>
                <NewsCard post={other} />
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";

// The whole card is one link.
export default function NewsCard({ post }) {
  return (
    <article className="h-full">
      <Link href={`/news/${post.slug}`} className={`group grid h-full content-start gap-2 rounded-3xl border border-edge bg-white p-3 transition-colors duration-300 hover:border-brand`}>
        <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl">
          <Image src={post.image} alt="" fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
          <span className="absolute left-3 top-3 rounded-full border border-white/60 bg-white/85 px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md">{post.category}</span>
        </span>
        <span className="flex flex-col px-3 pb-3 pt-3">
          <time dateTime={post.date} className="text-xs font-semibold uppercase tracking-wider text-muted">{post.dateLabel}</time>
          <h3 className="mt-3 text-xl font-semibold leading-snug">{post.title}</h3>
          <span className="mt-3 text-sm leading-6 text-muted">{post.excerpt}</span>
          <span className="mt-5 text-sm font-semibold text-brand-red group-hover:text-brand-sky">Read more →</span>
        </span>
      </Link>
    </article>
  );
}

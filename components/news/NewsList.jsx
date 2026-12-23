"use client";

import { useState } from "react";
import NewsCard from "./NewsCard";

export default function NewsList({ posts }) {
  const [query, setQuery] = useState("");
  const words = query.trim().toLowerCase();
  const shown = posts.filter((post) => `${post.title} ${post.excerpt}`.toLowerCase().includes(words));

  return (
    <>
      <div className="flex justify-end">
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search news" aria-label="Search news" className="w-full rounded-full border border-edge bg-white px-5 py-3 text-sm outline-none focus:border-brand sm:w-72" />
      </div>

      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((post) => (
          <li key={post.slug}>
            <NewsCard post={post} />
          </li>
        ))}
      </ul>
      {shown.length === 0 && <p role="status" className="rounded-2xl border border-edge p-10 text-center text-muted">No news matches your search.</p>}
    </>
  );
}

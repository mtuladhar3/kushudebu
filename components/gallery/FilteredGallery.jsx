"use client";

import { useState } from "react";
import PhotoGallery from "@/components/about/PhotoGallery";

export default function FilteredGallery({ photos }) {
  const [filter, setFilter] = useState("All");
  const filters = ["All", ...new Set(photos.map((photo) => photo.category))];
  const shown = filter === "All" ? photos : photos.filter((photo) => photo.category === filter);

  return (
    <>
      <div className="mb-10 flex flex-wrap justify-center gap-2">
        {filters.map((name) => (
          <button key={name} type="button" onClick={() => setFilter(name)} aria-pressed={name === filter} className={`rounded-full border px-5 py-3 text-sm font-semibold transition-colors ${name === filter ? "border-brand bg-brand text-white" : "border-edge bg-white hover:border-brand-sky"}`}>
            {name}
          </button>
        ))}
      </div>
      <PhotoGallery key={filter} photos={shown} />
    </>
  );
}

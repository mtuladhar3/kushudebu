"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Arrow from "@/components/home-1/Arrow";

const control = "grid size-12 place-items-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-brand-red";

// Photo columns. Choosing one opens it large in a popup with previous and next.
export default function PhotoGallery({ photos }) {
  const dialog = useRef(null);
  const [index, setIndex] = useState(0);
  const photo = photos[index];

  const open = (i) => {
    setIndex(i);
    dialog.current.showModal();
  };
  const step = (by) => setIndex((i) => (i + by + photos.length) % photos.length);

  return (
    <>
      <ul className="columns-2 gap-4 lg:columns-4">
        {photos.map((item, i) => (
          <li key={item.src} className="mb-4 break-inside-avoid">
            <button type="button" onClick={() => open(i)} aria-label={`View photo: ${item.caption}`} className={`group relative block w-full overflow-hidden rounded-3xl ${item.tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
              <Image src={item.src} alt={item.caption} fill sizes="(min-width: 1024px) 320px, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
              <span className="absolute inset-x-3 bottom-3 translate-y-3 rounded-2xl border border-white/60 bg-white/85 px-4 py-2.5 text-left text-xs font-semibold opacity-0 backdrop-blur-md transition group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                {item.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* The dialog element handles Escape and keeps keyboard focus inside */}
      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onClick={(e) => e.target === e.currentTarget && dialog.current.close()}
        className="m-auto h-dvh max-h-none w-screen max-w-none bg-transparent p-4 backdrop:bg-black/90 sm:p-8"
      >
        {/* Clicking the empty space around the photo closes the viewer */}
        <div className="flex h-full flex-col gap-4" onClick={(e) => e.target === e.currentTarget && dialog.current.close()}>
          <div className="flex items-center justify-between text-white">
            <p aria-live="polite" className="text-sm font-semibold">
              {index + 1} / {photos.length}
            </p>
            <button type="button" onClick={() => dialog.current.close()} aria-label="Close" className={control}>
              <svg viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" className="size-4">
                <path d="m3 3 10 10M13 3 3 13" />
              </svg>
            </button>
          </div>

          <div className="relative min-h-0 flex-1">
            <Image key={photo.src} src={photo.src} alt={photo.caption} fill sizes="100vw" className="object-contain" />
          </div>

          <div className="flex items-center justify-center gap-5 text-white">
            <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={control}>
              <span className="-scale-x-100">
                <Arrow to="right" className="size-4" />
              </span>
            </button>
            <p className="min-w-0 max-w-md flex-1 text-center text-sm font-medium">{photo.caption}</p>
            <button type="button" onClick={() => step(1)} aria-label="Next photo" className={control}>
              <Arrow to="right" className="size-4" />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}

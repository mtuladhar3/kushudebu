"use client";

import { useRef, useState } from "react";
import Image from "next/image";

// Accepts watch, youtu.be, shorts and embed links.
const youtubeId = (url) => url.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/)?.[1];

const Play = ({ large }) => (
  <span aria-hidden="true" className={`grid place-items-center rounded-full bg-brand-red text-white ring-8 ring-white/30 transition-transform duration-300 group-hover:scale-110 group-hover:bg-brand-sky ${large ? "size-20" : "size-14"}`}>
    <svg viewBox="0 0 16 16" fill="currentColor" className={large ? "size-7" : "size-5"}>
      <path d="M4 2.5v11l9.5-5.500z" />
    </svg>
  </span>
);

// The first video is large. Choosing one plays it in a popup.
export default function VideoGallery({ videos }) {
  const dialog = useRef(null);
  const [playing, setPlaying] = useState(null);

  const play = (video) => {
    setPlaying(video);
    dialog.current.showModal();
  };

  return (
    <>
      <ul className="grid gap-6 md:grid-cols-3">
        {videos.map((video, i) => (
          <li key={video.title} className={i === 0 ? "md:col-span-3" : ""}>
            <button type="button" onClick={() => play(video)} className="group block w-full rounded-[2rem] border border-edge bg-white p-3 text-left transition-colors hover:border-brand">
              <span className={`relative flex items-center justify-center overflow-hidden rounded-3xl ${i === 0 ? "aspect-video lg:aspect-[21/9]" : "aspect-video"}`}>
                <Image src={video.image} alt="" fill sizes={i === 0 ? "(min-width: 1280px) 1200px, 100vw" : "(min-width: 768px) 400px, 100vw"} className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute inset-0 bg-brand/30" />
                <span className="relative">
                  <Play large={i === 0} />
                </span>
              </span>
              <span className="block px-2 pb-2 pt-4">
                <span className={`block font-display font-bold ${i === 0 ? "text-2xl sm:text-3xl" : "text-lg"}`}>{video.title}</span>
                <span className="mt-1 block text-sm text-muted">{video.text}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* Closing removes the player, which stops the video */}
      <dialog ref={dialog} aria-label="Video player" onClose={() => setPlaying(null)} onClick={(e) => e.target === e.currentTarget && dialog.current.close()} className="m-auto w-[min(64rem,calc(100vw-2rem))] max-w-none bg-transparent backdrop:bg-black/90">
        <div className="flex items-center justify-between gap-4 pb-3 text-white">
          <p className="text-sm font-semibold">{playing?.title}</p>
          <button type="button" onClick={() => dialog.current.close()} className="rounded-full border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-brand-red">
            Close
          </button>
        </div>
        {playing && (
          <iframe src={`https://www.youtube-nocookie.com/embed/${youtubeId(playing.url)}?autoplay=1&rel=0`} title={playing.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" className="aspect-video w-full rounded-2xl bg-black" />
        )}
      </dialog>
    </>
  );
}

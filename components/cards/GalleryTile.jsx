import Image from "next/image";

export default function GalleryTile({ src, title, year, large }) {
  return (
    <li data-tile className={`group relative aspect-4/3 overflow-hidden rounded-2xl ${large ? "col-span-2" : ""}`}>
      <Image
        src={src}
        alt={title}
        fill
        sizes={large ? "(min-width: 1024px) 592px, 100vw" : "(min-width: 1024px) 288px, 50vw"}
        className="object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-deep/90 to-transparent p-4 pt-12 text-white">
        <span className="block font-display text-sm font-semibold sm:text-lg">{title}</span>
        <span className="block text-xs text-white/75">{year}</span>
      </span>
    </li>
  );
}

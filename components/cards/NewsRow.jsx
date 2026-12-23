import Image from "next/image";

// One full-width story. On hover a navy fill sweeps up behind it.
export default function NewsRow({ category, title, excerpt, image }) {
  return (
    <article data-reveal-item className="border-b border-line">
      <a href="#" className="group relative grid items-center gap-5 overflow-hidden py-6 transition-colors duration-500 hover:text-white focus-visible:text-white sm:grid-cols-[10rem_1fr_auto] sm:gap-10 sm:px-6">
        <span aria-hidden="true" className="absolute inset-0 translate-y-full bg-deep transition-transform duration-500 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0" />

        {/* Kept small: the current photos are only about 160px wide */}
        <span className="relative block h-[7.5rem] w-40 overflow-hidden rounded-xl">
          <Image src={image} alt="" fill sizes="160px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
        </span>

        <span className="relative">
          <span className="text-[11px] font-bold uppercase tracking-widest text-accent group-hover:text-[#f0a58f] group-focus-visible:text-[#f0a58f]">
            {category}
          </span>
          <h3 className="mt-2 text-2xl font-semibold leading-tight sm:text-3xl">{title}</h3>
          <span className="mt-2 block max-w-2xl text-sm leading-6 opacity-70">{excerpt}</span>
        </span>

        <span aria-hidden="true" className="relative grid size-12 place-items-center rounded-full border border-current text-lg transition-transform duration-500 group-hover:rotate-45 max-sm:hidden">
          ↗
        </span>
      </a>
    </article>
  );
}

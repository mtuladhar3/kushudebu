import Image from "next/image";
import Contours from "@/components/ui/Contours";
import Reveal from "@/components/ui/Reveal";

// Portrait cards. A person without a `photo` shows a silhouette.
export default function People({ people }) {
  return (
    <Reveal className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {people.map((person) => (
        <article key={person.role} data-reveal-item className="group rounded-3xl border border-edge bg-white p-3 transition-colors duration-300 hover:border-brand">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-mist text-brand/15 transition-colors duration-500 group-hover:bg-brand group-hover:text-white/20">
            <Contours className="-right-24 -top-24 size-96 transition-transform duration-700 group-hover:rotate-45" />
            {person.photo ? (
              <Image src={person.photo} alt={person.name} fill sizes="(min-width: 1024px) 300px, 100vw" className="object-cover" />
            ) : (
              <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-x-0 bottom-0 fill-edge">
                <circle cx="50" cy="38" r="18" />
                <path d="M16 100c0-24 15-38 34-38s34 14 34 38z" />
              </svg>
            )}
            <p className="absolute left-3 top-3 rounded-full bg-brand-red px-3 py-1.5 text-[11px] font-semibold text-white">{person.role}</p>
          </div>
          <div className="px-2 pb-2 pt-4">
            <h3 className="text-lg font-semibold">{person.name}</h3>
            {person.duty && <p className="mt-2 text-sm leading-6 text-muted">{person.duty}</p>}
          </div>
        </article>
      ))}
    </Reveal>
  );
}

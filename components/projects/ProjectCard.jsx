import Image from "next/image";
import Link from "next/link";

export function StatusBadge({ status, className = "" }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border border-edge bg-white px-3.5 py-1.5 text-xs font-semibold ${className}`}>
      <span aria-hidden="true" className={`size-2 rounded-full ${status === "Ongoing" ? "bg-brand-sky" : "bg-brand-red"}`} />
      {status}
    </span>
  );
}

export default function ProjectCard({ project }) {
  const [label, value] = Object.entries(project.facts)[0];

  return (
    <article className="h-full">
      <Link href={`/projects/${project.slug}`} className="group flex h-full flex-col rounded-3xl border border-edge bg-white p-3 transition-colors duration-300 hover:border-brand">
        <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl">
          <Image src={project.image} alt="" fill sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
          <StatusBadge status={project.status} className="absolute left-3 top-3" />
        </span>
        <span className="flex flex-1 flex-col px-3 pb-3 pt-6">
          <span className="text-xs font-semibold uppercase tracking-wider text-muted">{label}: {value}</span>
          <h3 className="mt-3 text-xl font-semibold leading-snug">{project.title}</h3>
          <span className="mt-3 text-sm leading-6 text-muted">{project.summary}</span>
          <span className="mt-auto pt-5 text-sm font-semibold text-brand-red group-hover:text-brand-sky">View project →</span>
        </span>
      </Link>
    </article>
  );
}

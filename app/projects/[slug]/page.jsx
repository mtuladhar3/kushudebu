import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BeforeAfter from "@/components/projects/BeforeAfter";
import ProjectCard, { StatusBadge } from "@/components/projects/ProjectCard";
import Container from "@/components/ui/Container";
import { projectList } from "@/data/projectsData";

const find = (slug) => projectList.find((project) => project.slug === slug);
const parts = ["Overview", "Objectives", "Achievements", "Updates", "Before and After"];
const anchor = (name) => name.toLowerCase().replaceAll(" ", "-");

export function generateStaticParams() {
  return projectList.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const project = find((await params).slug);
  return project ? { title: `${project.title} | KPHMN`, description: project.summary } : {};
}

export default function ProjectPage({ params }) {
  return <Suspense fallback={<div className="min-h-screen bg-white" />}>{params.then(({ slug }) => <Project slug={slug} />)}</Suspense>;
}

function Part({ name, children }) {
  return (
    <section id={anchor(name)} className="scroll-mt-28 border-t border-edge py-10 first:border-0 first:pt-0">
      <h2 className="mb-6 text-2xl font-bold sm:text-3xl">{name}</h2>
      {children}
    </section>
  );
}

function Project({ slug }) {
  const project = find(slug);
  if (!project) notFound();

  const others = projectList.filter((other) => other !== project);
  const card = "rounded-3xl border border-edge p-6";

  return (
    <div className="bg-white">
      <Container>
        <header className="pb-10 pt-10 sm:pt-16">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-semibold text-muted">
            <Link href="/" className="hover:text-brand-red">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/projects" className="hover:text-brand-red">Our Projects</Link>
          </nav>
          <StatusBadge status={project.status} className="mt-8" />
          <h1 className="mt-5 max-w-4xl text-[2.25rem] font-bold leading-[1.12] sm:text-5xl lg:text-6xl">{project.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">{project.summary}</p>
        </header>

        <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] sm:aspect-[21/9]">
          <Image src={project.image} alt="" fill sizes="(min-width: 1280px) 1200px, 100vw" preload className="object-cover" />
        </div>

        <dl className="mt-6 grid gap-4 sm:grid-cols-3">
          {Object.entries(project.facts).map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-edge p-5">
              <dt className="text-xs font-semibold uppercase tracking-wider text-muted">{label}</dt>
              <dd className="mt-2 font-semibold text-brand">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="grid grid-cols-1 gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
          <div className="min-w-0">
            <p className="mb-10 rounded-2xl border border-dashed border-brand-red bg-mist p-4 text-sm font-semibold text-brand">Draft page: details still need to be checked, and the photos are samples.</p>

            <Part name="Overview">
              <div className="space-y-5 leading-8 text-muted">
                {project.description.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </Part>

            <Part name="Objectives">
              <ol className="grid gap-4 sm:grid-cols-2">
                {project.objectives.map((text, i) => (
                  <li key={text} className="rounded-2xl border border-edge p-5">
                    <span aria-hidden="true" className="font-display text-sm font-bold text-brand-red">{String(i + 1).padStart(2, "0")}</span>
                    <p className="mt-2 font-semibold leading-6 text-brand">{text}</p>
                  </li>
                ))}
              </ol>
            </Part>

            <Part name="Achievements">
              <ul className="space-y-3 rounded-3xl bg-mist p-6 sm:p-8">
                {project.achievements.map((text) => (
                  <li key={text} className="flex gap-4 leading-7 text-brand">
                    <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-brand text-xs text-white">✓</span>
                    {text}
                  </li>
                ))}
              </ul>
            </Part>

            <Part name="Updates">
              <ol className="ml-2 border-l border-edge">
                {project.updates.map((update) => (
                  <li key={update.title} className="relative pb-8 pl-7 last:pb-0">
                    <span aria-hidden="true" className="absolute -left-[0.4rem] top-1.5 size-3 rounded-full bg-brand-red" />
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">{update.date}</p>
                    <h3 className="mt-2 text-lg font-semibold">{update.title}</h3>
                    <p className="mt-1 leading-7 text-muted">{update.text}</p>
                  </li>
                ))}
              </ol>
            </Part>

            <Part name="Before and After">
              <p className="mb-6 leading-7 text-muted">Drag the handle across each photo to compare.</p>
              <div className="space-y-8">
                {project.pairs.map((pair) => (
                  <BeforeAfter key={pair.title} {...pair} />
                ))}
              </div>
            </Part>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <nav aria-label="On this page" className={card}>
              <p className="text-xs font-semibold uppercase tracking-wider text-brand">On this page</p>
              <ul className="mt-3 text-sm font-semibold text-muted">
                {parts.map((name) => (
                  <li key={name} className="border-t border-edge first:border-0">
                    <a href={`#${anchor(name)}`} className="block py-3 hover:text-brand-red">{name}</a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className={card}>
              <p className="font-semibold text-brand">Help this work continue</p>
              <p className="mt-2 text-sm leading-6 text-muted">Donations go to the medical centre patients and their welfare.</p>
              <Link href="/support" className="mt-5 block rounded-md bg-brand-red px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-brand-sky">Support Us</Link>
            </div>
          </aside>
        </div>

        <section aria-labelledby="more-projects" className="border-t border-edge pb-24 pt-14">
          <h2 id="more-projects" className="text-3xl font-bold">More Projects</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Same status first */}
            {[...others].sort((a, b) => (b.status === project.status) - (a.status === project.status)).slice(0, 3).map((other) => (
              <li key={other.slug}>
                <ProjectCard project={other} />
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </div>
  );
}

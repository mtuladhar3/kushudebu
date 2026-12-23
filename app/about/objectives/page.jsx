import PageTitle from "@/components/about/PageTitle";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { objectives } from "@/data/aboutData";

export const metadata = {
  title: "Aims and Objectives | Kushudebu Public Health Mission Nepal",
  description: "What the mission sets out to do.",
};

const total = objectives.reduce((sum, group) => sum + group.items.length, 0);

export default function ObjectivesPage() {
  return (
    <>
      <PageTitle image="/images/dummy/cards/camp.jpg" title="Aims and Objectives" text="What the mission sets out to do." />
      <section className="bg-white py-16 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[18rem_1fr]">
            <aside className="self-start lg:sticky lg:top-32">
              <p className="font-display text-7xl font-bold text-brand-red">{total}</p>
              <p className="mt-1 text-sm text-muted">aims and objectives in {objectives.length} areas</p>
              <ul className="mt-6 space-y-2">
                {objectives.map((group, i) => (
                  <li key={group.title}>
                    <a href={`#area-${i + 1}`} className="flex items-center gap-3 rounded-2xl border border-edge px-4 py-3 text-sm font-semibold transition-colors hover:border-brand hover:bg-brand hover:text-white">
                      <span className="text-xs opacity-60">0{i + 1}</span>
                      {group.title}
                    </a>
                  </li>
                ))}
              </ul>
            </aside>

            <div className="space-y-16">
              {objectives.map((group, i) => (
                <div key={group.title} id={`area-${i + 1}`} className="scroll-mt-28">
                  <h2 className="flex items-center gap-4 text-2xl font-semibold sm:text-3xl">
                    <span aria-hidden="true" className="grid size-12 shrink-0 place-items-center rounded-2xl bg-brand-red text-base text-white">0{i + 1}</span>
                    {group.title}
                  </h2>
                  <Reveal className="mt-6">
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {group.items.map((item, n) => (
                        <li key={item} data-reveal-item className="group rounded-3xl border border-edge bg-mist p-6 transition-colors duration-300 hover:border-brand hover:bg-white">
                          <span aria-hidden="true" className="font-display text-2xl font-bold text-brand/25 transition-colors group-hover:text-brand-red">
                            {String(n + 1).padStart(2, "0")}
                          </span>
                          <p className="mt-3 text-sm leading-6">{item}</p>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

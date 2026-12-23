import PageTitle from "@/components/about/PageTitle";
import Story from "@/components/about/Story";
import Timeline from "@/components/about/Timeline";
import CountUp from "@/components/home-1/CountUp";
import SectionTop from "@/components/home-1/SectionTop";
import Container from "@/components/ui/Container";
import Contours from "@/components/ui/Contours";
import { historyStories, milestones } from "@/data/aboutData";
import { aboutStats } from "@/data/home1Data";

export const metadata = {
  title: "About Us | Kushudebu Public Health Mission Nepal",
  description: "How the mission began, where it works and what it does.",
};

export default function AboutPage() {
  return (
    <>
      <PageTitle image="/images/dummy/village.jpg" title="About Us" text="How the mission began, where it works and what it does." />
      {historyStories.map((story, i) => (
        <Story key={story.title} {...story} flipped={i % 2 === 0} />
      ))}

      <section className="relative overflow-hidden bg-brand py-16 text-white sm:py-20">
        <Contours className="-left-40 -top-60 size-[46rem] text-white/15" />
        <Container className="relative">
          <dl className="grid gap-8 text-center sm:grid-cols-3">
            {aboutStats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse sm:border-l sm:border-white/20 sm:first:border-0">
                <dt className="mt-2 text-sm text-white/75">{stat.label}</dt>
                <dd className="font-display text-5xl font-bold tabular-nums lg:text-7xl">
                  <CountUp value={stat.value} />
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-28">
        <Container>
          <SectionTop centered onWhite tag="Milestones" title="Our Journey So Far" />
          <Timeline items={milestones} />
        </Container>
      </section>
    </>
  );
}

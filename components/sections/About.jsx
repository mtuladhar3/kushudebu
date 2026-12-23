import Image from "next/image";
import Container from "@/components/ui/Container";
import PillButton from "@/components/ui/PillButton";
import Reveal from "@/components/ui/Reveal";
import SectionIntro from "@/components/ui/SectionIntro";
import { news, organization } from "@/data/siteData";

export default function About() {
  const story = news[news.length - 1];
  const facts = [
    "Non-profit and non-government",
    `Government Reg. No. ${organization.regNo}`,
    `Social Welfare Council no. ${organization.affiliationNo}`,
  ];

  return (
    <section id="about" className="bg-white py-20 sm:py-28">
      <Container>
        <SectionIntro tag="About Kushudebu" title="Built around remote communities.">
          <p>
            Since 2006, {organization.shortName} has worked from Junbesi to assist the villages of
            Beni VDC, starting with better health care and medical facilities.
          </p>
          <p className="text-sm">
            Junbesi is one day by bus and three days on foot, or a flight to Phaplu and a three hour
            walk.
          </p>
        </SectionIntro>

        <Reveal className="grid gap-4 lg:grid-cols-[1fr_1.4fr_1fr]">
          <div data-reveal-item className="rounded-xl bg-deep p-8 text-white">
            <p className="text-[11px] font-bold uppercase tracking-widest text-white/60">Serving since</p>
            <p className="mt-6 font-display text-6xl font-semibold">2006</p>
            <p className="mt-3 text-sm leading-6 text-white/80">Helping over 3,370 people in Beni VDC, Solukhumbu.</p>
            <ul className="mt-6 space-y-3 border-t border-white/15 pt-6 text-sm">
              {facts.map((fact) => (
                <li key={fact} className="flex gap-3">
                  <span aria-hidden="true" className="text-[#f0a58f]">✓</span>
                  {fact}
                </li>
              ))}
            </ul>
          </div>

          <div data-reveal-item className="relative min-h-80 overflow-hidden rounded-xl">
            <Image src="/images/dummy/village.jpg" alt="The mission buildings and stupa at Junbesi" fill sizes="(min-width: 1024px) 520px, 100vw" className="object-cover transition-transform duration-700 hover:scale-105" />
          </div>

          <div data-reveal-item className="flex flex-col justify-between gap-8 rounded-xl border border-line p-8">
            <p className="text-[11px] font-bold uppercase tracking-widest text-accent">From the field</p>
            <h3 className="text-3xl font-semibold leading-tight">{story.title}</h3>
            <PillButton variant="outline" className="self-start">
              Read the story
            </PillButton>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

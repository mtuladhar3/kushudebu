import AboutPhotos from "./AboutPhotos";
import ArrowButton from "./ArrowButton";
import CountUp from "./CountUp";
import SectionTop from "./SectionTop";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { aboutChecks, aboutStats } from "@/data/home1Data";
import { organization } from "@/data/siteData";

export default function About() {
  return (
    // Above the hero, so the travelling photo is never hidden behind it
    <section id="about" className="relative z-10 bg-white py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionTop
              onWhite
              tag="Who We Are"
              title="Helping Remote Communities Since 2006"
              text={`${organization.shortName} works from Junbesi to assist the villages of Beni VDC, starting with better health care and medical facilities.`}
            />
            <Reveal className="mt-8">
              <ul data-reveal-item className="grid grid-cols-3 gap-3 text-center">
                {aboutStats.map((stat) => (
                  <li key={stat.label} className="rounded-lg bg-mist px-2 py-4">
                    <p className="text-lg font-bold tabular-nums">
                      <CountUp value={stat.value} />
                    </p>
                    <p className="mt-1 text-xs text-muted sm:text-sm">{stat.label}</p>
                  </li>
                ))}
              </ul>
              <ul data-reveal-item className="mt-5 grid gap-3 text-sm font-medium sm:grid-cols-2">
                {aboutChecks.map((check) => (
                  <li key={check} className="flex items-center gap-2.5 rounded-full bg-mist px-4 py-3">
                    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-4 text-brand-red">
                      <circle cx="8" cy="8" r="6.5" />
                      <path d="m5.3 8.2 1.9 1.9 3.5-3.9" />
                    </svg>
                    {check}
                  </li>
                ))}
              </ul>
              <div data-reveal-item className="mt-8">
                <ArrowButton href="/about">More About Us</ArrowButton>
              </div>
            </Reveal>
          </div>

          <AboutPhotos />
        </div>
      </Container>
    </section>
  );
}

import ArrowButton from "./ArrowButton";
import Marquee from "./Marquee";
import SectionTop from "./SectionTop";
import Icon from "@/components/ui/Icon";
import { steps } from "@/data/home1Data";

export default function Process() {
  return (
    <section className="pb-20 pt-10 sm:pb-28">
      {/* Text lines up with the page, cards run off the right edge */}
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
        <div className="px-5 sm:px-10 lg:pl-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))] lg:pr-0">
          <SectionTop tag="How It Works" title="Three Simple Steps" text="Helping the villages of Solukhumbu starts with a short conversation." />
          <ArrowButton href="/support" className="mt-8">
            Support Us
          </ArrowButton>
        </div>

        <Marquee copies={3} seconds={70} className="lg:[mask-image:linear-gradient(to_right,transparent,#000_6rem)]">
          {steps.map((step, i) => (
            <article key={step.title} className="mr-6 flex h-64 w-80 flex-col justify-between rounded-2xl border border-edge bg-white p-6">
              <div className="flex items-center justify-between">
                <span className="flex size-12 items-center justify-center rounded-xl bg-mist">
                  <Icon name={step.icon} className="size-6" />
                </span>
                <p className="rounded-full bg-mist px-3.5 py-1.5 text-xs font-medium">Step {i + 1}</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{step.text}</p>
              </div>
            </article>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

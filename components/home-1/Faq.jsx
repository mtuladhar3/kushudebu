"use client";

import { useState } from "react";
import ArrowButton from "./ArrowButton";
import SectionTop from "./SectionTop";
import Container from "@/components/ui/Container";
import { faqs } from "@/data/home1Data";

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-white py-20 sm:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.8fr]">
          <div>
            <SectionTop onWhite tag="FAQ" title="Questions About the Mission" text="Short answers about who we are, where we work and how to help." />
            <ArrowButton href="/contact" className="mt-8">Contact Us</ArrowButton>
          </div>

          <ul className="self-start divide-y divide-edge rounded-2xl border border-edge">
            {faqs.map(({ question, answer }, i) => {
              const active = open === i;
              return (
                <li key={question}>
                  <h3>
                    <button
                      type="button"
                      id={`faq-button-${i}`}
                      aria-expanded={active}
                      aria-controls={`faq-panel-${i}`}
                      onClick={() => setOpen(active ? -1 : i)}
                      className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left text-lg font-medium tracking-normal transition-colors hover:text-brand-red sm:px-7"
                    >
                      {question}
                      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true" className={`size-5 shrink-0 transition-transform duration-300 ${active ? "rotate-45" : ""}`}>
                        <circle cx="10" cy="10" r="8.5" />
                        <path d="M10 6.500v7M6.5 10h7" />
                      </svg>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-button-${i}`}
                    inert={!active}
                    className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${active ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-2xl px-5 pb-6 leading-7 text-muted sm:px-7">{answer}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}

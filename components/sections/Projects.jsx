"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import SectionIntro from "@/components/ui/SectionIntro";
import ProjectStage from "@/components/projects/ProjectStage";
import ProjectTab from "@/components/projects/ProjectTab";
import { projects } from "@/data/siteData";

// Choose a project on the left; the picture on the right changes with it.
export default function Projects() {
  const [active, setActive] = useState(0);

  return (
    <section id="projects" className="bg-white py-20 sm:py-28">
      <Container>
        <SectionIntro tag="Our projects" tone="bg-accent" title="Health first, then learning.">
          <p>From medical and dental camps to training and scholarships, these are the programmes we run for the villages of Beni VDC.</p>
        </SectionIntro>
        <div className="grid gap-5 lg:h-[34rem] lg:grid-cols-12">
          <ProjectStage projects={projects} active={active} />
          <ul className="flex flex-col gap-3 lg:order-first lg:col-span-5">
            {projects.map((project, i) => (
              <ProjectTab key={project.title} {...project} active={i === active} onSelect={() => setActive(i)} />
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

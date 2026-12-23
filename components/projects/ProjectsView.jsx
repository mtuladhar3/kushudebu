import PageTitle from "@/components/about/PageTitle";
import SectionTop from "@/components/home-1/SectionTop";
import Container from "@/components/ui/Container";
import { projectList } from "@/data/projectsData";
import ProjectCard from "./ProjectCard";

const groups = {
  Ongoing: "Work that is running now.",
  Completed: "Work that has been finished.",
};

// All projects, or only one status when `status` is given.
export default function ProjectsView({ status }) {
  return (
    <>
      <PageTitle menu="Our Projects" image="/images/dummy/cards/camp.jpg" title={status ? `${status} Projects` : "Our Projects"} text={status ? groups[status] : "Health care, training and building work in Solukhumbu."} />

      <div className="bg-white pb-28 pt-16 sm:pt-24">
        <Container>
          <div className="space-y-20">
            {(status ? [status] : Object.keys(groups)).map((name) => {
              const list = projectList.filter((project) => project.status === name);
              return (
                <section key={name}>
                  <SectionTop onWhite tag={`${list.length} ${list.length === 1 ? "project" : "projects"}`} title={`${name} Projects`} />
                  <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {list.map((project) => (
                      <li key={project.slug}>
                        <ProjectCard project={project} />
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        </Container>
      </div>
    </>
  );
}

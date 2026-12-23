import ProjectsView from "@/components/projects/ProjectsView";

export const metadata = {
  title: "Completed Projects | Kushudebu Public Health Mission Nepal",
  description: "Projects of the mission in Solukhumbu.",
};

export default function CompletedPage() {
  return <ProjectsView status="Completed" />;
}

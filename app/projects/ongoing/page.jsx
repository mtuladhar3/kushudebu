import ProjectsView from "@/components/projects/ProjectsView";

export const metadata = {
  title: "Ongoing Projects | Kushudebu Public Health Mission Nepal",
  description: "Projects of the mission in Solukhumbu.",
};

export default function OngoingPage() {
  return <ProjectsView status="Ongoing" />;
}

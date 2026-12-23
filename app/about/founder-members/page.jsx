import PageTitle from "@/components/about/PageTitle";
import People from "@/components/about/People";
import Story from "@/components/about/Story";
import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import { founders, team, teamStories } from "@/data/aboutData";

export const metadata = {
  title: "Founder Members and Staff | Kushudebu Public Health Mission Nepal",
  description: "The people behind the mission.",
};

export default function MembersPage() {
  return (
    <>
      <PageTitle image="/images/dummy/hero/team.jpg" title="Founder Members and Staff" text="The people behind the mission." />
      <section id="members" className="bg-white py-16 sm:py-24">
        <Container>
          <h3 className="text-center text-2xl font-semibold">Founder Members</h3>
          <People people={founders} />
          <h3 className="mt-16 text-center text-2xl font-semibold">Staff and Office Bearers</h3>
          <People people={team} />
        </Container>
      </section>

      {teamStories.map((story) => (
        <Story key={story.title} {...story} />
      ))}
    </>
  );
}

import PageTitle from "@/components/about/PageTitle";
import PeoplePanels from "@/components/about/PeoplePanels";
import PhotoGallery from "@/components/about/PhotoGallery";
import Story from "@/components/about/Story";
import SectionTop from "@/components/home-1/SectionTop";
import Container from "@/components/ui/Container";
import { peoplePhotos, peopleStories } from "@/data/aboutData";

export const metadata = {
  title: "People of Solukhumbu and Their Life | Kushudebu Public Health Mission Nepal",
  description: "The communities, culture and daily life of the district.",
};

const highlights = [
  { title: "Communities", text: "Sherpa, Rai, Tamang and others", image: "/images/dummy/people/communities.jpg" },
  { title: "Faith", text: "Monasteries, stupas and prayer flags", image: "/images/dummy/people/faith.jpg" },
  { title: "Farming", text: "Potatoes, maize, barley and buckwheat", image: "/images/dummy/people/farming.jpg" },
  { title: "Trekking", text: "Work from visitors to the mountains", image: "/images/dummy/people/trekking.jpg" },
];

export default function PeoplePage() {
  return (
    <>
      <PageTitle image="/images/dummy/activities.jpg" title="People of Solukhumbu and Their Life" text="The communities, culture and daily life of the district." />
      <section className="py-16">
        <Container>
          <PeoplePanels items={highlights} />
        </Container>
      </section>

      {peopleStories.map((story, i) => (
        <Story key={story.title} {...story} flipped={i % 2 === 1} />
      ))}

      <section id="gallery" className="bg-white py-16 sm:py-24">
        <Container>
          <SectionTop centered onWhite tag="Gallery" title="Scenes From Solukhumbu" />
          <div className="mt-12">
            <PhotoGallery photos={peoplePhotos} />
          </div>
        </Container>
      </section>
    </>
  );
}

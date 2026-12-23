import PageTitle from "@/components/about/PageTitle";
import VideoGallery from "@/components/gallery/VideoGallery";
import Container from "@/components/ui/Container";
import { videos } from "@/data/mediaData";

export const metadata = {
  title: "Video Gallery | Kushudebu Public Health Mission Nepal",
  description: "Videos from the mission.",
};

export default function VideoGalleryPage() {
  return (
    <>
      <PageTitle menu="Gallery" image="/images/dummy/people/faith.jpg" title="Video Gallery" text="Kushudebu in videos." />
      <section className="bg-white py-16 sm:py-24">
        <Container>
          <VideoGallery videos={videos} />
        </Container>
      </section>
    </>
  );
}

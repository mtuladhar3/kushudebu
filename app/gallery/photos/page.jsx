import PageTitle from "@/components/about/PageTitle";
import FilteredGallery from "@/components/gallery/FilteredGallery";
import Container from "@/components/ui/Container";
import { galleryPhotos } from "@/data/mediaData";

export const metadata = {
  title: "Photo Gallery | Kushudebu Public Health Mission Nepal",
  description: "Photos of the villages, health work and people.",
};

export default function PhotoGalleryPage() {
  return (
    <>
      <PageTitle menu="Gallery" image="/images/dummy/people/farming.jpg" title="Photo Gallery" text="The villages, the health work and the people behind it." />
      <section className="bg-white py-16 sm:py-24">
        <Container>
          <FilteredGallery photos={galleryPhotos} />
        </Container>
      </section>
    </>
  );
}

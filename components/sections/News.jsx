import Container from "@/components/ui/Container";
import Reveal from "@/components/ui/Reveal";
import SectionIntro from "@/components/ui/SectionIntro";
import NewsRow from "@/components/cards/NewsRow";
import { news } from "@/data/siteData";

export default function News() {
  return (
    <section id="news" className="bg-cream pb-20 pt-28 sm:pb-28 sm:pt-40">
      <Container>
        <SectionIntro tag="News & updates" title="Latest from the mission." />
        <Reveal className="border-t border-line">
          {news.map((item) => (
            <NewsRow key={item.title} {...item} />
          ))}
        </Reveal>
      </Container>
    </section>
  );
}

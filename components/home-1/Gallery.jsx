import Image from "next/image";
import Marquee from "./Marquee";
import SectionTop from "./SectionTop";
import { galleryItems } from "@/data/siteData";

const size = "h-46 w-64";

const secondRow = [...galleryItems.slice(3), ...galleryItems.slice(0, 3)];

const Row = ({ items, reverse }) => (
  <Marquee reverse={reverse} seconds={55} copies={3}>
    {items.map((item) => (
      <figure key={item.src} className={`relative mr-5 overflow-hidden rounded-2xl ${size}`}>
        <Image src={item.src} alt={`${item.title}, ${item.year}`} fill sizes="256px" className="object-cover transition-transform duration-700 hover:scale-105" />
      </figure>
    ))}
  </Marquee>
);

export default function Gallery() {
  return (
    <section id="gallery" className="bg-white py-20 sm:py-28">
      <SectionTop centered onWhite tag="Our Gallery" title="Our Work in Action" text="Moments from our camps, the clinic and the mission at Junbesi." className="px-5" />
      <div className="mt-12 space-y-5">
        <Row items={galleryItems} />
        <Row items={secondRow} reverse />
      </div>
    </section>
  );
}

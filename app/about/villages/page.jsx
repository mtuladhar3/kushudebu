import PageTitle from "@/components/about/PageTitle";
import Story from "@/components/about/Story";
import PhotoJourney from "@/components/about/PhotoJourney";
import WardExplorer from "@/components/about/WardExplorer";
import CountUp from "@/components/home-1/CountUp";
import SectionTop from "@/components/home-1/SectionTop";
import Container from "@/components/ui/Container";
import { villagesStory, wards } from "@/data/aboutData";

export const metadata = {
  title: "Villages of Beni / Map of Beni | Kushudebu Public Health Mission Nepal",
  description: "The villages we serve and where to find them.",
};

// Junbesi (approximate position)
const map = "https://www.openstreetmap.org/export/embed.html?bbox=86.50%2C27.50%2C86.66%2C27.63&layer=mapnik&marker=27.5760%2C86.5740";

const totals = [
  { label: "Wards", value: wards.length },
  { label: "People", value: wards.reduce((sum, ward) => sum + ward.population, 0) },
  { label: "Houses", value: wards.reduce((sum, ward) => sum + ward.houses, 0) },
];

export default function VillagesPage() {
  return (
    <>
      <PageTitle image="/images/dummy/village.jpg" title="Villages of Beni / Map of Beni" text="The villages we serve and where to find them." />
      <Story {...villagesStory} />

      <section id="wards" className="bg-white py-16 sm:py-24">
        <Container>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionTop onWhite tag="Village by Village" title="The Nine Wards of Beni" />
            <dl className="flex gap-8 sm:gap-12">
              {totals.map((item) => (
                <div key={item.label} className="flex flex-col-reverse">
                  <dt className="text-sm text-muted">{item.label}</dt>
                  <dd className="font-display text-4xl font-bold tabular-nums sm:text-6xl">
                    <CountUp value={item.value.toLocaleString("en-US")} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <WardExplorer />
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <Container>
          <SectionTop centered onWhite tag="Getting There" title="Two Ways to Junbesi" />
          <div className="mt-6">
            <PhotoJourney />
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <h3 className="mb-6 text-2xl font-semibold">Map of Beni and Junbesi</h3>
          <iframe src={map} title="Map showing Junbesi, Solukhumbu" loading="lazy" className="h-[28rem] w-full rounded-2xl border border-edge" />
          <a href="https://www.openstreetmap.org/?mlat=27.5760&mlon=86.5740#map=13/27.5760/86.5740" className="mt-3 inline-block text-sm font-semibold text-brand-red hover:underline">
            Open the larger map
          </a>
        </Container>
      </section>
    </>
  );
}

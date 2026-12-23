import Link from "next/link";
import PageTitle from "@/components/about/PageTitle";
import Container from "@/components/ui/Container";
import { partners } from "@/data/partnersData";
import PartnerDirectory from "./PartnerDirectory";

const count = (region) => partners.filter((partner) => partner.region === region).length;
const counts = { "/partners": partners.length, "/partners/national": count("National"), "/partners/international": count("International") };

// All partners, or only one region when `region` is given.
export default function PartnersView({ region }) {
  const list = region ? partners.filter((partner) => partner.region === region) : partners;

  return (
    <>
      <PageTitle menu="Partners and Supporters" counts={counts} image="/images/dummy/cards/volunteer.jpg" title={region ? `${region} Partners` : "Partners and Supporters"} text="The organisations in Nepal and abroad that stand with the mission." />

      <div className="bg-white pb-28 pt-16 sm:pt-24">
        <Container>
          <div className="space-y-20">
            <PartnerDirectory partners={list} />

            <section className="flex flex-col items-start gap-6 rounded-[2rem] bg-brand p-8 text-white sm:p-12 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h2 className="text-2xl font-bold sm:text-3xl">Become a Partner</h2>
                <p className="mt-3 max-w-xl leading-7 text-white/85">Organisations can help with funds, medical supplies, sponsorship or volunteers.</p>
              </div>
              <Link href="/contact#message" className="shrink-0 rounded-md bg-brand-red px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-sky">Contact the Mission</Link>
            </section>
          </div>
        </Container>
      </div>
    </>
  );
}

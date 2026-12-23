import PageTitle from "@/components/about/PageTitle";
import ContactForm from "@/components/contact/ContactForm";
import SectionTop from "@/components/home-1/SectionTop";
import Container from "@/components/ui/Container";
import Contours from "@/components/ui/Contours";
import { contact } from "@/data/contactData";
import { organization } from "@/data/siteData";

export const metadata = {
  title: "Contact Us | Kushudebu Public Health Mission Nepal",
  description: "How to reach Kushudebu Public Health Mission Nepal.",
};

const mapUrl = ({ lat, lon }) => `https://www.openstreetmap.org/export/embed.html?bbox=${lon - 0.02}%2C${lat - 0.012}%2C${lon + 0.02}%2C${lat + 0.012}&layer=mapnik&marker=${lat}%2C${lon}`;

export default function ContactPage() {
  return (
    <>
      <PageTitle menu={null} image="/images/dummy/village.jpg" title="Contact Us" text="Questions, offers of help and feedback are all welcome." />

      <section id="message" className="py-16 sm:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-[2fr_3fr]">
            <div className="relative overflow-hidden rounded-[2rem] bg-brand p-8 text-white sm:p-10">
              <Contours className="-bottom-52 -right-52 size-[34rem] text-white/15" />
              <h2 className="relative text-2xl font-bold">{organization.name}</h2>
              <dl className="relative mt-8 space-y-6">
                {contact.offices.map((office) => (
                  <div key={office.name} className="border-t border-white/20 pt-5">
                    <dt className="text-xs font-semibold uppercase tracking-widest text-brand-sky">{office.name}</dt>
                    <dd className="mt-2 text-lg">{office.address}</dd>
                  </div>
                ))}
                {contact.email && (
                  <div className="border-t border-white/20 pt-5">
                    <dt className="text-xs font-semibold uppercase tracking-widest text-brand-sky">Email</dt>
                    <dd className="mt-2 text-lg">
                      <a href={`mailto:${contact.email}`} className="hover:underline">{contact.email}</a>
                    </dd>
                  </div>
                )}
                {contact.phone && (
                  <div className="border-t border-white/20 pt-5">
                    <dt className="text-xs font-semibold uppercase tracking-widest text-brand-sky">Phone</dt>
                    <dd className="mt-2 text-lg">
                      <a href={`tel:${contact.phone}`} className="hover:underline">{contact.phone}</a>
                    </dd>
                  </div>
                )}
              </dl>
              <p className="relative mt-10 text-sm text-white/70">
                Reg. No. {organization.regNo} · SWC No. {organization.affiliationNo}
              </p>
            </div>

            <div className="rounded-[2rem] border border-edge bg-white p-6 sm:p-10">
              <h2 className="mb-6 text-2xl font-bold">Send a Message</h2>
              <ContactForm email={contact.email} />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-24">
        <Container>
          <SectionTop centered onWhite tag="Find Us" title="Where We Are" />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {contact.offices.map((office) => (
              <figure key={office.name} className="rounded-[2rem] border border-edge p-3">
                <iframe src={mapUrl(office)} title={`Map of ${office.address}`} loading="lazy" className="h-80 w-full rounded-3xl" />
                <figcaption className="px-3 py-3 text-sm">
                  <span className="font-semibold">{office.name}</span> · {office.address} (approximate position)
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

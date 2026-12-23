import Image from "next/image";
import Link from "next/link";
import PageTitle from "@/components/about/PageTitle";
import SectionTop from "@/components/home-1/SectionTop";
import BankDetails from "@/components/support/BankDetails";
import QrCode from "@/components/support/QrCode";
import Container from "@/components/ui/Container";
import { bank, paymentQr, reach } from "@/data/supportData";
import { contributions } from "@/data/siteData";

export const metadata = {
  title: "Support Us | Kushudebu Public Health Mission Nepal",
  description: "Donate to the medical centre or contact the mission to help.",
};

const allText = bank.map((field) => `${field.label}: ${field.value}`).join("\n");

export default function SupportPage() {
  return (
    <>
      <PageTitle menu={null} image="/images/dummy/cards/camp.jpg" title="Support Us" text="Your help goes to the patients of the medical centre and their welfare." />

      <section className="bg-white py-16 sm:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
            <SectionTop onWhite tag="Donate" title="Help Keep the Medical Centre Running" />
            <div className="space-y-4 self-end leading-7 text-muted">
              <p className="text-lg leading-8 text-brand">If you wish to make a donation, please use the bank details. Any donation of funds will be greatly appreciated and will be used for the medical centre patients and their welfare.</p>
              <p>KPHMN is a non-profit organization fully accredited by the Nepali government. It aids the health and well being of more than 3,700 people in the Beni VDC of the Solukhumbu district in Nepal, providing a medical service which would otherwise be unavailable to this large isolated community.</p>
              <p className="font-semibold text-brand">We thank you for any assistance you are able to provide.</p>
            </div>
          </div>

          <div className="mt-14 grid overflow-hidden rounded-[2rem] border border-edge grid-cols-1 lg:grid-cols-[22rem_minmax(0,1fr)]">
            <div className="flex flex-col items-center justify-center bg-mist p-8 text-center sm:p-10">
              {paymentQr ? (
                <Image src={paymentQr} alt="Payment QR code from the bank" width={480} height={480} className="w-full max-w-64 rounded-3xl border border-edge bg-white p-3" />
              ) : (
                <QrCode text={allText} label="QR code containing the bank account details" className="w-full max-w-64 rounded-3xl border border-edge p-2" />
              )}
              <h2 className="mt-6 text-xl font-semibold">{paymentQr ? "Scan to Pay" : "Scan for Bank Details"}</h2>
              <p className="mt-2 max-w-60 text-sm leading-6 text-muted">
                {paymentQr ? "Open your banking app and scan the code." : "Point your phone camera here to keep the account details. It does not make a payment."}
              </p>
            </div>
            <div className="min-w-0 p-5 sm:p-10">
              <h2 className="mb-6 text-2xl font-semibold">Banking Details</h2>
              <BankDetails fields={bank} allText={allText} />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <SectionTop centered tag="Other Ways" title="Four Ways to Help" />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {contributions.map((item) => (
              <li key={item.title} className="rounded-3xl border border-edge bg-white p-7">
                <h3 className="text-lg font-semibold leading-snug">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-white pb-28 pt-16 sm:pt-24">
        <Container>
          <SectionTop centered onWhite tag="Namaste" title="Get in Touch" text="If you are keen to help in any way, please contact us by post, phone or email." />
          <dl className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {reach.map((item) => (
              <div key={item.label} className="rounded-3xl border border-edge p-7">
                <dt className="text-xs font-semibold uppercase tracking-widest text-brand-red">{item.label}</dt>
                <dd className="mt-3 break-words text-sm font-medium leading-6">
                  {item.href ? (
                    <a href={item.href} className="hover:text-brand-red hover:underline">
                      {item.lines[0]}
                    </a>
                  ) : (
                    item.lines.map((line) => <span key={line} className="block">{line}</span>)
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-10 text-center">
            <Link href="/contact" className="inline-block rounded-md bg-brand-red px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-brand-sky">
              Send Us a Message
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}

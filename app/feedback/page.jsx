import Link from "next/link";
import PageTitle from "@/components/about/PageTitle";
import FeedbackForm from "@/components/feedback/FeedbackForm";
import Container from "@/components/ui/Container";
import { contact } from "@/data/contactData";

export const metadata = {
  title: "Feedback | Kushudebu Public Health Mission Nepal",
  description: "Share your feedback with the mission.",
};

export default function FeedbackPage() {
  return (
    <>
      <PageTitle menu={null} image="/images/dummy/people/communities.jpg" title="Feedback" text="If you have any feedback, we would like to hear it." />

      <section className="bg-white pb-28 pt-16 sm:pt-24">
        <Container>
          <div className="grid grid-cols-1 overflow-hidden rounded-[2rem] border border-edge lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <div className="flex flex-col justify-between gap-10 bg-mist p-6 sm:p-12">
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-edge bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider">
                  <span aria-hidden="true" className="size-2 rounded-full bg-brand-red" />
                  Your voice
                </p>
                <h2 className="mt-6 text-3xl font-bold leading-[1.12] sm:text-5xl">Give us your feedback</h2>
                <p className="mt-6 text-lg leading-8 text-muted">If you have any feedback, suggestion or concern, please share it with us. It helps us improve our care for the villages we serve.</p>
              </div>
              <p className="border-t border-edge pt-6 text-sm leading-6 text-muted">
                Have a question that needs a reply?{" "}
                <Link href="/contact" className="font-semibold text-brand-red hover:text-brand-sky">Contact us →</Link>
              </p>
            </div>
            <div className="min-w-0 p-6 sm:p-12">
              <FeedbackForm email={contact.email} />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

import PageTitle from "@/components/about/PageTitle";
import ReportTable from "./ReportTable";
import Container from "@/components/ui/Container";

// The overview and each report's own address share this layout.
export default function DownloadView() {
  return (
    <>
      <PageTitle menu="Download" image="/images/dummy/cards/training.jpg" title="Reports and Downloads" text="Field visits, progress, audits and patient records." />
      <section className="bg-white pb-28 pt-16 sm:pt-24">
        <Container>
          <div className="rounded-[2rem] border border-edge p-5 sm:p-10">
            <ReportTable />
          </div>
        </Container>
      </section>
    </>
  );
}

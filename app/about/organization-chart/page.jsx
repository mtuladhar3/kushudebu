import OrgChart from "@/components/about/OrgChart";
import PageTitle from "@/components/about/PageTitle";
import Container from "@/components/ui/Container";
import Contours from "@/components/ui/Contours";
import { orgChart } from "@/data/aboutData";
import { organization } from "@/data/siteData";

export const metadata = {
  title: "Organization Chart | Kushudebu Public Health Mission Nepal",
  description: "How the mission is organised.",
};

export default function ChartPage() {
  return (
    <>
      <PageTitle image="/images/dummy/team.jpg" title="Organization Chart" text="How the mission is organised." />
      <section id="chart" className="py-16 sm:py-24">
        <Container>
          <div className="mb-10 text-center">
            <h2 className="text-2xl font-semibold">Organizational and Administrative Chart</h2>
            <p className="mt-2 text-sm text-muted">
              {organization.name}, {orgChart.office}
            </p>
          </div>
          <div className="relative overflow-hidden rounded-3xl border border-edge bg-white p-5 sm:p-10">
            <Contours className="-right-52 -top-52 size-[38rem] text-brand/10" />
            <div className="relative">
              <OrgChart />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

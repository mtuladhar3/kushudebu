import NextPage from "@/components/about/NextPage";
import CallToAction from "@/components/home-1/CallToAction";
import Footer from "@/components/home-1/Footer";
import Header from "@/components/home-1/Header";

export default function AboutLayout({ children }) {
  return (
    <div id="top" className="home-1 overflow-x-clip bg-mist text-brand">
      <Header />
      <main>
        {children}
        <NextPage />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}

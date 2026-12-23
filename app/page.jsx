import Header from "@/components/home-1/Header";
import Hero from "@/components/home-1/Hero";
import About from "@/components/home-1/About";
import Programs from "@/components/home-1/Programs";
import Causes from "@/components/home-1/Causes";
import Ribbons from "@/components/home-1/Ribbons";
import Process from "@/components/home-1/Process";
import Gallery from "@/components/home-1/Gallery";
import Articles from "@/components/home-1/Articles";
import Faq from "@/components/home-1/Faq";
import CallToAction from "@/components/home-1/CallToAction";
import Footer from "@/components/home-1/Footer";

export default function HomePage() {
  return (
    <div className="home-1 overflow-x-clip bg-mist text-brand">
      <Header />
      <main>
        <Hero />
        <About />
        <Programs />
        <Causes />
        <Ribbons />
        <Process />
        <Gallery />
        <Articles />
        <Faq />
        <CallToAction />
      </main>
      <Footer />
    </div>
  );
}

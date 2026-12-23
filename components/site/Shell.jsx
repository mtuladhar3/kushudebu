import Footer from "@/components/home-1/Footer";
import Header from "@/components/home-1/Header";

export default function Shell({ children }) {
  return (
    <div id="top" className="home-1 overflow-x-clip bg-mist text-brand">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

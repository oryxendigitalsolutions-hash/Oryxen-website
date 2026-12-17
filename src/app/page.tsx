import Header from "@/components/Header";
import ScrollScenes from "@/components/ScrollScenes";
import Services from "@/components/Services";
import About from "@/components/About";
import Portfolio from "@/components/Portfolio";
import Process from "@/components/Process";
import CtaScene from "@/components/CtaScene";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1 overflow-x-clip w-full">
        <ScrollScenes />
        <Services />
        <About />
        <Portfolio />
        <Process />
        <CtaScene />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

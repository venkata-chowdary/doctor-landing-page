import About from "@/components/sections/about";
import ClosingPanel from "@/components/sections/closing-panel";
import Contact from "@/components/sections/contact";
import Faqs from "@/components/sections/faqs";
import Gallery from "@/components/sections/gallery";
import Hero from "@/components/sections/hero";
import Services from "@/components/sections/services";
import Timings from "@/components/sections/timings";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Faqs />
      <Timings />
      <ClosingPanel />
      <Contact />
    </main>
  );
}

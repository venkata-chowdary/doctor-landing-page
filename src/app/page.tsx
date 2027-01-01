import About from "@/components/sections/about";
import Contact from "@/components/sections/contact";
import Faqs from "@/components/sections/faqs";
import Gallery from "@/components/sections/gallery";
import Hero from "@/components/sections/hero";
import Services from "@/components/sections/services";
import Timings from "@/components/sections/timings";
import Visit from "@/components/sections/visit";

export const metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Visit />
      <Faqs />
      <Timings />
      <Contact />
    </main>
  );
}

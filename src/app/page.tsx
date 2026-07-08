import Hero from "@/components/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Statement from "@/components/sections/Statement";
import Stats from "@/components/sections/Stats";
import Network from "@/components/sections/Network";
import Fleet from "@/components/sections/Fleet";
import Process from "@/components/sections/Process";
import Testimonials from "@/components/sections/Testimonials";
import ContactFooter from "@/components/sections/ContactFooter";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <Statement />
      <Stats />
      <Network />
      <Fleet />
      <Process />
      <Testimonials />
      <ContactFooter />
    </main>
  );
}

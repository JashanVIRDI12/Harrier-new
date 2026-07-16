import type { Metadata } from "next";
import Link from "next/link";
import ServicesHero from "@/components/services/ServicesHero";
import ServicesCapabilities from "@/components/services/ServicesCapabilities";
import ServicesStack from "@/components/services/ServicesStack";
import ServicesDifferentiators from "@/components/services/ServicesDifferentiators";
import ServicesEquipment from "@/components/services/ServicesEquipment";
import Process from "@/components/sections/Process";
import Stats from "@/components/sections/Stats";
import Testimonials from "@/components/sections/Testimonials";
import Faq from "@/components/sections/Faq";
import SectionHeading from "@/components/ui/SectionHeading";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Services | Harrier Transport",
  description:
    "Full truckload, LTL, temperature-controlled, cross-border, warehousing and final-mile freight services across Canada and into the US.",
};

export default function ServicesPage() {
  return (
    <main>
      <ServicesHero />
      <ServicesCapabilities />
      <ServicesStack />
      <ServicesDifferentiators />
      <ServicesEquipment />
      <Process />
      <Stats />
      <Testimonials />

      {/* FAQ */}
      <section className="bg-bloom-light relative overflow-hidden py-16 md:py-24">
        <div className="mx-auto mb-12 max-w-6xl px-5 md:px-10">
          <SectionHeading
            align="center"
            title="Questions shippers ask us"
            description="Straight answers on coverage, quotes, tracking and cross-border. Anything else, our dispatch team is one call away."
          />
        </div>
        <div className="mx-auto max-w-6xl px-5 md:px-10">
          <Faq />
        </div>
      </section>

      {/* CTA band */}
      <section className="bg-mesh-purple relative overflow-hidden py-20 md:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-orange/15 blur-3xl"
        />
        <div className="relative z-10 mx-auto max-w-3xl px-5 text-center md:px-10">
          <h2 className="font-sans text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-tight tracking-tight text-white [overflow-wrap:break-word] [word-break:normal] hyphens-none">
            Ready to move something?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-white/70">
            Tell us the lane, weight and timing, and you&apos;ll have real
            pricing back within the hour.
          </p>
          <Link
            href="/contact"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-purple-dark transition-colors hover:bg-orange hover:text-white"
          >
            Request a quote
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}

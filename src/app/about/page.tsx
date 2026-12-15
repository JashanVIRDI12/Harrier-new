import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AboutHero from "@/components/about/AboutHero";
import AboutStory from "@/components/about/AboutStory";
import AboutJourney from "@/components/about/AboutJourney";
import AboutValues from "@/components/about/AboutValues";
import AboutTeam from "@/components/about/AboutTeam";
import Stats from "@/components/sections/Stats";
import Testimonials from "@/components/sections/Testimonials";
import Footer from "@/components/Footer";
import { founderNames } from "@/lib/founders";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "About | Harrier Transport",
  description: `Learn how ${founderNames} founded Harrier Transport in 2009 and grew it into a coast-to-coast Canadian freight and logistics company.`,
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <AboutStory />
      <Stats />
      <AboutJourney />
      <AboutValues />
      <AboutTeam />
      <Testimonials />

      {/* CTA band */}
      <section className="relative overflow-hidden">
        <Image
          src={images.highwaySunset}
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-r from-purple-dark/92 via-purple-dark/75 to-purple-dark/55"
        />
        <div className="relative z-10 mx-auto max-w-6xl px-5 py-24 md:px-10 md:py-32">
          <div className="max-w-xl">
            <h2 className="font-sans text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-tight tracking-tight text-white [overflow-wrap:break-word] [word-break:normal] hyphens-none">
              Ship with a carrier that keeps its word
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-white/75 md:text-lg">
              Get real pricing back within the hour, and a team that treats your
              freight like its own.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-purple-dark transition-colors hover:bg-orange hover:text-white"
              >
                Request a quote
                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center rounded-full border border-white/40 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Explore services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

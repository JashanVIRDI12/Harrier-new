"use client";

import Image from "next/image";
import { Check } from "lucide-react";
import MagneticLink from "@/components/ui/MagneticLink";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/ui/ContactForm";
import Footer from "@/components/Footer";
import { scrollToId } from "@/lib/smooth-scroll";
import { images } from "@/lib/images";

const perks = [
  "Top-of-market pay",
  "Model-year equipment",
  "Home-time that works",
  "Health & dental",
  "Predictable lanes",
];

export default function ContactFooter() {
  return (
    <>
      <section
        id="contact"
        className="bg-mesh-purple relative overflow-hidden text-white"
      >
        {/* Ambient port photo fading into the purple */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[65%]"
        >
          <Image
            src={images.dockNight}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center opacity-25"
          />
          <div className="absolute inset-0 bg-linear-to-b from-purple-dark/60 via-purple-dark/85 to-purple-dark" />
        </div>

        {/* Careers + Contact */}
        <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 items-start gap-14 px-5 py-24 md:grid-cols-2 md:gap-16 md:px-10 md:py-32">
          {/* Careers */}
          <div id="careers">
            <span className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.25em] text-purple-light">
              <span className="h-px w-8 bg-purple-light/70" />
              Careers
            </span>
            <h2 className="mt-4 font-sans text-[clamp(1.9rem,4vw,3.25rem)] font-semibold leading-[1.1] tracking-tight text-white [overflow-wrap:break-word] [word-break:normal] hyphens-none">
              Drive with Harrier
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-white/70 md:text-lg">
              We&apos;re hiring company drivers and owner-operators who take
              pride in the job. Great equipment, respect on the radio, and a
              dispatch team that has your back.
            </p>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {perks.map((perk) => (
                <span
                  key={perk}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-sm text-white/85"
                >
                  <Check className="h-3.5 w-3.5 text-purple-light" />
                  {perk}
                </span>
              ))}
            </div>

            <MagneticLink
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("#contact");
              }}
              className="group mt-10 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-purple-dark transition-colors hover:bg-purple-light hover:text-white"
            >
              Get in touch
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </MagneticLink>
          </div>

          {/* Contact form */}
          <Reveal>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <Footer />
    </>
  );
}

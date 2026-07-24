"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "@/components/ui/Reveal";
import { images } from "@/lib/images";

export default function SafetyCommitment() {
  const rootRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const img = imgRef.current;
      if (!img) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.registerPlugin(ScrollTrigger);

      gsap.fromTo(
        img,
        { yPercent: -12 },
        {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      className="bg-bloom-light relative overflow-hidden py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 md:grid-cols-2 md:gap-16 md:px-10">
        {/* Copy */}
        <div>
          <Reveal
            as="p"
            className="text-xs font-semibold uppercase tracking-[0.25em] text-purple"
          >
            Our commitment
          </Reveal>
          <Reveal
            as="h2"
            delay={0.05}
            className="mt-4 font-sans text-[clamp(1.8rem,3.6vw,2.75rem)] font-semibold leading-[1.12] tracking-tight text-foreground [overflow-wrap:break-word] [word-break:normal] hyphens-none"
          >
            Freight only matters if it arrives whole
          </Reveal>
          <Reveal
            as="p"
            delay={0.1}
            className="mt-6 max-w-lg text-base leading-relaxed text-grey-dark md:text-lg"
          >
            Every load carries a deadline, a customer and a driver&apos;s
            wellbeing. So we make the safe choice the default one, from who we
            hire to how we route around a storm.
          </Reveal>
          <Reveal
            as="p"
            delay={0.15}
            className="mt-4 max-w-lg text-base leading-relaxed text-grey-dark md:text-lg"
          >
            The result is boring in the best way: freight that shows up intact
            and on time, load after load, year after year.
          </Reveal>

          <Reveal
            delay={0.2}
            className="mt-8 border-l-2 border-orange pl-5"
          >
            <p className="font-sans text-lg font-medium leading-snug text-foreground md:text-xl">
              &ldquo;We would rather run a load late than run it unsafe. That
              call is never close.&rdquo;
            </p>
            <p className="mt-2 text-sm text-grey-dark">
              Dave Okonkwo, VP Safety &amp; Compliance
            </p>
          </Reveal>
        </div>

        {/* Image */}
        <div className="relative order-first h-[320px] overflow-hidden rounded-[2rem] shadow-2xl shadow-purple-dark/20 md:order-none md:h-[520px]">
          <div ref={imgRef} className="absolute inset-[-14%] will-change-transform">
            <Image
              src={images.safetyInspection}
              alt="A Harrier Transport driver performing a safety inspection"
              fill
              sizes="(max-width: 768px) 92vw, 46vw"
              className="object-cover"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-purple-dark/40 to-transparent"
          />
        </div>
      </div>
    </section>
  );
}

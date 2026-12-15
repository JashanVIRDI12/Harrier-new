"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "@/components/ui/Reveal";
import { founderNames, founders } from "@/lib/founders";
import { images } from "@/lib/images";

export default function AboutStory() {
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
        {/* Image */}
        <div className="relative order-1 h-[320px] overflow-hidden rounded-[2rem] shadow-2xl shadow-purple-dark/20 md:order-none md:h-[520px]">
          <div ref={imgRef} className="absolute inset-[-14%] will-change-transform">
            <Image
              src={images.mountainConvoy}
              alt="Harrier Transport trucks on a mountain highway"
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

        {/* Copy */}
        <div>
          <Reveal
            as="p"
            className="text-xs font-semibold uppercase tracking-[0.25em] text-purple"
          >
            Our story
          </Reveal>
          <Reveal
            as="h2"
            delay={0.05}
            className="mt-4 font-sans text-[clamp(1.8rem,3.6vw,2.75rem)] font-semibold leading-[1.12] tracking-tight text-foreground [overflow-wrap:break-word] [word-break:normal] hyphens-none"
          >
            From one truck to a coast-to-coast network
          </Reveal>

          <Reveal
            as="p"
            delay={0.1}
            className="mt-6 max-w-lg text-base leading-relaxed text-grey-dark md:text-lg"
          >
            {founderNames} started Harrier Transport in 2009 with a single
            tractor, a leased trailer, and a stubborn belief that freight should
            be simple and honest. One reliable delivery led to another, and word
            travelled faster than we did.
          </Reveal>
          <Reveal
            as="p"
            delay={0.15}
            className="mt-4 max-w-lg text-base leading-relaxed text-grey-dark md:text-lg"
          >
            Today we run six regional hubs and 100+ power units, yet the
            promise hasn&apos;t changed: real people, modern equipment, and a
            straight answer whenever you call.
          </Reveal>

          <Reveal
            delay={0.2}
            className="mt-8 border-l-2 border-orange pl-5"
          >
            <p className="font-sans text-lg font-medium leading-snug text-foreground md:text-xl">
              We&apos;d rather turn down a load than break a promise on one.
            </p>
            <ul className="mt-3 space-y-1 text-sm text-grey-dark">
              {Object.values(founders).map(({ name, role }) => (
                <li key={name}>
                  <span className="font-semibold text-foreground">{name}</span>, {role}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

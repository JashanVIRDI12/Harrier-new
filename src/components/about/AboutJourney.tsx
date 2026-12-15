"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "@/components/ui/Reveal";
import { founderNames } from "@/lib/founders";

const milestones = [
  {
    year: "2009",
    title: "The first mile",
    body: `${founderNames} founded Harrier in Ontario with a single tractor, a leased trailer, and a lot of nerve.`,
  },
  {
    year: "2013",
    title: "Cold chain",
    body: "Added multi-temp reefers and started hauling temperature-sensitive freight nationwide.",
  },
  {
    year: "2016",
    title: "Across the line",
    body: "Launched bonded, customs-ready cross-border lanes into and out of the United States.",
  },
  {
    year: "2019",
    title: "One hundred strong",
    body: "Our 100th power unit joined the fleet, all ELD-equipped and telematics-tracked.",
  },
  {
    year: "2022",
    title: "Sea to sea to sea",
    body: "Six regional hubs came online, connecting every major Canadian market.",
  },
  {
    year: "Today",
    title: "Still climbing",
    body: "12M+ kilometres a year at a 99.3% on-time rate, and we're only getting started.",
  },
];

export default function AboutJourney() {
  const rootRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reduce) {
        gsap.set(progressRef.current, { scaleY: 1 });
        return;
      }

      gsap.fromTo(
        progressRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: trackRef.current,
            start: "top 62%",
            end: "bottom 75%",
            scrub: true,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>(".milestone").forEach((el) => {
        gsap.from(el, {
          autoAlpha: 0,
          y: 44,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} className="relative overflow-hidden py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple">
            Our journey
          </p>
          <h2 className="mt-4 font-sans text-[clamp(1.8rem,3.6vw,2.75rem)] font-semibold leading-tight tracking-tight text-foreground [overflow-wrap:break-word] [word-break:normal] hyphens-none">
            Fifteen years, one direction
          </h2>
        </Reveal>

        <div ref={trackRef} className="relative mt-14">
          {/* rail */}
          <span
            aria-hidden="true"
            className="absolute left-4 top-0 h-full w-px -translate-x-1/2 bg-purple/15 md:left-1/2"
          />
          <span
            ref={progressRef}
            aria-hidden="true"
            className="absolute left-4 top-0 h-full w-px -translate-x-1/2 origin-top scale-y-0 bg-orange md:left-1/2"
          />

          <div className="flex flex-col gap-12 md:gap-16">
            {milestones.map((m, i) => {
              const leftSide = i % 2 === 0;
              return (
                <div key={m.year} className="milestone relative pl-12 md:pl-0">
                  {/* node */}
                  <span
                    aria-hidden="true"
                    className="absolute left-4 top-1 z-10 h-4 w-4 -translate-x-1/2 rounded-full bg-orange ring-4 ring-white md:left-1/2"
                  />

                  <div
                    className={`md:w-1/2 ${
                      leftSide
                        ? "md:pr-14 md:text-right"
                        : "md:ml-auto md:pl-14"
                    }`}
                  >
                    <p className="font-display text-3xl leading-none text-purple/25 md:text-4xl">
                      {m.year}
                    </p>
                    <h3 className="mt-2 font-sans text-xl font-semibold tracking-tight text-foreground md:text-2xl">
                      {m.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-grey-dark md:text-base">
                      {m.body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

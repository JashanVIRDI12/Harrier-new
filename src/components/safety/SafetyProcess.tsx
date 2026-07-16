"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Reveal from "@/components/ui/Reveal";

const steps = [
  {
    n: "01",
    title: "Pre-trip inspection",
    body: "Before the wheels turn, the driver walks the truck and trailer against a full inspection checklist.",
  },
  {
    n: "02",
    title: "Route & weather planning",
    body: "Dispatch plans around storms, closures and hours-of-service so no one is pushed into a bad call.",
  },
  {
    n: "03",
    title: "Live in-transit monitoring",
    body: "GPS, speed and harsh-event data stream to the safety desk in real time, every kilometre of the trip.",
  },
  {
    n: "04",
    title: "Hours & fatigue management",
    body: "Automated ELD hours-of-service keeps drivers rested, legal and off the road when they need to be.",
  },
  {
    n: "05",
    title: "Secure delivery & POD",
    body: "A sealed, tamper-checked handoff with proof of delivery closes out every load cleanly.",
  },
];

export default function SafetyProcess() {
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

      gsap.utils.toArray<HTMLElement>(".safety-step").forEach((el) => {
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
    <section
      ref={rootRef}
      className="bg-mesh-purple bg-dots relative overflow-hidden py-16 md:py-24"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 md:px-10">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-orange-light">
            On every load
          </p>
          <h2 className="mt-4 font-sans text-[clamp(1.8rem,3.6vw,2.75rem)] font-semibold leading-tight tracking-tight text-white [overflow-wrap:break-word] [word-break:normal] hyphens-none">
            Five checkpoints between pickup and delivery
          </h2>
        </Reveal>

        <div ref={trackRef} className="relative mt-14">
          {/* rail */}
          <span
            aria-hidden="true"
            className="absolute left-4 top-0 h-full w-px -translate-x-1/2 bg-white/15 md:left-1/2"
          />
          <span
            ref={progressRef}
            aria-hidden="true"
            className="absolute left-4 top-0 h-full w-px -translate-x-1/2 origin-top scale-y-0 bg-orange md:left-1/2"
          />

          <div className="flex flex-col gap-12 md:gap-16">
            {steps.map((step, i) => {
              const leftSide = i % 2 === 0;
              return (
                <div
                  key={step.n}
                  className="safety-step relative pl-12 md:pl-0"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-4 top-1 z-10 h-4 w-4 -translate-x-1/2 rounded-full bg-orange ring-4 ring-purple-dark md:left-1/2"
                  />

                  <div
                    className={`md:w-1/2 ${
                      leftSide
                        ? "md:pr-14 md:text-right"
                        : "md:ml-auto md:pl-14"
                    }`}
                  >
                    <p className="font-display text-3xl leading-none text-white/25 md:text-4xl">
                      {step.n}
                    </p>
                    <h3 className="mt-2 font-sans text-xl font-semibold tracking-tight text-white md:text-2xl">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/70 md:text-base">
                      {step.body}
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

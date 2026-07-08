"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FileText,
  CalendarCheck,
  PackageCheck,
  Radar,
  BadgeCheck,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import Reveal from "@/components/ui/Reveal";

type Step = { icon: LucideIcon; title: string; body: string };

const steps: Step[] = [
  {
    icon: FileText,
    title: "Request a quote",
    body: "Tell us the lane, weight and timing. You get real pricing back in hours, not days.",
  },
  {
    icon: CalendarCheck,
    title: "Book & schedule",
    body: "Lock in the right equipment and a pickup window that fits your dock and your deadline.",
  },
  {
    icon: PackageCheck,
    title: "Pickup",
    body: "A vetted, on-time driver arrives with paperwork sorted and the trailer ready to load.",
  },
  {
    icon: Radar,
    title: "In-transit tracking",
    body: "Live GPS and proactive updates mean you always know exactly where your freight is.",
  },
  {
    icon: BadgeCheck,
    title: "Delivered + POD",
    body: "Signed proof of delivery lands in your inbox the moment the load is dropped.",
  },
];

export default function Process() {
  const rootRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const line = progressRef.current;
      if (!line) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(line, { scaleY: 1 });
        return;
      }
      gsap.registerPlugin(ScrollTrigger);
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top 55%",
            end: "bottom 75%",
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
      id="process"
      className="relative overflow-hidden bg-background py-24 md:py-32"
    >
      <div className="mx-auto max-w-5xl px-5 md:px-10">
        <SectionHeading
          align="center"
          title="From quote to doorstep, five clean steps"
          description="No black boxes and no chasing updates, just a process built to be boringly dependable."
          className="mb-16"
        />

        <div className="relative">
          {/* Center rail */}
          <div className="absolute left-4 top-0 h-full w-px bg-purple/15 md:left-1/2 md:-translate-x-1/2">
            <div
              ref={progressRef}
              className="h-full w-full origin-top scale-y-0 bg-linear-to-b from-purple to-purple-light"
            />
          </div>

          <div className="flex flex-col gap-10 md:gap-4">
            {steps.map((step, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={step.title}
                  className="relative pl-14 md:grid md:grid-cols-2 md:gap-16 md:pl-0"
                >
                  {/* Badge on the rail */}
                  <div className="absolute left-4 top-1 z-10 -translate-x-1/2 md:left-1/2">
                    <span className="glass-strong flex h-9 w-9 items-center justify-center rounded-full font-display text-sm text-purple-dark">
                      {i + 1}
                    </span>
                  </div>

                  <div
                    className={
                      isLeft
                        ? "md:col-start-1 md:pr-10"
                        : "md:col-start-2 md:pl-10"
                    }
                  >
                    <Reveal>
                      <GlassCard
                        spotlight
                        className={`p-6 ${isLeft ? "md:text-right" : ""}`}
                      >
                        <span
                          className={`glass flex h-11 w-11 items-center justify-center rounded-xl text-purple ${
                            isLeft ? "md:ml-auto" : ""
                          }`}
                        >
                          <step.icon className="h-5 w-5" strokeWidth={1.75} />
                        </span>
                        <h3 className="mt-4 font-sans text-xl font-semibold tracking-tight text-foreground">
                          {step.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-grey-dark">
                          {step.body}
                        </p>
                      </GlassCard>
                    </Reveal>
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

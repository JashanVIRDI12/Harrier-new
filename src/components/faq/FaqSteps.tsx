"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Send,
  ReceiptText,
  Truck,
  PackageCheck,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";

type Step = { icon: LucideIcon; title: string; body: string };

const steps: Step[] = [
  {
    icon: Send,
    title: "Tell us the lane",
    body: "Origin, destination, weight and timing. A few lines is all we need to start.",
  },
  {
    icon: ReceiptText,
    title: "Get a quote in an hour",
    body: "Real pricing back fast, with no games and no fine print buried at the bottom.",
  },
  {
    icon: Truck,
    title: "We pick up and haul",
    body: "Tracked door to door by a driver who treats your freight like their own.",
  },
  {
    icon: PackageCheck,
    title: "Delivered with POD",
    body: "Signed, sealed and closed out with proof of delivery on every door.",
  },
];

export default function FaqSteps() {
  const rootRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (reduce) {
        gsap.set(lineRef.current, { scaleX: 1 });
        return;
      }

      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: gridRef.current,
            start: "top 68%",
            end: "top 28%",
            scrub: true,
          },
        },
      );

      gsap.from(".faq-node", {
        scale: 0,
        autoAlpha: 0,
        stagger: 0.12,
        duration: 0.5,
        ease: "back.out(1.7)",
        scrollTrigger: { trigger: gridRef.current, start: "top 72%", once: true },
      });
    },
    { scope: rootRef },
  );

  return (
    <section ref={rootRef} className="bg-bloom-light relative overflow-hidden py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple">
            How it works
          </p>
          <h2 className="mt-4 font-sans text-[clamp(1.8rem,3.6vw,2.75rem)] font-semibold leading-tight tracking-tight text-foreground [overflow-wrap:break-word] [word-break:normal] hyphens-none">
            From first message to final mile
          </h2>
        </Reveal>

        <div ref={gridRef} className="relative mt-14">
          {/* connector line (desktop) */}
          <div
            aria-hidden="true"
            className="absolute left-0 right-0 top-7 hidden md:block"
          >
            <span className="absolute inset-x-[12%] top-0 block h-px bg-purple/15" />
            <span
              ref={lineRef}
              className="absolute inset-x-[12%] top-0 block h-px origin-left bg-orange"
              style={{ transform: "scaleX(0)" }}
            />
          </div>

          <div className="grid gap-10 md:grid-cols-4 md:gap-6">
            {steps.map((step, i) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="relative flex items-start gap-4 md:flex-col md:items-center md:text-center"
                >
                  <span className="faq-node relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-purple text-white shadow-lg shadow-purple/25">
                    <Icon className="h-6 w-6" strokeWidth={1.75} />
                    <span className="absolute -right-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-orange font-sans text-[11px] font-bold text-white ring-2 ring-[color:var(--background)]">
                      {i + 1}
                    </span>
                  </span>
                  <div className="md:mt-5">
                    <h3 className="font-sans text-lg font-semibold tracking-tight text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-grey-dark md:mx-auto md:max-w-[16rem]">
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

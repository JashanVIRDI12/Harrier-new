"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  HeartHandshake,
  Gauge,
  Eye,
  Users,
  Check,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { images } from "@/lib/images";

type Value = {
  icon: LucideIcon;
  title: string;
  body: string;
  image: string;
  points: string[];
};

const values: Value[] = [
  {
    icon: HeartHandshake,
    title: "Keep your word",
    body: "A promise on a load is a promise, not a target. If we quoted it, we hit it, or you hear about it first.",
    image: images.handshake,
    points: ["Rate locked at quote", "On-time, or a call before you ask"],
  },
  {
    icon: Gauge,
    title: "Move with urgency",
    body: "Freight doesn't wait, and neither do we. Every hour saved is an hour your customer gets back.",
    image: images.cityNight,
    points: ["Quotes in under an hour", "Dispatch that answers 24/7"],
  },
  {
    icon: Eye,
    title: "Radical transparency",
    body: "You should never have to chase us for an update. Live tracking and honest answers come standard.",
    image: images.safetyInspection,
    points: ["Live GPS on every load", "Proactive status, no surprises"],
  },
  {
    icon: Users,
    title: "Look after our people",
    body: "Good drivers stay when they're respected. Our culture on the road is our biggest advantage off it.",
    image: images.team,
    points: ["Top-of-market pay", "Modern, well-maintained equipment"],
  },
];

export default function AboutValues() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.registerPlugin(ScrollTrigger);

      gsap.utils.toArray<HTMLElement>(".value-img").forEach((img) => {
        const row = img.closest(".value-row");
        gsap.fromTo(
          img,
          { yPercent: -10 },
          {
            yPercent: 10,
            ease: "none",
            scrollTrigger: {
              trigger: row,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      className="bg-mesh-purple bg-dots relative overflow-hidden py-16 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-orange-light">
            What we stand for
          </p>
          <h2 className="mt-4 font-sans text-[clamp(1.9rem,4.4vw,3.25rem)] font-semibold leading-tight tracking-tight text-white [overflow-wrap:break-word] [word-break:normal] hyphens-none">
            Four rules we don&apos;t bend
          </h2>
        </Reveal>

        <div className="mt-14 flex flex-col gap-16 md:mt-20 md:gap-28">
          {values.map((value, i) => {
            const flip = i % 2 === 1;
            const Icon = value.icon;
            return (
              <div
                key={value.title}
                className="value-row grid items-center gap-8 md:grid-cols-2 md:gap-14"
              >
                {/* Photo */}
                <div className={flip ? "md:order-2" : ""}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-2xl shadow-black/40 ring-1 ring-white/10">
                    <div className="value-img absolute inset-[-12%] will-change-transform">
                      <Image
                        src={value.image}
                        alt={`Harrier Transport — ${value.title}`}
                        fill
                        sizes="(max-width: 768px) 92vw, 46vw"
                        className="object-cover"
                      />
                    </div>
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-linear-to-t from-purple-dark/85 via-purple-dark/20 to-transparent"
                    />

                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-5 top-1 select-none font-display text-[6rem] leading-none text-transparent md:text-[8rem]"
                      style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.22)" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <span className="glass-dark absolute bottom-5 left-5 flex h-14 w-14 items-center justify-center rounded-2xl text-orange-light">
                      <Icon className="h-7 w-7" strokeWidth={1.6} />
                    </span>
                  </div>
                </div>

                {/* Copy */}
                <div className={flip ? "md:order-1 md:pr-6" : "md:pl-6"}>
                  <Reveal stagger={0.08}>
                    <span className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.25em] text-orange-light">
                      <span className="h-px w-8 bg-orange" />
                      Rule {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-4 font-sans text-3xl font-semibold tracking-tight text-white md:text-4xl">
                      {value.title}
                    </h3>
                    <p className="mt-4 max-w-md text-base leading-relaxed text-white/70 md:text-lg">
                      {value.body}
                    </p>
                    <ul className="mt-6 flex flex-col gap-3">
                      {value.points.map((point) => (
                        <li
                          key={point}
                          className="flex items-center gap-3 text-sm text-white/85 md:text-base"
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange/20 text-orange-light ring-1 ring-inset ring-orange/30">
                            <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                          </span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

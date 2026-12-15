"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ShieldCheck, Radio, Leaf } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import GlassCard from "@/components/ui/GlassCard";
import { founderNames } from "@/lib/founders";
import { images } from "@/lib/images";

const values = [
  {
    icon: ShieldCheck,
    title: "Reliability, engineered",
    body: "On-time performance tracked on every lane, backed by real-time ELD data.",
  },
  {
    icon: Radio,
    title: "Always-on dispatch",
    body: "A live operations desk that answers in minutes, not business days.",
  },
  {
    icon: Leaf,
    title: "Cleaner miles",
    body: "A modern, fuel-efficient fleet cutting emissions per tonne-kilometre.",
  },
];

export default function About() {
  const rootRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.registerPlugin(SplitText, ScrollTrigger);

      // Headline line reveal
      const headline = headlineRef.current;
      const runSplit = () => {
        if (!headline) return;
        const split = SplitText.create(headline, { type: "lines", mask: "lines" });
        gsap.set(headline, { autoAlpha: 1 });
        gsap.from(split.lines, {
          yPercent: 110,
          duration: 0.9,
          stagger: 0.12,
          ease: "power4.out",
          scrollTrigger: { trigger: headline, start: "top 85%", once: true },
        });
      };
      gsap.set(headline, { autoAlpha: 0 });
      if (document.fonts?.status === "loaded") runSplit();
      else document.fonts.ready.then(runSplit);

      // Floating chip parallax
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = Number(el.dataset.parallax);
        gsap.to(el, {
          yPercent: speed,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      id="about"
      className="bg-bloom-light relative overflow-hidden py-24 md:py-36"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-5 md:grid-cols-2 md:gap-16 md:px-10">
        {/* Left — statement */}
        <div>
          <h2
            ref={headlineRef}
            className="font-sans text-[clamp(1.9rem,4vw,3.25rem)] font-semibold leading-[1.12] tracking-tight text-foreground [overflow-wrap:break-word] [word-break:normal] hyphens-none"
          >
            We keep Canada moving,
            <br />
            one shipment at a time.
          </h2>

          <Reveal
            as="p"
            delay={0.1}
            className="mt-6 max-w-lg text-base leading-relaxed text-grey-dark md:text-lg"
          >
            {founderNames} founded Harrier Transport in Ontario in 2009. Today,
            we&apos;re a coast-to-coast carrier trusted by shippers who can&apos;t
            afford surprises. We pair seasoned drivers with modern equipment and
            transparent tracking, so your freight arrives exactly when you were
            promised.
          </Reveal>

          <div className="mt-10 flex flex-col gap-5">
            {values.map((value, i) => (
              <Reveal
                key={value.title}
                delay={0.05 * i}
                className="flex items-start gap-4"
              >
                <span className="glass flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-purple">
                  <value.icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <div>
                  <p className="font-medium text-foreground">{value.title}</p>
                  <p className="text-sm text-grey-dark">{value.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Right — photo with floating glass chips */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl shadow-purple-dark/20">
            <Image
              src={images.mountainConvoy}
              alt="Harrier Transport truck on a highway through the Canadian Rockies"
              fill
              sizes="(max-width: 768px) 90vw, 42vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-purple-dark/45 via-transparent to-transparent"
            />
          </div>

          <div
            data-parallax="-14"
            className="absolute -left-4 top-10 w-52 md:-left-10"
          >
            <GlassCard variant="strong" className="p-5">
              <p className="font-display text-4xl text-purple-dark">15</p>
              <p className="mt-1 text-sm font-medium text-foreground">
                years on the road
              </p>
            </GlassCard>
          </div>

          <div
            data-parallax="10"
            className="absolute -right-4 bottom-24 w-48 md:-right-8"
          >
            <GlassCard variant="strong" className="p-5">
              <p className="font-display text-3xl text-purple-dark">24/7</p>
              <p className="mt-1 text-sm font-medium text-foreground">
                live dispatch
              </p>
            </GlassCard>
          </div>

          <div
            data-parallax="-8"
            className="glass-strong absolute -bottom-4 left-10 flex items-center gap-3 rounded-full px-5 py-3"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-purple-light opacity-70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-purple" />
            </span>
            <span className="text-sm font-medium text-foreground">
              Coast to coast
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { images } from "@/lib/images";

const chips = [
  "CVOR Excellent",
  "100% ELD-equipped",
  "Sub-4-year fleet",
  "24/7 safety desk",
];

export default function SafetyHero() {
  const rootRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      gsap.registerPlugin(SplitText, ScrollTrigger);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const bg = bgRef.current;
      const title = titleRef.current;
      if (!bg || !title) return;

      gsap.set(bg, { scale: 1.16 });
      gsap.set([".safety-hero-rise", title], { autoAlpha: 0 });
      gsap.set(".safety-hero-rise", { y: 28 });

      const build = () => {
        const split = SplitText.create(title, { type: "words,chars", mask: "chars", wordsClass: "inline-block" });
        gsap.set(title, { autoAlpha: 1 });

        gsap
          .timeline()
          .to(bg, { scale: 1, duration: 1.9, ease: "power2.out" }, 0)
          .from(
            split.chars,
            { yPercent: 120, stagger: 0.02, duration: 0.85, ease: "power4.out" },
            0.25,
          )
          .to(
            ".safety-hero-rise",
            { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.7, ease: "power3.out" },
            0.55,
          );
      };

      if (document.fonts?.status === "loaded") build();
      else document.fonts.ready.then(build);

      gsap.to(bg, {
        yPercent: 14,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      className="relative flex min-h-[90vh] items-end overflow-hidden"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div ref={bgRef} className="absolute inset-[-8%] will-change-transform">
          <Image
            src={images.snowHighway}
            alt=""
            fill
            preload
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-t from-purple-dark/95 via-purple-dark/55 to-purple-dark/35"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-16 pt-32 md:px-10 md:pb-24">
        <nav className="safety-hero-rise mb-6 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-white/60">
          <Link href="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <span className="text-orange">/</span>
          <span className="text-white/85">Safety</span>
        </nav>

        <h1
          ref={titleRef}
          className="max-w-4xl font-sans text-[clamp(2.4rem,6vw,4.75rem)] font-semibold leading-[1.02] tracking-tight text-white [overflow-wrap:break-word] [word-break:normal] hyphens-none"
        >
          Everyone home safe, every load intact
        </h1>

        <p className="safety-hero-rise mt-6 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
          Safety isn&apos;t a department at Harrier. It&apos;s the operating
          system behind every hire, every route and every kilometre.
        </p>

        <div className="safety-hero-rise mt-9 flex flex-wrap gap-2.5">
          {chips.map((chip) => (
            <span
              key={chip}
              className="glass-dark rounded-full px-4 py-2 text-sm font-medium text-white"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { images } from "@/lib/images";

export default function ContactHero() {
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
      gsap.set([".ct-hero-rise", title], { autoAlpha: 0 });
      gsap.set(".ct-hero-rise", { y: 26 });

      const build = () => {
        const split = SplitText.create(title, { type: "words,chars", mask: "chars", wordsClass: "inline-block" });
        gsap.set(title, { autoAlpha: 1 });
        gsap
          .timeline()
          .to(bg, { scale: 1, duration: 1.9, ease: "power2.out" }, 0)
          .from(
            split.chars,
            { yPercent: 120, stagger: 0.02, duration: 0.85, ease: "power4.out" },
            0.2,
          )
          .to(
            ".ct-hero-rise",
            { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.6, ease: "power3.out" },
            0.5,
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
      className="relative flex min-h-[70vh] items-end overflow-hidden md:min-h-[75vh]"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div ref={bgRef} className="absolute inset-[-8%] will-change-transform">
          <Image
            src={images.warehouseLoading}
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
        className="absolute inset-0 bg-linear-to-t from-purple-dark/95 via-purple-dark/60 to-purple-dark/40"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-14 pt-32 md:px-10 md:pb-20">
        <nav className="ct-hero-rise mb-6 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-white/60">
          <Link href="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <span className="text-orange">/</span>
          <span className="text-white/85">Contact</span>
        </nav>

        <h1
          ref={titleRef}
          className="max-w-3xl font-sans text-[clamp(2.4rem,6vw,4.75rem)] font-semibold leading-[1.02] tracking-tight text-white [overflow-wrap:break-word] [word-break:normal] hyphens-none"
        >
          Let&apos;s move your freight
        </h1>

        <p className="ct-hero-rise mt-6 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
          Tell us about your lane and you&apos;ll have real pricing back within
          one business hour. Prefer to talk? Our dispatch line is always open.
        </p>
      </div>
    </section>
  );
}

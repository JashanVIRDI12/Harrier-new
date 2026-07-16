"use client";

import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";

export default function FaqHero() {
  const rootRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      gsap.registerPlugin(SplitText);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const title = titleRef.current;
      if (!title) return;

      gsap.set([".faq-hero-rise", title], { autoAlpha: 0 });
      gsap.set(".faq-hero-rise", { y: 26 });

      const build = () => {
        const split = SplitText.create(title, { type: "words,chars", mask: "chars", wordsClass: "inline-block" });
        gsap.set(title, { autoAlpha: 1 });
        gsap
          .timeline()
          .from(split.chars, {
            yPercent: 120,
            stagger: 0.02,
            duration: 0.8,
            ease: "power4.out",
          })
          .to(
            ".faq-hero-rise",
            { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.6, ease: "power3.out" },
            0.3,
          );
      };

      if (document.fonts?.status === "loaded") build();
      else document.fonts.ready.then(build);
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      className="bg-mesh-purple bg-dots relative overflow-hidden"
    >
      {/* watermark question mark */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 top-6 select-none font-display text-[40vw] leading-none text-white/[0.04] md:text-[26vw]"
      >
        ?
      </span>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-orange/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-16 pt-32 md:px-10 md:pb-20 md:pt-40">
        <nav className="faq-hero-rise mb-6 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-white/55">
          <Link href="/" className="transition-colors hover:text-white">
            Home
          </Link>
          <span className="text-orange">/</span>
          <span className="text-white/80">FAQ</span>
        </nav>

        <h1
          ref={titleRef}
          className="max-w-3xl font-sans text-[clamp(2.4rem,6vw,4.5rem)] font-semibold leading-[1.02] tracking-tight text-white [overflow-wrap:break-word] [word-break:normal] hyphens-none"
        >
          Questions, answered
        </h1>

        <p className="faq-hero-rise mt-6 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
          The things shippers ask us most, grouped so you can jump straight to
          what you need. Still stuck? Our dispatch team never sleeps.
        </p>

        <div className="faq-hero-rise mt-9 flex flex-wrap gap-3">
          <Link
            href="#faqs"
            className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-purple-dark transition-colors hover:bg-orange hover:text-white"
          >
            Browse questions
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            Ask us directly
          </Link>
        </div>
      </div>
    </section>
  );
}

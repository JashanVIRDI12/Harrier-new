"use client";

import Image from "next/image";
import { images } from "@/lib/images";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { navLinks } from "./nav-links";
import { scrollToId } from "@/lib/smooth-scroll";
import MagneticLink from "./ui/MagneticLink";
import IndicatorNav from "./ui/IndicatorNav";
import MobileMenu from "./ui/MobileMenu";

export default function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);

  const rootRef = useRef<HTMLElement>(null);
  const bgScrollRef = useRef<HTMLDivElement>(null); // scroll parallax + entrance reveal
  const bgParallaxRef = useRef<HTMLDivElement>(null); // mouse parallax
  const wordmarkRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const cueRef = useRef<HTMLDivElement>(null);
  const cueDotRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      gsap.registerPlugin(SplitText, ScrollTrigger);

      // Reduced motion: leave everything in its natural, visible state.
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const bgScroll = bgScrollRef.current;
      const bgParallax = bgParallaxRef.current;
      const wordmark = wordmarkRef.current;
      const headline = headlineRef.current;

      // --- Initial states (synchronous → runs before paint, so no flash) ---
      gsap.set(bgScroll, {
        scale: 1.18,
        clipPath: "inset(0% 0% 100% 0%)",
        transformOrigin: "center",
      });
      gsap.set(".nav-link", { autoAlpha: 0, y: -10 });
      gsap.set([ctaRef.current, cueRef.current], { autoAlpha: 0, y: 20 });
      gsap.set([wordmark, headline], { autoAlpha: 0 });

      // --- Entrance timeline (built after fonts load so SplitText measures
      //     line/character breaks against the real Notable/Montserrat glyphs) ---
      const build = () => {
        if (!wordmark || !headline) return;

        const wordSplit = SplitText.create(wordmark, {
          type: "words,chars",
          mask: "chars",
          wordsClass: "inline-block",
        });
        const headSplit = SplitText.create(headline, {
          type: "lines",
          mask: "lines",
        });

        gsap.set([wordmark, headline], { autoAlpha: 1 });

        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
        tl.to(
          bgScroll,
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "power3.out" },
          0,
        )
          .to(bgScroll, { scale: 1, duration: 2.6, ease: "power2.out" }, 0)
          .from(
            wordSplit.chars,
            { yPercent: 120, duration: 0.9, stagger: 0.035 },
            0.45,
          )
          .to(
            ".nav-link",
            { autoAlpha: 1, y: 0, duration: 0.6, stagger: 0.06 },
            0.7,
          )
          .from(
            headSplit.lines,
            { yPercent: 110, duration: 0.9, stagger: 0.12 },
            0.95,
          )
          .to(
            [ctaRef.current, cueRef.current],
            { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.12 },
            1.35,
          );

        // Looping scroll cue: a dot travelling down the line.
        gsap.fromTo(
          cueDotRef.current,
          { y: -16 },
          { y: 34, duration: 1.4, ease: "power1.in", repeat: -1, delay: 1.9 },
        );
      };

      if (document.fonts?.status === "loaded") build();
      else document.fonts.ready.then(build);

      // --- Light scroll parallax on the background (activates once the page
      //     has sections to scroll past; harmless while hero-only) ---
      gsap.to(bgScroll, {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // --- Mouse parallax (fine pointers only) ---
      if (window.matchMedia("(pointer: fine)").matches) {
        const bgX = gsap.quickTo(bgParallax, "xPercent", {
          duration: 0.9,
          ease: "power3.out",
        });
        const bgY = gsap.quickTo(bgParallax, "yPercent", {
          duration: 0.9,
          ease: "power3.out",
        });
        const wordX = gsap.quickTo(wordmark, "x", {
          duration: 1,
          ease: "power3.out",
        });
        const wordY = gsap.quickTo(wordmark, "y", {
          duration: 1,
          ease: "power3.out",
        });

        const onMove = (e: PointerEvent) => {
          const relX = (e.clientX / window.innerWidth - 0.5) * 2;
          const relY = (e.clientY / window.innerHeight - 0.5) * 2;
          bgX(relX * 3);
          bgY(relY * 3);
          wordX(relX * -16);
          wordY(relY * -8);
        };

        window.addEventListener("pointermove", onMove);
        return () => window.removeEventListener("pointermove", onMove);
      }
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      id="top"
      className="relative min-h-screen overflow-hidden"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-purple"
      >
        Skip to content
      </a>

      {/* Background image (optimized, preloaded LCP) with reveal + parallax */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <div ref={bgScrollRef} className="absolute inset-0 will-change-transform">
          <div
            ref={bgParallaxRef}
            className="absolute inset-[-6%] will-change-transform"
          >
            <Image
              src={images.heroFleet}
              alt=""
              fill
              preload
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
      <div
        className="absolute inset-0 bg-linear-to-b from-purple-dark/55 via-purple/20 to-grey-dark/60"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Header — wordmark + nav */}
        <header className="w-full shrink-0 px-3 md:px-5">
          <p
            ref={wordmarkRef}
            className="hero-wordmark font-display uppercase text-white"
            aria-hidden="true"
          >
            HARRIER
          </p>

          <div className="relative z-20 flex items-center justify-end gap-6 py-3 md:py-4 md:pr-2">
            <IndicatorNav
              links={navLinks}
              className="hidden items-center gap-6 md:flex lg:gap-10"
              linkClassName={() =>
                "nav-link relative py-1 text-sm font-medium tracking-wide text-white/90 transition-colors duration-300 hover:text-white"
              }
            />

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span
                className={`h-px w-6 bg-white transition-all duration-300 ${
                  menuOpen ? "translate-y-[3.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-px w-6 bg-white transition-all duration-300 ${
                  menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </header>

        <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

        {/* Headline + CTA — lower left */}
        <div className="mt-auto px-5 pb-14 pt-16 md:px-10 md:pb-20 md:pt-24">
          <h1
            ref={headlineRef}
            id="main-content"
            className="max-w-xl font-sans text-[clamp(2rem,4.5vw,3.5rem)] font-normal leading-[1.15] text-white [overflow-wrap:break-word] [word-break:normal] hyphens-none"
          >
            Crafting the
            <br />
            Future of Canadian
            <br />
            Transport
          </h1>

          <div ref={ctaRef} className="mt-8 inline-block">
            <MagneticLink
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("#about");
              }}
              className="group inline-flex items-center gap-2 border border-white px-7 py-3 text-sm font-medium tracking-wide text-white transition-colors hover:bg-white/10"
            >
              <span>Learn More</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1"
              >
                →
              </span>
            </MagneticLink>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        ref={cueRef}
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
      >
        <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/60">
          Scroll
        </span>
        <span className="relative block h-10 w-px overflow-hidden bg-white/20">
          <span
            ref={cueDotRef}
            className="absolute left-0 top-0 block h-4 w-px bg-white"
          />
        </span>
      </div>
    </section>
  );
}

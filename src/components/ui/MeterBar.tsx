"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** A single-value progress bar that fills to `value` (0–1) when scrolled in. */
export default function MeterBar({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(el, { scaleX: value });
        return;
      }
      gsap.registerPlugin(ScrollTrigger);
      gsap.fromTo(
        el,
        { scaleX: 0 },
        {
          scaleX: value,
          duration: 1.5,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
        },
      );
    },
    { scope: ref },
  );

  return (
    <span className="block h-full w-full overflow-hidden rounded-full bg-white/10">
      <span
        ref={ref}
        className="block h-full w-full origin-left rounded-full bg-linear-to-r from-orange to-orange-light"
        style={{ transform: "scaleX(0)" }}
      />
    </span>
  );
}

"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type RevealProps = {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  /** Vertical offset to animate from (px). */
  y?: number;
  delay?: number;
  duration?: number;
  /** Stagger direct children instead of the wrapper itself. */
  stagger?: number;
};

/**
 * Scroll-reveal wrapper. Fades + rises into view once. When `stagger` is set,
 * its direct children animate in sequence. Respects reduced motion (static).
 */
export default function Reveal({
  children,
  className,
  as,
  y = 28,
  delay = 0,
  duration = 0.9,
  stagger,
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const Tag = (as ?? "div") as ElementType;

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.registerPlugin(ScrollTrigger);

      const targets =
        stagger != null ? (Array.from(el.children) as HTMLElement[]) : el;

      gsap.from(targets, {
        y,
        autoAlpha: 0,
        duration,
        delay,
        ease: "power3.out",
        stagger: stagger ?? 0,
        // Clear the transform once revealed so CSS hover transforms still work.
        clearProps: "transform",
        scrollTrigger: {
          trigger: el,
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

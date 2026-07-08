"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

type MarqueeProps = {
  children: ReactNode;
  /** Pixels per second. */
  speed?: number;
  reverse?: boolean;
  /** Gap between items, in px. */
  gap?: number;
  className?: string;
};

/**
 * Seamless infinite horizontal marquee. Renders two copies of the children and
 * loops by exactly one period. Pauses on hover; static under reduced motion.
 */
export default function Marquee({
  children,
  speed = 60,
  reverse = false,
  gap = 28,
  className = "",
}: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useGSAP(
    () => {
      const track = trackRef.current;
      if (!track) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const distance = (track.scrollWidth + gap) / 2;
      tweenRef.current = gsap.fromTo(
        track,
        { x: reverse ? -distance : 0 },
        {
          x: reverse ? 0 : -distance,
          duration: distance / speed,
          ease: "none",
          repeat: -1,
        },
      );
    },
    { scope: trackRef, dependencies: [speed, reverse, gap] },
  );

  const setPaused = (paused: boolean) => {
    if (tweenRef.current) tweenRef.current.paused(paused);
  };

  const groupStyle = { gap: `${gap}px` };

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div
        ref={trackRef}
        className="flex w-max flex-nowrap will-change-transform"
        style={groupStyle}
      >
        <div className="flex shrink-0 flex-nowrap" style={groupStyle}>
          {children}
        </div>
        <div
          className="flex shrink-0 flex-nowrap"
          style={groupStyle}
          aria-hidden="true"
        >
          {children}
        </div>
      </div>
    </div>
  );
}

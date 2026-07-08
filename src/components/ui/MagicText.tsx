"use client";

import { useRef, type ElementType } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type MagicTextProps = {
  text: string;
  className?: string;
  as?: ElementType;
};

/**
 * Scroll-reveal text: each word brightens and un-blurs in sequence as the
 * paragraph scrolls up through the viewport (à la HextaUI "magic text"),
 * built on GSAP SplitText + a scrubbed ScrollTrigger. Static under reduced
 * motion.
 */
export default function MagicText({ text, className, as }: MagicTextProps) {
  const ref = useRef<HTMLElement>(null);
  const Tag = (as ?? "p") as ElementType;

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      // Reduced motion: leave text fully legible, no reveal.
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.registerPlugin(SplitText, ScrollTrigger);

      const run = () => {
        const split = SplitText.create(el, { type: "words" });
        gsap.set(split.words, { opacity: 0.18, filter: "blur(5px)" });
        gsap.to(split.words, {
          opacity: 1,
          filter: "blur(0px)",
          ease: "none",
          stagger: 0.6,
          scrollTrigger: {
            trigger: el,
            start: "top 82%",
            end: "bottom 58%",
            scrub: true,
          },
        });
      };

      if (document.fonts?.status === "loaded") run();
      else document.fonts.ready.then(run);
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className}>
      {text}
    </Tag>
  );
}

"use client";

import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import type { NavLinkItem } from "@/components/nav-links";

type IndicatorNavProps = {
  links: NavLinkItem[];
  /** Current route, for the indicator's resting position. Omit if no link should read as active. */
  activeHref?: string | null;
  className?: string;
  linkClassName: (active: boolean) => string;
  /** Bar under the hovered/active link. Defaults to the brand orange gradient. */
  indicatorClassName?: string;
};

/**
 * A nav whose links share a single indicator bar: it glides to whichever link
 * is hovered, and rests under the active route when the pointer leaves.
 */
export default function IndicatorNav({
  links,
  activeHref = null,
  className,
  linkClassName,
  indicatorClassName = "bg-linear-to-r from-orange to-orange-light",
}: IndicatorNavProps) {
  const navRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef(new Map<string, HTMLAnchorElement>());
  const reduceMotionRef = useRef(false);

  const moveIndicator = (el: HTMLAnchorElement | null, animate: boolean) => {
    const nav = navRef.current;
    const indicator = indicatorRef.current;
    if (!nav || !indicator) return;

    if (!el) {
      gsap.to(indicator, { opacity: 0, duration: 0.25, ease: "power2.out" });
      return;
    }

    const navRect = nav.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    gsap.to(indicator, {
      opacity: 1,
      x: elRect.left - navRect.left,
      width: elRect.width,
      duration: animate && !reduceMotionRef.current ? 0.45 : 0,
      ease: "power3.out",
    });
  };

  useGSAP(
    () => {
      reduceMotionRef.current = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      moveIndicator(activeHref ? linkRefs.current.get(activeHref) ?? null : null, false);
    },
    { scope: navRef, dependencies: [activeHref] },
  );

  const handleLeave = () => {
    moveIndicator(activeHref ? linkRefs.current.get(activeHref) ?? null : null, true);
  };

  return (
    <nav ref={navRef} onMouseLeave={handleLeave} className={`relative ${className ?? ""}`}>
      {links.map((link) => {
        const active = activeHref === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            ref={(el) => {
              if (el) linkRefs.current.set(link.href, el);
            }}
            onMouseEnter={(e) => moveIndicator(e.currentTarget, true)}
            className={linkClassName(active)}
          >
            {link.label}
          </Link>
        );
      })}
      <span
        ref={indicatorRef}
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-0 left-0 h-[2px] w-0 rounded-full opacity-0 ${indicatorClassName}`}
      />
    </nav>
  );
}

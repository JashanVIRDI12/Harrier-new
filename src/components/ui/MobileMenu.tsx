"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { navLinks } from "@/components/nav-links";
import { startScroll, stopScroll } from "@/lib/smooth-scroll";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

/**
 * Full-screen mobile nav: numbered manifest-style rows over the brand's dark
 * mesh, staggered in on open. Shared by the hero's inline header and the
 * fixed pill navbar so both hamburgers open the exact same menu.
 */
export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      stopScroll();
      document.body.style.overflow = "hidden";
    } else {
      startScroll();
      document.body.style.overflow = "";
    }
    return () => {
      startScroll();
      document.body.style.overflow = "";
    };
  }, [open]);

  useGSAP(
    () => {
      const panel = panelRef.current;
      if (!panel) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const rows = panel.querySelectorAll(".mobile-nav-row");

      if (open) {
        if (reduce) {
          gsap.set(panel, { autoAlpha: 1, pointerEvents: "auto" });
          gsap.set(rows, { autoAlpha: 1, y: 0 });
          return;
        }
        gsap.set(panel, { pointerEvents: "auto" });
        gsap
          .timeline()
          .to(panel, { autoAlpha: 1, duration: 0.4, ease: "power2.out" })
          .from(
            rows,
            { autoAlpha: 0, y: 24, stagger: 0.06, duration: 0.55, ease: "power3.out" },
            0.1,
          );
      } else {
        if (reduce) {
          gsap.set(panel, { autoAlpha: 0, pointerEvents: "none" });
          return;
        }
        gsap.to(panel, {
          autoAlpha: 0,
          duration: 0.3,
          ease: "power2.in",
          onComplete: () => gsap.set(panel, { pointerEvents: "none" }),
        });
      }
    },
    { scope: panelRef, dependencies: [open] },
  );

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      aria-hidden={!open}
      className="bg-mesh-purple bg-dots invisible fixed inset-0 z-40 flex flex-col opacity-0 md:hidden"
    >
      <div className="flex flex-1 flex-col justify-center px-6 pt-24 pb-10">
        <nav className="flex flex-col">
          {navLinks.map((link, i) => {
            const activeLink = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className={`mobile-nav-row group flex items-baseline gap-4 border-b border-white/10 py-4 ${
                  i === 0 ? "border-t" : ""
                }`}
              >
                <span className="font-display text-xs text-white/35">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`font-sans text-3xl font-medium tracking-tight transition-colors duration-300 ${
                    activeLink ? "text-orange-light" : "text-white group-hover:text-orange-light"
                  }`}
                >
                  {link.label}
                </span>
                <ArrowUpRight
                  className="ml-auto h-5 w-5 shrink-0 text-white/30 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange-light"
                  strokeWidth={1.75}
                />
              </Link>
            );
          })}
        </nav>

        <div className="mobile-nav-row mt-10 flex flex-col items-center gap-4">
          <Link
            href="/contact"
            onClick={onClose}
            className="w-full rounded-full bg-white px-8 py-3.5 text-center text-base font-semibold text-purple-dark transition-colors hover:bg-orange-light hover:text-white"
          >
            Get a quote
          </Link>
          <a
            href="tel:18005550147"
            className="text-sm font-medium text-white/55 transition-colors hover:text-white"
          >
            Or call dispatch · 1-800-555-0147
          </a>
        </div>
      </div>
    </div>
  );
}

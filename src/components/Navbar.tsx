"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks } from "./nav-links";
import IndicatorNav from "./ui/IndicatorNav";
import MobileMenu from "./ui/MobileMenu";

/**
 * Fixed glassmorphic navbar. On the homepage it slides in once the hero is
 * scrolled past; on every other route it is visible immediately.
 */
export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [pastHero, setPastHero] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);

  // Close mobile menu when the route changes (including back/forward).
  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setMenuOpen(false);
  }

  const show = !isHome || pastHero;

  useEffect(() => {
    if (!isHome) return;

    const onScroll = () =>
      setPastHero(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isHome]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 px-3 transition-all duration-500 md:px-5 ${
          show
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-full opacity-0"
        }`}
      >
        <div className="glass mx-auto mt-3 flex max-w-6xl items-center justify-between gap-6 rounded-full px-5 py-2.5 md:px-6">
          <Link href="/" className="flex items-center" aria-label="Harrier Transport — home">
            <Image
              src="/logo.png"
              alt="Harrier Transport"
              width={1559}
              height={352}
              className="h-7 w-auto"
            />
          </Link>

          <IndicatorNav
            links={navLinks}
            activeHref={pathname}
            className="hidden items-center gap-7 md:flex"
            linkClassName={(active) =>
              `relative py-1 text-sm font-medium transition-colors duration-300 ${
                active ? "text-purple-dark" : "text-grey-dark hover:text-purple"
              }`
            }
          />

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="hidden rounded-full bg-purple px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-purple-dark md:inline-block"
            >
              Get a quote
            </Link>

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span
                className={`h-px w-6 bg-purple-dark transition-all duration-300 ${
                  menuOpen ? "translate-y-[3.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-px w-6 bg-purple-dark transition-all duration-300 ${
                  menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

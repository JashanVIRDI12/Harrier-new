import type Lenis from "lenis";

// Module-level singleton so any client component (Navbar, Hero, footer) can
// trigger a smooth anchor scroll without threading React context through the
// server/client boundary.
let lenisInstance: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenisInstance = instance;
}

/** Pause smooth scroll (e.g. while a full-screen overlay is open). */
export function stopScroll() {
  lenisInstance?.stop();
}

/** Resume smooth scroll after {@link stopScroll}. */
export function startScroll() {
  lenisInstance?.start();
}

/** Smoothly scroll to an absolute Y position. Falls back to native scroll. */
export function scrollToY(y: number) {
  if (lenisInstance) {
    lenisInstance.scrollTo(y, { duration: 1 });
    return;
  }
  window.scrollTo({ top: y, behavior: "smooth" });
}

/** Smoothly scroll to an element by id/hash. Falls back to native scroll. */
export function scrollToId(hash: string) {
  // Scroll to the very top for the brand / "#" / "#top".
  if (hash === "#" || hash === "#top") {
    if (lenisInstance) lenisInstance.scrollTo(0, { duration: 1.2 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  const target = hash.startsWith("#") ? hash : `#${hash}`;
  if (lenisInstance) {
    lenisInstance.scrollTo(target, { duration: 1.2, offset: 0 });
    return;
  }
  document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
}

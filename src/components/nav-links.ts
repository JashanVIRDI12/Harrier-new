export type NavLinkItem = { label: string; href: string };

// Real page routes (multi-page site).
export const navLinks: NavLinkItem[] = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Safety", href: "/safety" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

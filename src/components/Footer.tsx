import Link from "next/link";
import Image from "next/image";
import { Globe, AtSign, Share2, Mail, Phone, MapPin } from "lucide-react";
import { navLinks } from "./nav-links";

export default function Footer() {
  return (
    <footer className="bg-mesh-purple relative overflow-hidden border-t border-white/10 text-white">
      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-2 gap-10 px-5 py-14 md:grid-cols-4 md:px-10">
        <div className="col-span-2 md:col-span-1">
          <Link href="/" aria-label="Harrier Transport — home">
            <Image
              src="/logo.png"
              alt="Harrier Transport"
              width={1559}
              height={352}
              className="h-8 w-auto"
            />
          </Link>
          <p className="mt-3 max-w-xs text-sm text-white/55">
            Crafting the future of Canadian transport, one dependable shipment
            at a time.
          </p>
          <div className="mt-5 flex gap-3">
            {[Globe, AtSign, Share2].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-purple-light hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
            Explore
          </p>
          <ul className="mt-4 flex flex-col gap-2.5">
            <li>
              <Link
                href="/"
                className="text-sm text-white/65 transition-colors hover:text-white"
              >
                Home
              </Link>
            </li>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-sm text-white/65 transition-colors hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
            Contact
          </p>
          <ul className="mt-4 flex flex-col gap-3 text-sm text-white/65">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-purple-light" />
              305 Healey Rd, Bolton, ON L7E 5C1, Canada
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-purple-light" />
              5450 61 Ave SE, Calgary, AB T2C 5T1, Canada
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-purple-light" />
              +1 647-548-9784
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-purple-light" />
              info@harriertransport.ca
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-purple-light" />
              sales@harriertransport.ca
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-purple-light" />
              dispatch@harriertransport.ca
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">
            Hours
          </p>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm text-white/65">
            <li>Dispatch: 24 / 7 / 365</li>
            <li>Office: Mon to Fri, 8 to 6 ET</li>
          </ul>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-white/10 px-5 py-6 text-xs text-white/45 md:flex-row md:px-10">
        <p>
          © {new Date().getFullYear()} Harrier Transport Inc. All rights
          reserved.
        </p>
        <div className="flex gap-5">
          <a href="#" className="transition-colors hover:text-white/80">
            Privacy
          </a>
          <a href="#" className="transition-colors hover:text-white/80">
            Terms
          </a>
        </div>
      </div>

      {/* Ghost wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[-1.5vw] flex justify-center overflow-hidden"
      >
        <span className="select-none font-display text-[22vw] uppercase leading-none tracking-tight text-white/[0.04]">
          Harrier
        </span>
      </div>
    </footer>
  );
}

import Link from "next/link";
import type { ReactNode } from "react";
import Reveal from "./ui/Reveal";

export default function PageHeader({
  crumb,
  title,
  subtitle,
}: {
  crumb: string;
  title: ReactNode;
  subtitle?: ReactNode;
}) {
  return (
    <section className="bg-mesh-purple bg-dots relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-purple-light/20 blur-3xl"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-16 pt-32 md:px-10 md:pb-20 md:pt-40">
        <Reveal stagger={0.1} className="flex max-w-3xl flex-col gap-4">
          <nav className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-white/50">
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>
            <span className="text-orange">/</span>
            <span className="text-white/80">{crumb}</span>
          </nav>

          <h1 className="font-sans text-[clamp(2.25rem,5vw,4rem)] font-semibold leading-[1.05] tracking-tight text-white [overflow-wrap:break-word] [word-break:normal] hyphens-none">
            {title}
          </h1>

          {subtitle ? (
            <p className="max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">
              {subtitle}
            </p>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}

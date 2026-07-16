import type { ReactNode } from "react";
import Reveal from "./Reveal";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
};

/** Heading + optional description (and optional eyebrow), with a scroll reveal. */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  tone = "light",
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const isDark = tone === "dark";
  const isCenter = align === "center";

  return (
    <Reveal
      stagger={0.12}
      className={`flex max-w-2xl flex-col gap-4 ${
        isCenter ? "mx-auto items-center text-center" : "items-start text-left"
      } ${className}`}
    >
      {eyebrow ? (
        <span
          className={`inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.25em] ${
            isDark ? "text-purple-light" : "text-purple"
          }`}
        >
          <span
            className={`h-px w-8 ${
              isDark ? "bg-purple-light/70" : "bg-purple/60"
            }`}
          />
          {eyebrow}
        </span>
      ) : null}

      <h2
        className={`font-sans text-[clamp(1.9rem,4vw,3.25rem)] font-semibold leading-[1.1] tracking-tight [overflow-wrap:break-word] [word-break:normal] hyphens-none ${
          isDark ? "text-white" : "text-foreground"
        }`}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={`max-w-xl text-base leading-relaxed md:text-lg ${
            isDark ? "text-white/70" : "text-grey-dark"
          }`}
        >
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}

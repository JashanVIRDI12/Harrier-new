"use client";

import { useRef, type ReactNode } from "react";

type GlassCardProps = {
  children: ReactNode;
  className?: string;
  variant?: "light" | "dark" | "strong";
  /** Cursor-following purple spotlight on hover. */
  spotlight?: boolean;
};

const variantClass = {
  light: "glass",
  dark: "glass-dark",
  strong: "glass-strong",
} as const;

/** A frosted glass panel with an optional pointer-tracking spotlight. */
export default function GlassCard({
  children,
  className = "",
  variant = "light",
  spotlight = false,
}: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={ref}
      onPointerMove={spotlight ? handleMove : undefined}
      className={`group relative overflow-hidden rounded-3xl ${variantClass[variant]} ${className}`}
    >
      {spotlight ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(360px circle at var(--x, 50%) var(--y, 0%), color-mix(in srgb, var(--purple-light) 28%, transparent), transparent 70%)",
          }}
        />
      ) : null}
      <div className="relative h-full">{children}</div>
    </div>
  );
}

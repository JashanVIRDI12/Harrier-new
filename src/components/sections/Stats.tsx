import type { ReactNode } from "react";
import Image from "next/image";
import { Route, Clock, Truck, Map } from "lucide-react";
import AnimatedNumber from "@/components/ui/AnimatedNumber";
import MeterBar from "@/components/ui/MeterBar";
import Reveal from "@/components/ui/Reveal";
import { images } from "@/lib/images";

/** Realistic tinted glass tile: see-through frost + light edge + float shadow. */
function GlassTile({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`frost-noise group relative flex flex-col overflow-hidden rounded-3xl border border-white/15 bg-linear-to-br from-white/[0.12] via-white/[0.04] to-purple-dark/25 shadow-[0_28px_60px_-28px_rgba(6,0,18,0.8),inset_0_1px_0_rgba(255,255,255,0.4),inset_0_-1px_0_rgba(255,255,255,0.05)] backdrop-blur-[13px] backdrop-saturate-125 transition-transform duration-300 hover:-translate-y-1 ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-14 left-1/2 h-24 w-[70%] -translate-x-1/2 rounded-full bg-white/12 blur-2xl"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-linear-to-r from-transparent via-orange/80 to-transparent"
      />
      {children}
    </div>
  );
}

function MiniStat({
  icon: Icon,
  value,
  suffix,
  decimals,
  label,
  className,
}: {
  icon: typeof Route;
  value: number;
  suffix: string;
  decimals: number;
  label: string;
  className?: string;
}) {
  return (
    <GlassTile className={className}>
      <div className="relative flex h-full flex-col items-center justify-center px-5 py-8 text-center md:px-6">
        <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-orange/20 text-orange-light shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] ring-1 ring-inset ring-white/20">
          <Icon className="h-5 w-5" strokeWidth={1.75} />
        </span>
        <p className="font-sans text-4xl font-semibold leading-none tracking-tight text-white drop-shadow-[0_1px_10px_rgba(0,0,0,0.35)] md:text-5xl">
          <AnimatedNumber value={value} suffix={suffix} decimals={decimals} />
        </p>
        <p className="mt-3 text-sm text-white/70">{label}</p>
      </div>
    </GlassTile>
  );
}

export default function Stats() {
  return (
    <section id="stats" className="relative overflow-hidden py-16 md:py-24">
      {/* Image background + overlays */}
      <Image
        src={images.highwayMotion}
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-linear-to-b from-purple-dark/78 via-purple-dark/55 to-purple-dark/90"
      />
      <div aria-hidden="true" className="bg-dots absolute inset-0 opacity-40" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-orange/15 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 md:px-10">
        <Reveal stagger={0.1} className="mb-12 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-orange-light">
            By the numbers
          </p>
          <h2 className="mt-3 font-sans text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-tight tracking-tight text-white [overflow-wrap:break-word] [word-break:normal] hyphens-none">
            Proof, not promises
          </h2>
          <p className="mt-3 max-w-lg text-base leading-relaxed text-white/70">
            Over a decade of moving Canadian freight, measured and tracked on
            every load.
          </p>
        </Reveal>

        {/* Bento */}
        <Reveal
          stagger={0.09}
          y={30}
          className="grid grid-cols-2 gap-4 md:grid-cols-4 md:grid-rows-2 md:gap-5"
        >
          {/* Featured metric */}
          <GlassTile className="col-span-2 md:row-span-2">
            <div className="relative flex h-full flex-col justify-between p-7 md:p-9">
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange/20 text-orange-light shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] ring-1 ring-inset ring-white/20">
                  <Clock className="h-6 w-6" strokeWidth={1.75} />
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-white/50">
                  On-time
                </span>
              </div>

              <div className="mt-10">
                <p className="font-sans text-[clamp(3.25rem,9vw,6.5rem)] font-semibold leading-[0.95] tracking-tight text-white drop-shadow-[0_2px_16px_rgba(0,0,0,0.4)]">
                  <AnimatedNumber value={99.3} suffix="%" decimals={1} />
                </p>
                <p className="mt-3 max-w-xs text-base text-white/70">
                  on-time delivery rate, held across every load and every lane
                </p>
                <div className="mt-6 h-1.5 w-full">
                  <MeterBar value={0.993} />
                </div>
              </div>
            </div>
          </GlassTile>

          <MiniStat
            icon={Route}
            value={12}
            suffix="M+"
            decimals={0}
            label="kilometres driven yearly"
            className="col-span-2"
          />
          <MiniStat
            icon={Truck}
            value={100}
            suffix="+"
            decimals={0}
            label="power units in service"
          />
          <MiniStat
            icon={Map}
            value={13}
            suffix=""
            decimals={0}
            label="provinces & territories"
          />
        </Reveal>
      </div>
    </section>
  );
}

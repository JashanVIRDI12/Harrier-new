import Reveal from "@/components/ui/Reveal";
import AnimatedNumber from "@/components/ui/AnimatedNumber";

const stats = [
  { value: 0.8, decimals: 1, suffix: "", label: "CSA score, well under threshold" },
  { value: 100, decimals: 0, suffix: "%", label: "ELD-equipped fleet" },
  { value: 3.9, decimals: 1, suffix: " yr", label: "average fleet age" },
  { value: 24, decimals: 0, suffix: "/7", label: "live safety desk" },
];

export default function SafetyStats() {
  return (
    <section className="bg-mesh-purple bg-dots relative overflow-hidden py-16 md:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-orange/15 blur-3xl"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-5 md:px-10">
        <Reveal className="mb-10 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-orange-light">
            The record
          </p>
          <h2 className="mt-3 font-sans text-[clamp(1.8rem,3.6vw,2.6rem)] font-semibold leading-tight tracking-tight text-white [overflow-wrap:break-word] [word-break:normal] hyphens-none">
            Numbers a regulator would like
          </h2>
        </Reveal>

        <Reveal
          stagger={0.1}
          y={30}
          className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5"
        >
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="frost-noise relative overflow-hidden rounded-3xl border border-white/15 bg-linear-to-br from-white/[0.12] via-white/[0.04] to-purple-dark/25 p-6 shadow-[0_28px_60px_-28px_rgba(6,0,18,0.8),inset_0_1px_0_rgba(255,255,255,0.4)] backdrop-blur-[13px] backdrop-saturate-125 md:p-7"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-0 h-px bg-linear-to-r from-transparent via-orange/80 to-transparent"
              />
              <p className="font-sans text-4xl font-semibold leading-none tracking-tight text-white drop-shadow-[0_1px_10px_rgba(0,0,0,0.35)] md:text-5xl">
                <AnimatedNumber
                  value={stat.value}
                  suffix={stat.suffix}
                  decimals={stat.decimals}
                />
              </p>
              <p className="mt-3 text-sm text-white/70">{stat.label}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

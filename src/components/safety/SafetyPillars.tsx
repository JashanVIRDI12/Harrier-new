import {
  ShieldCheck,
  GraduationCap,
  Wrench,
  ClipboardCheck,
  Lock,
  Radar,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";

type Pillar = { icon: LucideIcon; title: string; body: string };

const pillars: Pillar[] = [
  {
    icon: ShieldCheck,
    title: "Safety-first culture",
    body: "From hiring to routing, the safe option is the default one, never an afterthought bolted on at the end.",
  },
  {
    icon: GraduationCap,
    title: "Continuous training",
    body: "Defensive-driving programs, ongoing coaching and in-cab feedback keep every driver sharp on the road.",
  },
  {
    icon: Wrench,
    title: "Proactive maintenance",
    body: "Scheduled preventive maintenance and daily inspections on a fleet averaging under four years old.",
  },
  {
    icon: ClipboardCheck,
    title: "Compliance & hours",
    body: "A fully ELD-equipped fleet with automated hours-of-service and continuous CSA score monitoring.",
  },
  {
    icon: Lock,
    title: "Cargo security",
    body: "Sealed, tracked trailers with tamper checks and secured yards at every regional hub.",
  },
  {
    icon: Radar,
    title: "Round-the-clock watch",
    body: "A live safety desk monitors every truck, every kilometre, all day and all night.",
  },
];

export default function SafetyPillars() {
  return (
    <section className="bg-grid relative overflow-hidden bg-grey-light/25 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple">
            The pillars
          </p>
          <h2 className="mt-4 font-sans text-[clamp(1.8rem,3.6vw,2.75rem)] font-semibold leading-tight tracking-tight text-foreground [overflow-wrap:break-word] [word-break:normal] hyphens-none">
            Six things we never leave to chance
          </h2>
        </Reveal>

        {/* Editorial index list — no boxes, just hairlines + hover craft */}
        <Reveal
          stagger={0.07}
          className="mt-12 flex flex-col border-t border-purple/15 md:mt-16"
        >
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="group relative border-b border-purple/15 py-7 transition-colors duration-300 hover:bg-purple/[0.03] md:grid md:grid-cols-[1fr_1.15fr] md:items-center md:gap-10 md:py-9"
              >
                {/* left marker that grows on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-1/2 h-0 w-1 -translate-y-1/2 rounded-full bg-orange transition-all duration-300 group-hover:h-[62%]"
                />

                <div className="flex items-center gap-4 md:pl-5">
                  <span className="font-display text-2xl leading-none text-purple/25 transition-colors duration-300 group-hover:text-orange md:text-3xl">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-purple transition-colors duration-300 group-hover:text-orange">
                    <Icon className="h-6 w-6" strokeWidth={1.75} />
                  </span>
                  <h3 className="font-sans text-xl font-semibold tracking-tight text-foreground transition-all duration-300 group-hover:translate-x-1 group-hover:text-purple md:text-2xl">
                    {pillar.title}
                  </h3>
                </div>

                <p className="mt-3 max-w-xl text-sm leading-relaxed text-grey-dark md:mt-0 md:text-base">
                  {pillar.body}
                </p>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}

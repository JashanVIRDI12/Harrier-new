import {
  Radar,
  Headset,
  ShieldCheck,
  BadgeCheck,
  PackageCheck,
  Network,
  type LucideIcon,
} from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import Reveal from "@/components/ui/Reveal";

type Feature = { icon: LucideIcon; title: string; body: string };

const features: Feature[] = [
  {
    icon: Radar,
    title: "Real-time visibility",
    body: "GPS and ELD tracking on every load, with proactive updates so you never have to chase an ETA.",
  },
  {
    icon: Headset,
    title: "24/7 dispatch",
    body: "Real people on the radio at every hour. When a plan changes at 3am, someone is already on it.",
  },
  {
    icon: ShieldCheck,
    title: "Bonded & compliant",
    body: "Customs-ready cross-border lanes and comprehensive cargo and liability coverage as standard.",
  },
  {
    icon: BadgeCheck,
    title: "Claims-free record",
    body: "A 99.3% on-time rate and near-zero claims, because the details are handled before they become problems.",
  },
  {
    icon: PackageCheck,
    title: "Dedicated capacity",
    body: "Reserve trucks and trailers for your freight, so peak season never leaves you scrambling.",
  },
  {
    icon: Network,
    title: "EDI / API integration",
    body: "Plug Harrier straight into your TMS for automated tenders, status and invoicing.",
  },
];

export default function ServicesDifferentiators() {
  return (
    <section className="bg-mesh-purple bg-dots relative overflow-hidden py-16 md:py-24">
      <div className="relative z-10 mx-auto max-w-6xl px-5 md:px-10">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-orange-light">
            Why shippers pick Harrier
          </p>
          <h2 className="mt-4 font-sans text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-tight tracking-tight text-white [overflow-wrap:break-word] [word-break:normal] hyphens-none">
            The difference is in the details
          </h2>
        </Reveal>

        <Reveal
          stagger={0.08}
          y={32}
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature) => (
            <GlassCard
              key={feature.title}
              variant="dark"
              spotlight
              className="flex flex-col p-6 transition-transform duration-300 hover:-translate-y-1 md:p-7"
            >
              <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-orange/15 text-orange-light ring-1 ring-inset ring-orange/25">
                <feature.icon className="h-6 w-6" strokeWidth={1.75} />
              </span>
              <h3 className="font-sans text-lg font-semibold tracking-tight text-white">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                {feature.body}
              </p>
            </GlassCard>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

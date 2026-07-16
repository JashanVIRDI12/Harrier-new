import Reveal from "@/components/ui/Reveal";
import Marquee from "@/components/ui/Marquee";
import AnimatedNumber from "@/components/ui/AnimatedNumber";

const tags = [
  "Dedicated capacity",
  "Drop trailer",
  "Reefer",
  "Flatbed & step",
  "Bonded lanes",
  "Cross-dock",
  "Pick & pack",
  "White-glove",
  "Expedited team",
  "EDI / API",
  "Live tracking",
  "24/7 dispatch",
];

const stats = [
  { value: 6, suffix: "", label: "core services" },
  { value: 40, suffix: "+", label: "recurring lanes" },
  { value: 13, suffix: "", label: "provinces & territories" },
  { value: 60, suffix: "min", label: "quote turnaround" },
];

export default function ServicesCapabilities() {
  return (
    <section className="bg-bloom-light relative overflow-hidden py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <div className="grid gap-10 md:grid-cols-2 md:items-end md:gap-16">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple">
              Everything under one bill of lading
            </p>
            <h2 className="mt-4 font-sans text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-tight tracking-tight text-foreground [overflow-wrap:break-word] [word-break:normal] hyphens-none">
              Mix and match, or hand us the whole chain
            </h2>
          </Reveal>
          <Reveal
            as="p"
            delay={0.1}
            className="text-base leading-relaxed text-grey-dark md:text-lg"
          >
            Most shippers start with one lane and end up moving everything with
            us. Because it is one team, one system and one number to call, the
            more you consolidate the smoother it runs.
          </Reveal>
        </div>

        {/* Stat strip */}
        <Reveal
          stagger={0.1}
          className="mt-14 grid grid-cols-2 gap-6 border-y border-purple/10 py-8 md:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-sans text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
                <AnimatedNumber value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-1 text-sm text-grey-dark">{stat.label}</p>
            </div>
          ))}
        </Reveal>
      </div>

      {/* Capability marquee */}
      <div className="mt-14">
        <Marquee speed={40} gap={16}>
          {tags.map((tag) => (
            <span
              key={tag}
              className="shrink-0 whitespace-nowrap rounded-full border border-purple/15 bg-white/60 px-5 py-2.5 text-sm font-medium text-purple-dark"
            >
              {tag}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

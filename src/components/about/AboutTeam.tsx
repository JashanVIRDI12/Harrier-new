import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { images } from "@/lib/images";

type Member = {
  name: string;
  role: string;
  photo: string;
  blurb: string;
  since: string;
};

const team: Member[] = [
  {
    name: "Ravi Sandhu",
    role: "Founder & CEO",
    photo: images.heroFleet,
    since: "Since 2009",
    blurb: "Drove the first truck. Still reads the on-time report every morning.",
  },
  {
    name: "Marie Tremblay",
    role: "Chief Operating Officer",
    photo: images.dockNight,
    since: "Since 2012",
    blurb: "Turns six hubs and 100+ trucks into one smooth machine.",
  },
  {
    name: "Dave Okonkwo",
    role: "VP, Safety & Compliance",
    photo: images.safetyInspection,
    since: "Since 2014",
    blurb: "Keeps our CSA scores low and everyone home safe at night.",
  },
  {
    name: "Lena Fischer",
    role: "Head of Dispatch",
    photo: images.handshake,
    since: "Since 2016",
    blurb: "The calm voice on the radio when a lane gets complicated.",
  },
];

export default function AboutTeam() {
  return (
    <section className="bg-bloom-light relative overflow-hidden py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple">
              The people
            </p>
            <h2 className="mt-4 font-sans text-[clamp(1.9rem,4.4vw,3.25rem)] font-semibold leading-tight tracking-tight text-foreground [overflow-wrap:break-word] [word-break:normal] hyphens-none">
              Behind every mile
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-grey-dark">
            A carrier is only as good as the people running it. Ours have spent
            careers earning the trust our customers place in us.
          </p>
        </Reveal>

        <Reveal className="relative mt-12 h-56 overflow-hidden rounded-3xl md:h-72">
          <Image
            src={images.team}
            alt="The Harrier Transport team standing in front of the fleet"
            fill
            sizes="(max-width: 768px) 92vw, 72rem"
            className="object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-purple-dark/50 via-transparent to-transparent"
          />
        </Reveal>

        <Reveal
          stagger={0.09}
          y={36}
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {team.map((member, i) => (
            <div
              key={member.name}
              className="glass group relative flex flex-col overflow-hidden rounded-3xl ring-1 ring-purple/5 transition-transform duration-300 hover:-translate-y-1.5"
            >
              {/* Portrait */}
              <div className="relative h-56 overflow-hidden bg-purple-dark md:h-60">
                <Image
                  src={member.photo}
                  alt={member.name}
                  fill
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 23vw"
                  className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-t from-purple-dark/80 via-transparent to-transparent"
                />
                <span className="absolute left-5 top-4 font-display text-sm text-white/70">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-orange/25 opacity-0 mix-blend-overlay transition-opacity duration-500 group-hover:opacity-100"
                />
                <span className="absolute bottom-4 right-5 text-xs font-medium text-white/70">
                  {member.since}
                </span>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-6">
                <p className="font-sans text-lg font-semibold tracking-tight text-foreground">
                  {member.name}
                </p>
                <span className="mt-1 h-px w-8 origin-left bg-orange transition-transform duration-300 group-hover:scale-x-[2.5]" />
                <span className="mt-2 text-sm font-medium text-orange">
                  {member.role}
                </span>
                <p className="mt-3 text-sm leading-relaxed text-grey-dark">
                  {member.blurb}
                </p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

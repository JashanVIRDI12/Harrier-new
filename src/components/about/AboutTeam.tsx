import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { founders } from "@/lib/founders";
import { images } from "@/lib/images";

export default function AboutTeam() {
  return (
    <section className="bg-bloom-light relative overflow-hidden py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <Reveal
          as="h2"
          className="font-sans text-[clamp(1.9rem,4.4vw,3.25rem)] font-semibold leading-tight tracking-tight text-foreground"
        >
          Our co-founders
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
          className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2"
        >
          {Object.values(founders).map(({ name, role }) => (
            <div
              key={name}
              className="glass rounded-3xl p-6 ring-1 ring-purple/5"
            >
              <h3 className="font-sans text-xl font-semibold tracking-tight text-foreground">
                {name}
              </h3>
              <p className="mt-1 text-sm font-medium text-grey-dark">{role}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

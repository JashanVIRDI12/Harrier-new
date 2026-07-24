import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { images } from "@/lib/images";

const steps = [
  {
    title: "Rigorous hiring screen",
    body: "Clean abstracts, road tests and reference checks. We turn away far more drivers than we hire.",
  },
  {
    title: "Structured onboarding",
    body: "Every new driver is paired with a mentor and signed off on their equipment before running solo.",
  },
  {
    title: "In-cab coaching",
    body: "Telematics flag hard braking and speed events, and coaches review them as teaching moments, not gotchas.",
  },
  {
    title: "Scorecards & rewards",
    body: "Quarterly safety scorecards recognise and reward the drivers who set the standard for the rest.",
  },
];

export default function SafetyProgram() {
  return (
    <section className="bg-bloom-light relative overflow-hidden py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 md:grid-cols-2 md:gap-16 md:px-10">
        {/* Image */}
        <div className="relative h-[320px] overflow-hidden rounded-[2rem] shadow-2xl shadow-purple-dark/20 md:h-[520px]">
          <Image
            src={images.borderFlags}
            alt="A Harrier Transport truck at a cross-border checkpoint"
            fill
            sizes="(max-width: 768px) 92vw, 46vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-purple-dark/45 to-transparent"
          />
        </div>

        {/* Steps */}
        <div>
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple">
              The drivers
            </p>
            <h2 className="mt-4 font-sans text-[clamp(1.8rem,3.6vw,2.75rem)] font-semibold leading-tight tracking-tight text-foreground [overflow-wrap:break-word] [word-break:normal] hyphens-none">
              Safe roads start with the right people
            </h2>
          </Reveal>

          <Reveal stagger={0.1} className="mt-8 flex flex-col gap-6">
            {steps.map((step, i) => (
              <div key={step.title} className="flex gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange/15 font-sans text-sm font-semibold text-orange ring-1 ring-inset ring-orange/25">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-sans text-lg font-semibold tracking-tight text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-grey-dark md:text-base">
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

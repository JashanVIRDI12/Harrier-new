import { ShieldCheck } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const certifications = [
  "CVOR Excellent",
  "SmartWay Partner",
  "TCA Member",
  "WSIB Covered",
  "C-TPAT / PIP",
];

export default function SafetyCertifications() {
  return (
    <section className="bg-bloom-light relative overflow-hidden py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 text-center md:px-10">
        <Reveal className="mx-auto max-w-2xl">
          <h2 className="font-sans text-[clamp(1.6rem,3.2vw,2.4rem)] font-semibold tracking-tight text-foreground [overflow-wrap:break-word] [word-break:normal] hyphens-none">
            Certified, audited, accountable
          </h2>
          <p className="mt-4 text-base leading-relaxed text-grey-dark">
            We hold ourselves to the standards our customers and regulators
            expect, and we can prove it on paper.
          </p>
        </Reveal>

        <Reveal
          stagger={0.06}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          {certifications.map((cert) => (
            <span
              key={cert}
              className="inline-flex items-center gap-2 rounded-full border border-purple/15 bg-white/60 px-5 py-2.5 text-sm font-medium text-purple-dark"
            >
              <ShieldCheck className="h-4 w-4 text-orange" />
              {cert}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

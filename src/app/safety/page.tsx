import type { Metadata } from "next";
import Link from "next/link";
import SafetyHero from "@/components/safety/SafetyHero";
import SafetyCommitment from "@/components/safety/SafetyCommitment";
import SafetyPillars from "@/components/safety/SafetyPillars";
import SafetyStats from "@/components/safety/SafetyStats";
import SafetyProgram from "@/components/safety/SafetyProgram";
import SafetyProcess from "@/components/safety/SafetyProcess";
import SafetyCertifications from "@/components/safety/SafetyCertifications";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Safety | Harrier Transport",
  description:
    "How Harrier Transport keeps freight and drivers safe: a safety-first culture, proactive maintenance, full ELD compliance, driver training and round-the-clock monitoring.",
};

export default function SafetyPage() {
  return (
    <main>
      <SafetyHero />
      <SafetyCommitment />
      <SafetyPillars />
      <SafetyStats />
      <SafetyProgram />
      <SafetyProcess />
      <SafetyCertifications />

      {/* CTA band */}
      <section className="bg-mesh-purple relative overflow-hidden py-20 md:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-orange/15 blur-3xl"
        />
        <div className="relative z-10 mx-auto max-w-3xl px-5 text-center md:px-10">
          <h2 className="font-sans text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-tight tracking-tight text-white [overflow-wrap:break-word] [word-break:normal] hyphens-none">
            Move with a carrier that sweats the details
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-white/70">
            Ask us for our safety record, insurance certificates or CVOR
            abstract. We are happy to show our work.
          </p>
          <Link
            href="/contact"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-purple-dark transition-colors hover:bg-orange hover:text-white"
          >
            Talk to our team
            <span
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}

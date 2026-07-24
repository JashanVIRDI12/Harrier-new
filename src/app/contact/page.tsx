import type { Metadata } from "next";
import ContactHero from "@/components/contact/ContactHero";
import DispatchClock from "@/components/contact/DispatchClock";
import ContactForm from "@/components/ui/ContactForm";
import Reveal from "@/components/ui/Reveal";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact | Harrier Transport",
  description:
    "Get a freight quote or reach the Harrier Transport dispatch team, available 24/7/365 across Canada and the US border.",
};

const manifest = [
  {
    label: "Head office",
    value: "305 Healey Rd",
    detail: "Bolton, ON L7E 5C1",
  },
  {
    label: "Calgary yard",
    value: "5450 61 Ave SE",
    detail: "Calgary, AB T2C 5T1",
  },
  {
    label: "Office hours",
    value: "Mon to Fri, 8 to 6 ET",
    detail: "Dispatch never sleeps",
  },
  {
    label: "Coverage",
    value: "13 provinces & territories",
    detail: "Bonded US cross-border",
  },
];

export default function ContactPage() {
  return (
    <main>
      <ContactHero />

      <section className="bg-mesh-purple bg-dots relative overflow-hidden py-16 md:py-24">
        {/* Ghost numeral, echoing the site's watermark motif */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-8 right-0 select-none font-display text-[34vw] leading-none text-white/[0.04] md:-top-14 md:text-[17vw]"
        >
          24/7
        </span>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-24 h-80 w-80 rounded-full bg-orange/15 blur-3xl"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-5 md:px-10">
          {/* Editorial header: heading left, supporting copy right */}
          <Reveal className="grid grid-cols-1 items-end gap-5 md:grid-cols-[1.2fr_1fr] md:gap-16">
            <div>
              <span className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.25em] text-orange-light">
                <span className="h-px w-8 bg-orange-light/70" />
                Reach us
              </span>
              <h2 className="mt-4 font-sans text-[clamp(1.8rem,3.6vw,2.75rem)] font-semibold leading-tight tracking-tight text-white [overflow-wrap:break-word] [word-break:normal] hyphens-none">
                Real people, any hour
              </h2>
            </div>
            <p className="max-w-md text-base leading-relaxed text-white/70 md:pb-1.5 md:text-lg">
              Fill in the form for a quote, or call the desk directly.
              Whichever you pick, a person answers — never a phone tree.
            </p>
          </Reveal>

          {/* Dispatch board: one continuous panel */}
          <Reveal delay={0.1} y={36} className="mt-10 md:mt-14">
            <div
              id="quote"
              className="glass-dark frost-noise relative overflow-hidden rounded-[1.75rem] md:rounded-[2rem]"
            >
              {/* Status bar */}
              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5 border-b border-white/10 px-6 py-4 md:px-10">
                <p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/75">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                    <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
                  </span>
                  Dispatch desk · Open now
                </p>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/45">
                  Mississauga, ON · <DispatchClock /> ET
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-[1.05fr_1fr]">
                {/* Direct lines + manifest */}
                <div className="flex flex-col p-6 py-8 md:p-10">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
                    Call dispatch · 24/7/365
                  </p>
                  <a
                    href="tel:18005550147"
                    className="mt-3 self-start font-display text-[clamp(1.4rem,3vw,2.4rem)] leading-[1.15] text-white transition-colors duration-300 hover:text-orange-light"
                  >
                    1-800-555-0147
                  </a>

                  <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
                    Email · Replies within the hour
                  </p>
                  <a
                    href="mailto:dispatch@harriertransport.ca"
                    className="mt-2.5 self-start break-all text-lg font-medium text-white underline decoration-white/25 underline-offset-8 transition-colors duration-300 hover:text-orange-light hover:decoration-orange-light/60 md:text-xl"
                  >
                    dispatch@harriertransport.ca
                  </a>

                  {/* Manifest: ruled rows, like a bill of lading */}
                  <dl className="mt-10">
                    {manifest.map((row) => (
                      <div
                        key={row.label}
                        className="grid grid-cols-[auto_1fr] items-baseline gap-6 border-t border-white/10 py-4"
                      >
                        <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
                          {row.label}
                        </dt>
                        <dd className="text-right text-sm leading-relaxed text-white/85">
                          {row.value}
                          <span className="block text-white/50">
                            {row.detail}
                          </span>
                        </dd>
                      </div>
                    ))}
                  </dl>

                  <p className="mt-auto border-t border-white/10 pt-5 text-sm leading-relaxed text-white/55">
                    Looking to drive with us instead? Mention it in your
                    message and our recruiting team will follow up.
                  </p>
                </div>

                {/* Form, behind a hairline on the same panel */}
                <div className="border-t border-white/10 bg-white/[0.03] p-6 py-8 md:border-l md:border-t-0 md:p-10">
                  <ContactForm bare />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </main>
  );
}

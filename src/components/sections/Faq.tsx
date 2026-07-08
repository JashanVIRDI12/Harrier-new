"use client";

import Link from "next/link";
import { useState } from "react";
import { Plus } from "lucide-react";
import Reveal from "@/components/ui/Reveal";

const faqs = [
  {
    q: "Where does Harrier deliver?",
    a: "All 13 Canadian provinces and territories, plus bonded cross-border lanes into and out of the United States. Seven regional hubs and 40+ recurring lanes keep transit times short and predictable.",
  },
  {
    q: "How quickly can I get a quote?",
    a: "Send us the lane, weight and timing and you'll have real pricing back within one business hour, not days. For recurring volume we'll build a dedicated rate schedule.",
  },
  {
    q: "Can you handle temperature-controlled freight?",
    a: "Yes. Our multi-temp reefers run anywhere from −25 °C to ambient, with two-zone capability and live temperature telematics on every trip.",
  },
  {
    q: "Can I track my shipment in real time?",
    a: "Every load is GPS and ELD tracked. You get proactive status updates and a live location on request, so there's no chasing dispatch for an ETA.",
  },
  {
    q: "Are you fully insured?",
    a: "Yes. We carry comprehensive cargo and commercial liability coverage, and we're happy to provide a certificate of insurance before your first load moves.",
  },
  {
    q: "Do you manage customs on cross-border loads?",
    a: "We run bonded, customs-ready lanes with PARS and PAPS support and same-day clearance assistance in both directions.",
  },
  {
    q: "How do I join the driving team?",
    a: "We're always hiring company drivers and owner-operators. Reach out through our contact page and our recruiting team will get right back to you.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl">
      <Reveal stagger={0.06} className="flex flex-col gap-3">
        {faqs.map((item, i) => {
          const isOpen = open === i;
          return (
            <div
              key={item.q}
              className="glass overflow-hidden rounded-2xl"
            >
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-sans text-base font-semibold text-foreground md:text-lg">
                  {item.q}
                </span>
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                    isOpen
                      ? "rotate-45 bg-orange text-white"
                      : "bg-purple/10 text-purple"
                  }`}
                >
                  <Plus className="h-4 w-4" strokeWidth={2.2} />
                </span>
              </button>
              <div
                className={`grid transition-all duration-300 ease-out ${
                  isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 text-sm leading-relaxed text-grey-dark md:text-base">
                    {item.a}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </Reveal>

      <div className="mt-10 flex flex-col items-center gap-4 rounded-3xl border border-purple/10 bg-white/50 px-6 py-10 text-center">
        <p className="text-lg font-semibold text-foreground">
          Still have a question?
        </p>
        <p className="max-w-md text-sm text-grey-dark">
          Our dispatch team answers the phone 24/7/365. Reach out and we&apos;ll
          sort it out fast.
        </p>
        <Link
          href="/contact"
          className="mt-2 inline-flex items-center gap-2 rounded-full bg-purple px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-purple-dark"
        >
          Talk to us
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}

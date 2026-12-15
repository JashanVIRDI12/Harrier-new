"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Plus } from "lucide-react";
import { founderNames } from "@/lib/founders";

type QA = { q: string; a: string };
type Category = { name: string; items: QA[] };

const categories: Category[] = [
  {
    name: "General",
    items: [
      {
        q: "Where does Harrier deliver?",
        a: "All 13 Canadian provinces and territories, plus bonded cross-border lanes into and out of the United States. Six regional hubs and 40+ recurring lanes keep transit times short and predictable.",
      },
      {
        q: "What types of freight do you handle?",
        a: "Full truckload, less-than-truckload, temperature-controlled, flatbed and open-deck, plus warehousing and final-mile. If it moves on a truck, there is a Harrier lane for it.",
      },
      {
        q: "How long have you been operating?",
        a: `Since 2009, when ${founderNames} started Harrier Transport with a single truck. We grew into a coast-to-coast carrier by keeping the same promise on every load.`,
      },
    ],
  },
  {
    name: "Quotes & pricing",
    items: [
      {
        q: "How quickly can I get a quote?",
        a: "Send us the lane, weight and timing and you'll have real pricing back within one business hour, not days.",
      },
      {
        q: "What do you need to quote a lane?",
        a: "Origin, destination, approximate weight and dimensions, and your timing. The more detail you share, the tighter the quote.",
      },
      {
        q: "Do you offer dedicated or contract pricing?",
        a: "Yes. For recurring volume we build a dedicated rate schedule and can reserve capacity so peak season never leaves you scrambling.",
      },
    ],
  },
  {
    name: "Tracking & updates",
    items: [
      {
        q: "Can I track my shipment in real time?",
        a: "Every load is GPS and ELD tracked. You get a live location on request and proactive status updates, so there's no chasing dispatch for an ETA.",
      },
      {
        q: "How will I get status updates?",
        a: "Proactive notifications at pickup, in transit and delivery, plus EDI/API feeds straight into your TMS if you'd like them automated.",
      },
    ],
  },
  {
    name: "Freight types",
    items: [
      {
        q: "Can you handle temperature-controlled freight?",
        a: "Yes. Our multi-temp reefers run anywhere from −25 °C to ambient, with two-zone capability and live temperature telematics on every trip.",
      },
      {
        q: "Do you move oversized or flatbed loads?",
        a: "We run flatbed and step-deck equipment with tarps and coil racks for open-deck freight up to 48,000 lb.",
      },
    ],
  },
  {
    name: "Cross-border",
    items: [
      {
        q: "Do you manage customs on cross-border loads?",
        a: "We run bonded, customs-ready lanes with PARS and PAPS support and same-day clearance assistance in both directions.",
      },
      {
        q: "Are you bonded and insured?",
        a: "Yes. We carry comprehensive cargo and commercial liability coverage and are happy to provide a certificate of insurance before your first load moves.",
      },
    ],
  },
  {
    name: "Getting started",
    items: [
      {
        q: "How do I start shipping with Harrier?",
        a: "Send us a quote request with your lane details. We'll price it fast and, once you're happy, book the first pickup right away.",
      },
      {
        q: "How do I join the driving team?",
        a: "We're always hiring company drivers and owner-operators. Reach out through our contact page and mention you're a driver.",
      },
    ],
  },
];

export default function FaqCategories() {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(0);
  const listRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".faq-cat-item", {
        y: 18,
        autoAlpha: 0,
        stagger: 0.06,
        duration: 0.45,
        ease: "power2.out",
        clearProps: "transform,opacity,visibility",
      });
    },
    { scope: listRef, dependencies: [active] },
  );

  const select = (i: number) => {
    setActive(i);
    setOpen(0);
  };
  const cat = categories[active];

  return (
    <section id="faqs" className="bg-bloom-light relative overflow-hidden py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <div className="md:grid md:grid-cols-[230px_1fr] md:gap-14">
          {/* Category nav */}
          <div className="md:sticky md:top-24 md:self-start">
            <p className="mb-4 hidden text-xs font-semibold uppercase tracking-[0.25em] text-grey md:block">
              Categories
            </p>
            <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-2 md:mx-0 md:flex-col md:gap-1 md:overflow-visible md:px-0 md:pb-0">
              {categories.map((c, i) => {
                const on = active === i;
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => select(i)}
                    className={`group flex shrink-0 items-center justify-between gap-3 rounded-full px-4 py-2.5 text-left text-sm font-medium transition-colors md:rounded-xl ${
                      on
                        ? "bg-purple text-white"
                        : "text-grey-dark hover:bg-purple/5 hover:text-purple"
                    }`}
                  >
                    <span>{c.name}</span>
                    <span
                      className={`text-xs ${on ? "text-white/60" : "text-grey"}`}
                    >
                      {c.items.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Accordion */}
          <div ref={listRef} className="mt-8 flex flex-col gap-3 md:mt-0">
            {cat.items.map((item, i) => {
              const isOpen = open === i;
              return (
                <div
                  key={item.q}
                  className="faq-cat-item glass overflow-hidden rounded-2xl"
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

            <div className="mt-6 flex flex-col items-center gap-3 rounded-3xl border border-purple/10 bg-white/50 px-6 py-8 text-center">
              <p className="text-base font-semibold text-foreground">
                Didn&apos;t find your answer?
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-purple px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-purple-dark"
              >
                Talk to dispatch
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

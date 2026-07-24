"use client";

import Image from "next/image";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Truck,
  Layers,
  Snowflake,
  Waypoints,
  Warehouse,
  MapPin,
  Check,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticLink from "@/components/ui/MagneticLink";
import { images } from "@/lib/images";

type Service = {
  icon: LucideIcon;
  title: string;
  body: string;
  image: string;
  bestFor: string[];
  specs: string[];
};

const services: Service[] = [
  {
    icon: Truck,
    title: "Full Truckload",
    body: "A dedicated trailer that leaves with your freight and doesn't stop until it arrives. No rehandling, no shared decks, no surprises.",
    image: images.highwayMotion,
    bestFor: ["Time-critical freight", "High-volume lanes", "No-touch shipments"],
    specs: ["Dedicated", "Team available", "Drop trailer"],
  },
  {
    icon: Layers,
    title: "Less-Than-Truckload",
    body: "Pay only for the space you use. We consolidate your pallets onto daily lanes across the country and keep the per-unit cost down.",
    image: images.cityNight,
    bestFor: ["Pallet-level shipments", "Cost-sensitive freight", "Regional top-ups"],
    specs: ["Consolidated", "Pallet-level", "Daily lanes"],
  },
  {
    icon: Snowflake,
    title: "Temperature-Controlled",
    body: "Multi-temp reefers running anywhere from −25 °C to ambient, with two-zone capability and a live temperature trace on every trip.",
    image: images.coldChain,
    bestFor: ["Food & beverage", "Pharma & healthcare", "Two-temp loads"],
    specs: ["−25 to +25 °C", "Multi-temp", "Live monitoring"],
  },
  {
    icon: Waypoints,
    title: "Cross-Border CA · US",
    body: "Bonded, customs-ready lanes in both directions with PARS and PAPS support and same-day clearance help, so freight never sits at the line.",
    image: images.borderCrossing,
    bestFor: ["US importers & exporters", "Just-in-time supply", "Bonded moves"],
    specs: ["Bonded", "PARS / PAPS", "Same-day clearance"],
  },
  {
    icon: Warehouse,
    title: "Warehousing & Distribution",
    body: "Flexible storage, cross-docking and pick-and-pack near every major hub, so your inventory sits close to the customers who need it.",
    image: images.warehouseInterior,
    bestFor: ["Overflow inventory", "Cross-dock programs", "Kitting & fulfilment"],
    specs: ["Cross-dock", "Pick & pack", "Near hubs"],
  },
  {
    icon: MapPin,
    title: "Final-Mile Delivery",
    body: "White-glove drop-offs that make the last stop the best impression, with appointment scheduling and proof of delivery on every door.",
    image: images.handshake,
    bestFor: ["Retail & residential", "Heavy or bulky goods", "Appointment deliveries"],
    specs: ["White-glove", "Appointment", "Proof of delivery"],
  },
];

export default function ServicesStack() {
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const cards = gsap.utils.toArray<HTMLElement>(".service-card");
          cards.forEach((card, i) => {
            if (i === cards.length - 1) return;
            const inner = card.querySelector(".card-inner");
            const dim = card.querySelector(".card-dim");
            gsap
              .timeline({
                scrollTrigger: {
                  trigger: cards[i + 1],
                  start: "top bottom",
                  end: "top top",
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              })
              .to(inner, { scale: 0.92, ease: "none" }, 0)
              .to(dim, { opacity: 0.55, ease: "none" }, 0);
          });
        },
      );
    },
    { scope: rootRef },
  );

  return (
    <section
      ref={rootRef}
      className="relative overflow-hidden py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <SectionHeading
          title="Six ways we move your freight"
          description="Scroll through the lineup. Each one is a full service on its own, and they stack into a single, seamless supply chain."
          className="mb-12"
        />

        <div className="flex flex-col gap-6 md:gap-0">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="service-card md:motion-safe:sticky md:h-[80vh]"
                style={{ top: `calc(5.5rem + ${i * 1.25}rem)` }}
              >
                <article className="card-inner relative grid h-full origin-center overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_40px_90px_-45px_rgba(0,0,0,0.7)] md:grid-cols-2">
                  {/* Image */}
                  <div className="relative h-56 md:order-2 md:h-auto">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="(max-width: 768px) 92vw, 50vw"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-linear-to-t from-purple-dark/70 to-transparent md:bg-linear-to-l"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-6 top-4 select-none font-display text-6xl leading-none text-transparent md:text-8xl"
                      style={{ WebkitTextStroke: "1.5px rgba(255,255,255,0.3)" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="bg-mesh-purple relative flex flex-col justify-center p-8 md:order-1 md:p-12">
                    <span className="glass-dark mb-6 flex h-14 w-14 items-center justify-center rounded-2xl text-orange-light">
                      <Icon className="h-7 w-7" strokeWidth={1.6} />
                    </span>
                    <h3 className="font-sans text-3xl font-semibold tracking-tight text-white md:text-4xl">
                      {service.title}
                    </h3>
                    <p className="mt-4 max-w-md text-base leading-relaxed text-white/70 md:text-lg">
                      {service.body}
                    </p>

                    <ul className="mt-6 flex flex-col gap-2.5">
                      {service.bestFor.map((point) => (
                        <li
                          key={point}
                          className="flex items-center gap-3 text-sm text-white/85"
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange/20 text-orange-light ring-1 ring-inset ring-orange/30">
                            <Check className="h-3 w-3" strokeWidth={3} />
                          </span>
                          {point}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap items-center gap-2.5">
                      {service.specs.map((chip) => (
                        <span
                          key={chip}
                          className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-medium text-white/80"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>

                    <MagneticLink
                      href="/contact"
                      className="group mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-purple-dark transition-colors hover:bg-orange hover:text-white"
                    >
                      Quote this service
                      <span
                        aria-hidden="true"
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </MagneticLink>
                  </div>

                  {/* Dim overlay as the next card covers this one */}
                  <div
                    aria-hidden="true"
                    className="card-dim pointer-events-none absolute inset-0 bg-purple-dark opacity-0"
                  />
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

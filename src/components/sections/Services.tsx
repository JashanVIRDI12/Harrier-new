"use client";

import Image from "next/image";
import { useRef, useState } from "react";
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
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { images } from "@/lib/images";

type Service = {
  icon: LucideIcon;
  title: string;
  body: string;
  image: string;
  specs: string[];
};

const services: Service[] = [
  {
    icon: Truck,
    title: "Full Truckload",
    body: "Dedicated trailers moving your freight direct, coast to coast, with zero rehandling.",
    image: images.highwayMotion,
    specs: ["Dedicated", "Team available", "Drop trailer"],
  },
  {
    icon: Layers,
    title: "Less-Than-Truckload",
    body: "Pay only for the space you use, with consolidated lanes across Canada.",
    image: images.cityNight,
    specs: ["Consolidated", "Pallet-level", "Daily lanes"],
  },
  {
    icon: Snowflake,
    title: "Temperature-Controlled",
    body: "Reefer capacity from −25 °C to ambient, monitored every kilometre of the trip.",
    image: images.coldChain,
    specs: ["−25 to +25 °C", "Multi-temp", "Live monitoring"],
  },
  {
    icon: Waypoints,
    title: "Cross-Border CA · US",
    body: "Bonded, customs-ready lanes with same-day clearance support both directions.",
    image: images.borderCrossing,
    specs: ["Bonded", "PARS / PAPS", "Same-day clearance"],
  },
  {
    icon: Warehouse,
    title: "Warehousing & Distribution",
    body: "Flexible storage, cross-docking and pick-and-pack near every major hub.",
    image: images.warehouseInterior,
    specs: ["Cross-dock", "Pick & pack", "Near hubs"],
  },
  {
    icon: MapPin,
    title: "Final-Mile Delivery",
    body: "White-glove drop-offs that make the last stop the best impression.",
    image: images.handshake,
    specs: ["White-glove", "Appointment", "Proof of delivery"],
  },
];

export default function Services() {
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const items = gsap.utils.toArray<HTMLElement>(".service-item");

      // Track which service is centred in the viewport → drives the sticky image.
      items.forEach((item, i) => {
        ScrollTrigger.create({
          trigger: item,
          start: "top 60%",
          end: "bottom 60%",
          onToggle: (self) => self.isActive && setActive(i),
        });
      });

      // Staggered entrance for the list (skipped under reduced motion).
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.from(items, {
          autoAlpha: 0,
          y: 32,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.08,
          clearProps: "transform,opacity,visibility",
          scrollTrigger: { trigger: rootRef.current, start: "top 72%", once: true },
        });
      }
    },
    { scope: rootRef },
  );

  const activeService = services[active];

  return (
    <section
      id="services"
      className="bg-grid relative bg-grey-light/25 py-14 md:py-20"
    >
      <div ref={rootRef} className="mx-auto max-w-6xl px-5 md:px-10">
        <SectionHeading
          title="Every load, handled like it's our own"
          description="One carrier for the whole map. From a single pallet to a dedicated fleet, across the border and down the last mile."
          className="mb-10"
        />

        <div className="grid gap-8 md:grid-cols-2 md:gap-14">
          {/* Sticky image panel that crossfades to the active service (desktop) */}
          <div className="hidden md:sticky md:top-24 md:block md:self-start">
            <div className="relative h-[46vh] overflow-hidden rounded-[2rem] shadow-2xl shadow-purple-dark/25 md:aspect-[4/5] md:h-auto">
              {services.map((service, i) => (
                <div
                  key={service.title}
                  className={`absolute inset-0 transition-all duration-700 ease-out ${
                    active === i
                      ? "scale-100 opacity-100"
                      : "scale-105 opacity-0"
                  }`}
                >
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 90vw, 45vw"
                    className="object-cover"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-linear-to-t from-purple-dark/90 via-purple-dark/25 to-transparent"
                  />
                </div>
              ))}

              {/* progress rail */}
              <div className="absolute right-6 top-6 z-10 flex flex-col gap-1.5 md:right-8 md:top-8">
                {services.map((service, i) => (
                  <span
                    key={service.title}
                    className={`w-1 rounded-full transition-all duration-300 ${
                      active === i ? "h-6 bg-orange" : "h-3 bg-white/30"
                    }`}
                  />
                ))}
              </div>

              {/* active label */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-6 md:p-8">
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.25em] text-orange-light">
                  {String(active + 1).padStart(2, "0")} /{" "}
                  {String(services.length).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-sans text-2xl font-semibold tracking-tight text-white md:text-3xl">
                  {activeService.title}
                </h3>
              </div>
            </div>
          </div>

          {/* Scrollable service list */}
          <div className="flex flex-col">
            {services.map((service, i) => {
              const Icon = service.icon;
              const isActive = active === i;
              return (
                <div
                  key={service.title}
                  className="service-item border-b border-purple/10 py-7 first:pt-0 md:py-8"
                >
                  {/* Inline photo — mobile only (desktop uses the sticky panel) */}
                  <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-2xl md:hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="92vw"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-linear-to-t from-purple-dark/80 via-purple-dark/10 to-transparent"
                    />
                    <span className="absolute bottom-3 left-3 rounded-full bg-orange px-3 py-1 text-xs font-semibold text-white">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="flex items-start gap-4">
                    <span
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-colors duration-300 ${
                        isActive
                          ? "bg-orange text-white"
                          : "glass text-purple"
                      }`}
                    >
                      <Icon className="h-6 w-6" strokeWidth={1.75} />
                    </span>

                    <div className="flex-1">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3
                          className={`font-sans text-xl font-semibold tracking-tight transition-colors duration-300 md:text-2xl ${
                            isActive ? "text-purple" : "text-foreground"
                          }`}
                        >
                          {service.title}
                        </h3>
                        <span className="font-sans text-sm font-semibold text-grey">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <p className="mt-2 max-w-md text-sm leading-relaxed text-grey-dark md:text-base">
                        {service.body}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {service.specs.map((chip) => (
                          <span
                            key={chip}
                            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors duration-300 ${
                              isActive
                                ? "border-orange/30 bg-orange/10 text-orange"
                                : "border-purple/15 bg-white/60 text-purple-dark"
                            }`}
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

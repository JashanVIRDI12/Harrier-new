"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Truck,
  Container,
  ThermometerSnowflake,
  Forklift,
  Users,
  ChevronDown,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { scrollToY } from "@/lib/smooth-scroll";

type FleetItem = {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  specs: string[];
  image: string;
};

const fleet: FleetItem[] = [
  {
    icon: Truck,
    title: "Tractor Units",
    subtitle: "Freightliner & Volvo sleepers",
    specs: ["450 hp", "ELD-equipped", "APU idle-reduction"],
    image: "/truck-forest.png",
  },
  {
    icon: Container,
    title: "Dry Vans",
    subtitle: "53′ air-ride trailers",
    specs: ["53 ft", "45,000 lb", "Roll & swing doors"],
    image: "/truck-city.png",
  },
  {
    icon: ThermometerSnowflake,
    title: "Refrigerated",
    subtitle: "Multi-temp reefers",
    specs: ["−25 to +25 °C", "2-zone", "Live temp telematics"],
    image: "/truck-snow.png",
  },
  {
    icon: Forklift,
    title: "Flatbed & Step",
    subtitle: "Open-deck specialists",
    specs: ["48–53 ft", "Tarps & coil racks", "48,000 lb"],
    image: "/truck-desert.png",
  },
  {
    icon: Users,
    title: "Team Drivers",
    subtitle: "Coast-to-coast expedited",
    specs: ["2 drivers", "1,100 km / day", "Sealed & tracked"],
    image: "/truck-bridge.jpeg",
  },
];

// Slanted leading edge: hidden = parked off-screen right, shown = full frame.
const CLIP_HIDDEN = "polygon(115% 0%, 100% 0%, 100% 100%, 130% 100%)";
const CLIP_SHOWN = "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)";
// Scroll distance (in vh) the user travels per unit transition.
const PER_UNIT_VH = 150;

export default function Fleet() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const stRef = useRef<ScrollTrigger | null>(null);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const stage = stageRef.current;
          if (!stage) return;

          const slides = gsap.utils.toArray<HTMLElement>(".fleet-slide", stage);
          const segments = slides.length - 1;

          // --- Explicit initial states (reliable in a scrubbed timeline) ---
          slides.forEach((slide, i) => {
            const num = slide.querySelector(".fleet-num");
            const parts = slide.querySelectorAll(".fleet-reveal");
            if (i === 0) {
              gsap.set(slide, { clipPath: CLIP_SHOWN });
            } else {
              gsap.set(slide, { clipPath: CLIP_HIDDEN });
              gsap.set(num, { autoAlpha: 0, xPercent: 35 });
              gsap.set(parts, { autoAlpha: 0, y: 48 });
            }
          });

          // First unit's content eases in on approach (once).
          gsap.from(slides[0].querySelectorAll(".fleet-reveal"), {
            y: 48,
            autoAlpha: 0,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.07,
            scrollTrigger: { trigger: stage, start: "top 70%", once: true },
          });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: stage,
              start: "top top",
              end: () => `+=${segments * PER_UNIT_VH}vh`,
              pin: true,
              scrub: 0.7,
              invalidateOnRefresh: true,
              snap: {
                snapTo: 1 / segments,
                duration: { min: 0.15, max: 0.4 },
                ease: "power1.inOut",
                delay: 0.05,
              },
              onUpdate: (self) => {
                if (progressRef.current) {
                  gsap.set(progressRef.current, { scaleX: self.progress });
                }
                setActive(Math.round(self.progress * segments));
              },
            },
          });
          stRef.current = tl.scrollTrigger ?? null;

          slides.forEach((slide, i) => {
            if (i === 0) return;
            const base = i - 1;
            const img = slide.querySelector(".fleet-slide-img");
            const num = slide.querySelector(".fleet-num");
            const parts = slide.querySelectorAll(".fleet-reveal");
            const prevParts =
              slides[i - 1].querySelectorAll(".fleet-reveal");

            tl
              // outgoing unit's content drifts up & fades (exit effect)
              .to(
                prevParts,
                { y: -40, autoAlpha: 0, duration: 0.35, ease: "power2.in" },
                base + 0.05,
              )
              // incoming unit wipes across on the slanted edge
              .to(
                slide,
                { clipPath: CLIP_SHOWN, duration: 0.55, ease: "power2.inOut" },
                base + 0.15,
              )
              // Ken Burns settle on the new photo
              .fromTo(
                img,
                { scale: 1.2 },
                { scale: 1, duration: 0.7, ease: "power2.out" },
                base + 0.15,
              )
              // giant numeral slides in
              .to(
                num,
                { autoAlpha: 1, xPercent: 0, duration: 0.5, ease: "power3.out" },
                base + 0.3,
              )
              // incoming content rises in (entrance effect)
              .to(
                parts,
                {
                  autoAlpha: 1,
                  y: 0,
                  duration: 0.4,
                  ease: "power3.out",
                  stagger: 0.06,
                },
                base + 0.35,
              );
          });
        },
      );
    },
    { scope: sectionRef },
  );

  const goTo = (i: number) => {
    const st = stRef.current;
    if (!st) return;
    scrollToY(st.start + ((st.end - st.start) * i) / (fleet.length - 1));
  };

  return (
    <section ref={sectionRef} id="fleet" className="bg-bloom-light relative">
      {/* Heading */}
      <div className="mx-auto max-w-6xl px-5 pb-10 pt-14 md:px-10 md:pt-20">
        <SectionHeading
          title="Purpose-built for every kind of load"
          description="An average model year under four. Whatever the freight, we have the right equipment, spec'd, maintained, and tracked."
        />
      </div>

      {/* ------------------------------------------------------------------
          Pinned cinematic showroom (desktop, motion allowed)
          ------------------------------------------------------------------ */}
      <div ref={stageRef} className="hidden lg:motion-safe:block">
        <div className="relative h-screen w-full overflow-hidden">
          {/* Top progress bar */}
          <div className="absolute inset-x-0 top-0 z-30 h-1 bg-white/10">
            <span
              ref={progressRef}
              className="block h-full origin-left bg-orange"
              style={{ transform: "scaleX(0)" }}
            />
          </div>

          {fleet.map((item, i) => (
            <div
              key={item.title}
              className={`fleet-slide absolute inset-0 overflow-hidden ${
                i > 0 ? "fleet-hidden" : ""
              }`}
            >
              {/* Image + gradient */}
              <div className="fleet-slide-img absolute inset-0">
                <Image
                  src={item.image}
                  alt={`Harrier Transport ${item.title.toLowerCase()}`}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-r from-purple-dark/90 via-purple-dark/45 to-purple-dark/15"
              />

              {/* Giant outlined numeral — top-right, clear of the unit rail */}
              <span
                aria-hidden="true"
                className="fleet-num pointer-events-none absolute right-[5%] top-[6%] select-none font-display text-[12vw] leading-none text-transparent"
                style={{ WebkitTextStroke: "2px rgba(255,255,255,0.22)" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Content */}
              <div className="relative z-10 mx-auto flex h-full max-w-6xl items-center px-10">
                <div className="max-w-xl">
                  <span className="fleet-reveal glass-dark inline-flex h-14 w-14 items-center justify-center rounded-2xl text-white">
                    <item.icon className="h-7 w-7" strokeWidth={1.6} />
                  </span>

                  <p className="fleet-reveal mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-orange-light">
                    {item.subtitle}
                  </p>
                  <h3 className="fleet-reveal mt-3 font-sans text-5xl font-semibold tracking-tight text-white lg:text-6xl">
                    {item.title}
                  </h3>

                  <div className="fleet-reveal mt-7 flex flex-wrap gap-2.5">
                    {item.specs.map((spec) => (
                      <span
                        key={spec}
                        className="glass-dark rounded-full px-4 py-1.5 text-sm font-medium text-white"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Unit rail (clickable) */}
          <div className="absolute right-8 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-4 lg:flex">
            {fleet.map((item, i) => (
              <button
                key={item.title}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to ${item.title}`}
                className="group flex items-center justify-end gap-3"
              >
                <span
                  className={`text-xs font-semibold uppercase tracking-[0.2em] transition-all duration-300 ${
                    active === i
                      ? "text-white"
                      : "text-white/40 group-hover:text-white/70"
                  }`}
                >
                  {item.title}
                </span>
                <span
                  className={`h-px transition-all duration-300 ${
                    active === i ? "w-10 bg-orange" : "w-5 bg-white/30"
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Scroll cue — fades out after the first unit */}
          <div
            className={`absolute bottom-8 left-10 z-20 flex items-center gap-2 text-sm font-medium text-white/80 transition-opacity duration-500 ${
              active === 0 ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <span>Scroll to explore the fleet</span>
            <ChevronDown className="h-4 w-4 animate-bounce" strokeWidth={2} />
          </div>

          {/* Counter + segment progress */}
          <div className="absolute bottom-8 left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-3">
            <p className="font-sans text-sm font-semibold tracking-widest text-white/80">
              {String(active + 1).padStart(2, "0")}{" "}
              <span className="text-white/40">
                / {String(fleet.length).padStart(2, "0")}
              </span>
            </p>
            <div className="flex gap-1.5">
              {fleet.map((item, i) => (
                <span
                  key={item.title}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    active === i ? "w-8 bg-orange" : "w-4 bg-white/25"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------
          Fallback — mobile & reduced motion: vertical photo stack
          ------------------------------------------------------------------ */}
      <div className="mx-auto max-w-6xl px-5 pb-14 lg:motion-safe:hidden">
        <Reveal stagger={0.08} y={32} className="grid gap-5 sm:grid-cols-2">
          {fleet.map((item, i) => (
            <div
              key={item.title}
              className="relative flex h-[420px] flex-col justify-end overflow-hidden rounded-3xl"
            >
              <Image
                src={item.image}
                alt={`Harrier Transport ${item.title.toLowerCase()}`}
                fill
                sizes="(max-width: 640px) 92vw, 46vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-purple-dark/95 via-purple-dark/40 to-purple-dark/10"
              />

              <span className="absolute left-5 top-5 z-10 rounded-full bg-orange px-3 py-1 text-xs font-semibold text-white">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="glass-dark absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-2xl text-white">
                <item.icon className="h-5 w-5" strokeWidth={1.6} />
              </span>

              <div className="relative z-10 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-orange-light">
                  {item.subtitle}
                </p>
                <h3 className="mt-1.5 font-sans text-2xl font-semibold tracking-tight text-white">
                  {item.title}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.specs.map((spec) => (
                    <span
                      key={spec}
                      className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm"
                    >
                      {spec}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

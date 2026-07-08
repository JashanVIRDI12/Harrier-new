"use client";

import type { COBEOptions } from "cobe";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { Globe } from "@/components/ui/globe";
import { scrollToId } from "@/lib/smooth-scroll";

const hubs = [
  "Vancouver",
  "Calgary",
  "Winnipeg",
  "Toronto",
  "Ottawa",
  "Montréal",
  "Halifax",
];

// Purple-brand globe centred on North America, with Canadian hubs (orange
// brand markers) plus a few cross-border US nodes.
const globeConfig: COBEOptions = {
  width: 800,
  height: 800,
  onRender: () => {},
  devicePixelRatio: 2,
  phi: 0,
  theta: 0.25,
  dark: 1,
  diffuse: 1.2,
  mapSamples: 16000,
  mapBrightness: 4.5,
  baseColor: [0.36, 0.22, 0.55],
  markerColor: [251 / 255, 100 / 255, 21 / 255],
  glowColor: [0.45, 0.28, 0.62],
  markers: [
    { location: [49.2827, -123.1207], size: 0.06 }, // Vancouver
    { location: [51.0447, -114.0719], size: 0.06 }, // Calgary
    { location: [49.8951, -97.1384], size: 0.05 }, // Winnipeg
    { location: [43.6532, -79.3832], size: 0.1 }, // Toronto
    { location: [45.4215, -75.6972], size: 0.06 }, // Ottawa
    { location: [45.5019, -73.5674], size: 0.09 }, // Montréal
    { location: [44.6488, -63.5752], size: 0.06 }, // Halifax
    { location: [41.8781, -87.6298], size: 0.05 }, // Chicago
    { location: [42.3314, -83.0458], size: 0.05 }, // Detroit
    { location: [40.7128, -74.006], size: 0.06 }, // New York
  ],
};

export default function Network() {
  return (
    <section
      id="network"
      className="bg-mesh-purple bg-dots relative overflow-hidden py-14 md:py-20"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-5 md:grid-cols-[0.95fr_1.05fr] md:gap-10 md:px-10">
        {/* Left — copy + hub list */}
        <div className="glass-dark rounded-3xl p-8 md:p-10">
          <SectionHeading
            tone="dark"
            title="One network, sea to sea to sea"
            description="Seven regional hubs and 40+ recurring lanes keep freight flowing between every major Canadian market, and across the US border."
          />

          <Reveal stagger={0.06} className="mt-6 grid grid-cols-2 gap-2.5">
            {hubs.map((hub) => (
              <div key={hub} className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-orange shadow-[0_0_8px_1px] shadow-orange/60" />
                <span className="text-sm text-white/80">{hub}</span>
              </div>
            ))}
          </Reveal>

          <div className="mt-7 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-6">
            <div>
              <p className="font-sans text-3xl font-semibold tracking-tight text-white">
                7
              </p>
              <p className="mt-0.5 text-xs text-white/55">regional hubs</p>
            </div>
            <div>
              <p className="font-sans text-3xl font-semibold tracking-tight text-white">
                40+
              </p>
              <p className="mt-0.5 text-xs text-white/55">recurring lanes</p>
            </div>
            <div>
              <p className="font-sans text-3xl font-semibold tracking-tight text-white">
                2
              </p>
              <p className="mt-0.5 text-xs text-white/55">countries served</p>
            </div>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("#contact");
              }}
              className="group ml-auto inline-flex items-center gap-1.5 self-center text-sm font-semibold text-orange-light transition-colors hover:text-orange"
            >
              Book a lane
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </div>

        {/* Right — interactive globe */}
        <div className="relative mx-auto aspect-square w-full max-w-[560px]">
          <div
            aria-hidden="true"
            className="absolute inset-6 rounded-full bg-purple-light/15 blur-3xl"
          />
          <Globe config={globeConfig} />
        </div>
      </div>
    </section>
  );
}

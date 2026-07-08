import Image from "next/image";
import { Star } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Marquee from "@/components/ui/Marquee";

type Quote = {
  quote: string;
  author: string;
  company: string;
  photo: string;
};

const testimonials: Quote[] = [
  {
    quote:
      "Harrier turned our reefer lane into the most reliable part of the supply chain. Zero temperature claims in two years.",
    author: "Priya Nair",
    company: "NorthPeak Foods",
    photo: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    quote:
      "The dispatch team actually picks up the phone. When a dock got delayed, they re-planned the whole route in minutes.",
    author: "Marc Tremblay",
    company: "Maple & Co. Distribution",
    photo: "https://randomuser.me/api/portraits/men/52.jpg",
  },
  {
    quote:
      "Cross-border used to mean paperwork nightmares. Now it's same-day clearance and freight that just shows up.",
    author: "Dana Whitfield",
    company: "Cascade Retail Group",
    photo: "https://randomuser.me/api/portraits/women/12.jpg",
  },
  {
    quote:
      "On-time, every time. Their tracking is so good our customer service team stopped fielding 'where's my order' calls.",
    author: "Samuel Okafor",
    company: "Ironline Manufacturing",
    photo: "https://randomuser.me/api/portraits/men/40.jpg",
  },
  {
    quote:
      "We scaled from one truck a week to a dedicated fleet without a single hiccup. They grow with you.",
    author: "Elena Petrova",
    company: "Delta Grocers",
    photo: "https://randomuser.me/api/portraits/women/29.jpg",
  },
  {
    quote:
      "Flatbed, tarped, coil-loaded and delivered without a scratch across four provinces. Genuine pros.",
    author: "Liam Gagnon",
    company: "Boreal Building Materials",
    photo: "https://randomuser.me/api/portraits/men/23.jpg",
  },
];

const logos = [
  "NorthPeak Foods",
  "Maple & Co.",
  "Cascade Retail",
  "Ironline Mfg.",
  "Delta Grocers",
  "Boreal Materials",
];

function QuoteCard({ quote, author, company, photo }: Quote) {
  return (
    <figure className="glass-dark flex w-[300px] shrink-0 flex-col rounded-3xl p-7 md:w-[380px]">
      <div className="mb-4 flex gap-1 text-orange">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-4 w-4 fill-current" strokeWidth={0} />
        ))}
      </div>
      <blockquote className="text-[15px] leading-relaxed text-white/85">
        “{quote}”
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <Image
          src={photo}
          alt={author}
          width={44}
          height={44}
          className="h-11 w-11 rounded-full object-cover ring-2 ring-white/15"
        />
        <span>
          <span className="block text-sm font-medium text-white">
            {author}
          </span>
          <span className="block text-xs text-white/55">{company}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  const rowOne = testimonials.slice(0, 3);
  const rowTwo = testimonials.slice(3);

  return (
    <section
      id="testimonials"
      className="bg-mesh-purple relative overflow-hidden py-24 md:py-32"
    >
      <div className="mx-auto mb-14 max-w-6xl px-5 md:px-10">
        <SectionHeading
          tone="dark"
          title="Shippers who don't lose sleep anymore"
          description="From coast to coast, teams count on Harrier to move what matters, on time and in one piece."
        />
      </div>

      <div className="flex flex-col gap-6">
        <Marquee speed={45} gap={24}>
          {rowOne.map((t) => (
            <QuoteCard key={t.author} {...t} />
          ))}
        </Marquee>
        <Marquee speed={45} gap={24} reverse>
          {rowTwo.map((t) => (
            <QuoteCard key={t.author} {...t} />
          ))}
        </Marquee>
      </div>

      {/* Logo strip */}
      <div className="mx-auto mt-16 max-w-6xl px-5 md:px-10">
        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.25em] text-white/40">
          Moving freight for
        </p>
        <Marquee speed={30} gap={56}>
          {logos.map((logo) => (
            <span
              key={logo}
              className="shrink-0 whitespace-nowrap font-display text-lg uppercase tracking-wide text-white/45"
            >
              {logo}
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

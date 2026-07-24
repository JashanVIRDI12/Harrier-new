import { Star } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Marquee from "@/components/ui/Marquee";

type Quote = {
  quote: string;
  author: string;
  company: string;
};

const testimonials: Quote[] = [
  {
    quote:
      "Harrier turned our reefer lane into the most reliable part of the supply chain. Zero temperature claims in two years.",
    author: "Priya Nair",
    company: "NorthPeak Foods",
  },
  {
    quote:
      "The dispatch team actually picks up the phone. When a dock got delayed, they re-planned the whole route in minutes.",
    author: "Marc Tremblay",
    company: "Maple & Co. Distribution",
  },
  {
    quote:
      "Cross-border used to mean paperwork nightmares. Now it's same-day clearance and freight that just shows up.",
    author: "Dana Whitfield",
    company: "Cascade Retail Group",
  },
  {
    quote:
      "On-time, every time. Their tracking is so good our customer service team stopped fielding 'where's my order' calls.",
    author: "Samuel Okafor",
    company: "Ironline Manufacturing",
  },
  {
    quote:
      "We scaled from one truck a week to a dedicated fleet without a single hiccup. They grow with you.",
    author: "Elena Petrova",
    company: "Delta Grocers",
  },
  {
    quote:
      "Dry van, sealed and delivered without a scratch across four provinces. Genuine pros.",
    author: "Liam Gagnon",
    company: "Boreal Building Materials",
  },
];

const avatarTones = [
  "bg-orange/25 text-orange-light",
  "bg-purple-light/25 text-purple-light",
  "bg-white/15 text-white",
  "bg-orange/30 text-orange-light",
  "bg-purple-light/30 text-white",
  "bg-white/20 text-orange-light",
];

function InitialAvatar({ name, index }: { name: string; index: number }) {
  const initial = name.trim().charAt(0).toUpperCase() || "?";
  const tone = avatarTones[index % avatarTones.length];

  return (
    <span
      aria-hidden="true"
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-sans text-base font-semibold ring-2 ring-white/15 ${tone}`}
    >
      {initial}
    </span>
  );
}

function QuoteCard({
  quote,
  author,
  company,
  index,
}: Quote & { index: number }) {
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
        <InitialAvatar name={author} index={index} />
        <span>
          <span className="block text-sm font-medium text-white">{author}</span>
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
        <Marquee speed={22} gap={24}>
          {rowOne.map((t, i) => (
            <QuoteCard key={t.author} {...t} index={i} />
          ))}
        </Marquee>
        <Marquee speed={22} gap={24} reverse>
          {rowTwo.map((t, i) => (
            <QuoteCard key={t.author} {...t} index={i + 3} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}

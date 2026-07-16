import {
  Container,
  ThermometerSnowflake,
  Forklift,
  Truck,
  Check,
  type LucideIcon,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";

type Equipment = {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  specs: string[];
};

const equipment: Equipment[] = [
  {
    icon: Container,
    title: "Dry Vans",
    subtitle: "53′ air-ride trailers",
    specs: ["53 ft length", "45,000 lb payload", "Roll & swing doors"],
  },
  {
    icon: ThermometerSnowflake,
    title: "Reefers",
    subtitle: "Multi-temp, fuel-monitored",
    specs: ["−25 to +25 °C", "Two-zone capable", "Live temp trace"],
  },
  {
    icon: Forklift,
    title: "Flatbed & Step",
    subtitle: "Open-deck specialists",
    specs: ["48 to 53 ft", "Tarps & coil racks", "48,000 lb payload"],
  },
  {
    icon: Truck,
    title: "Power Units",
    subtitle: "Volvo & Freightliner",
    specs: ["450 hp", "ELD-equipped", "APU idle-reduction"],
  },
];

export default function ServicesEquipment() {
  return (
    <section className="bg-bloom-light relative overflow-hidden py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-10">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-purple">
            The equipment
          </p>
          <h2 className="mt-4 font-sans text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-tight tracking-tight text-foreground [overflow-wrap:break-word] [word-break:normal] hyphens-none">
            The right trailer for the job
          </h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-grey-dark md:text-lg">
            An average model year under four, spec&apos;d and maintained so the
            equipment is never the reason a load is late.
          </p>
        </Reveal>

        <Reveal
          stagger={0.08}
          y={32}
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {equipment.map((item) => (
            <div
              key={item.title}
              className="glass flex flex-col rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1"
            >
              <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-purple/10 text-purple ring-1 ring-inset ring-purple/15">
                <item.icon className="h-6 w-6" strokeWidth={1.75} />
              </span>
              <h3 className="font-sans text-lg font-semibold tracking-tight text-foreground">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-grey-dark">{item.subtitle}</p>

              <ul className="mt-5 flex flex-col gap-2 border-t border-purple/10 pt-5">
                {item.specs.map((spec) => (
                  <li
                    key={spec}
                    className="flex items-center gap-2.5 text-sm text-foreground"
                  >
                    <Check className="h-4 w-4 shrink-0 text-orange" strokeWidth={2.5} />
                    {spec}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

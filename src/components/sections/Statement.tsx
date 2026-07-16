import MagicText from "@/components/ui/MagicText";

export default function Statement() {
  return (
    <section
      id="promise"
      className="bg-bloom-light relative overflow-hidden py-28 md:py-40"
    >
      <div className="mx-auto max-w-4xl px-5 text-center md:px-10">
        <MagicText
          as="p"
          text="Freight is a promise. Every load you hand us carries a deadline, a customer, and a reputation. So we plan each route, track every kilometre, and deliver like the whole thing depends on it, because for you, it does."
          className="mx-auto max-w-3xl font-sans text-[clamp(1.5rem,3.4vw,2.6rem)] font-medium leading-[1.4] tracking-tight text-foreground [overflow-wrap:break-word] [word-break:normal] hyphens-none"
        />
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import FaqHero from "@/components/faq/FaqHero";
import FaqSteps from "@/components/faq/FaqSteps";
import FaqCategories from "@/components/faq/FaqCategories";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "FAQ | Harrier Transport",
  description:
    "Answers to common questions about Harrier Transport: coverage, quotes, tracking, temperature-controlled freight, insurance and cross-border customs.",
};

export default function FaqPage() {
  return (
    <main>
      <FaqHero />
      <FaqSteps />
      <FaqCategories />
      <Footer />
    </main>
  );
}

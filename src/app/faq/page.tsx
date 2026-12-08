import type { Metadata } from "next";
import FaqPageClient from "@/components/faq/FaqPageClient";

export const metadata: Metadata = {
  title: "Frequently Asked Questions (FAQs)",
  description:
    "Answers to common questions about ZESTORA fruit snacks, chocolate fruits, sparkling drinks, storage, and demonstration ordering.",
  alternates: {
    canonical: "/faq",
  },
};

export default function FaqPage() {
  return <FaqPageClient />;
}

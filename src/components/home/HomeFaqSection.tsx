import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const HOME_FAQS = [
  {
    q: "What is ZESTORA?",
    a: "ZESTORA is a contemporary Indian fruit-inspired brand showcase featuring 16 small-batch treats across Choco Fruits, Fruit Snacks, Zest Drinks, and Fruit Spreads.",
  },
  {
    q: "What products are available in the ZESTORA catalog?",
    a: "You can explore Choco Berry Box, Dark Choco Strawberry, Golden Mango Bites, Strawberry Crisps, Berry Fizz, Mango Splash, Strawberry Bliss Jam, Citrus Marmalade, and more—priced from ₹89 to ₹399.",
  },
  {
    q: "How does ordering and checkout work on this storefront?",
    a: "Add any treat to your Zest Bag and proceed to Checkout. This site runs in Cash on Delivery demonstration mode, so no real payment is processed.",
  },
  {
    q: "How should ZESTORA snacks, chocolates, and spreads be stored?",
    a: "Keep Choco Fruits in a cool, dry place away from heat, seal Fruit Snacks tightly against humidity, chill Zest Drinks before serving, and refrigerate Fruit Spreads after opening.",
  },
];

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HOME_FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export function HomeFaqSection() {
  return (
    <section className="section-padding border-t border-border-subtle bg-surface">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />
      <Container className="space-y-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Quick Answers"
            title="Frequently asked questions"
            subtitle="Everything you need to know about ZESTORA treats, storage, and our demonstration storefront."
          />
          <Link
            href="/faq"
            className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-espresso underline decoration-orange underline-offset-4 transition-colors hover:text-red"
          >
            View all FAQs
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {HOME_FAQS.map((item) => (
            <div
              key={item.q}
              className="rounded-3xl border border-border-subtle bg-cream p-6 shadow-card"
            >
              <h3 className="font-serif text-lg font-semibold text-espresso">
                {item.q}
              </h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-espresso-soft">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

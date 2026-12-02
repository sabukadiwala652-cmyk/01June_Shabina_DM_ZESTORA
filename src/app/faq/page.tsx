"use client";

import { ChevronDown, HelpCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/ui/Container";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What is ZESTORA?",
    answer:
      "ZESTORA is a fictional Indian food and beverage brand created as a college demonstration e-commerce project. It showcases contemporary fruit-forward treats—including chocolate-covered fruits, dehydrated fruit snacks, sparkling fruit coolers, and small-batch fruit spreads.",
  },
  {
    question: "What products do you sell?",
    answer:
      "Our demonstration catalog features 16 products across four categories: Choco Fruits (such as Choco Berry Box and Dark Choco Strawberry), Fruit Snacks (such as Golden Mango Bites and Strawberry Crisps), Zest Drinks (such as Berry Fizz and Mango Splash), and Fruit Spreads (such as Strawberry Bliss Jam and Citrus Marmalade).",
  },
  {
    question: "How can I place an order?",
    answer:
      "Browse the Shop or any category page, click Add on a product card or open a product detail page to select your quantity and click Add to Bag. When you are ready, open your Zest Bag, review your items on the Cart page, and complete the simulated Checkout form.",
  },
  {
    question: "What payment methods are available?",
    answer:
      "This demonstration storefront currently uses a simulated Cash on Delivery mode only. No live online payment gateway (such as UPI, credit/debit cards, or net banking) is connected, and no real money is charged.",
  },
  {
    question: "How long does delivery take?",
    answer:
      "Because ZESTORA is a demonstration project, orders placed on the site are simulated and no physical shipments are dispatched. The checkout confirmation displays a placeholder estimate of 3–5 business days, which can be updated once a live logistics partner is configured.",
  },
  {
    question: "Can I cancel or modify an order?",
    answer:
      "In this demonstration website, placed orders are simulated and saved locally in your browser. If this storefront were connected to a live fulfilment system, cancellation and modification windows would be published here prior to launch. For any demo questions, you can reach out via the Contact Us page.",
  },
  {
    question: "What should I do if my order arrives damaged?",
    answer:
      "Placeholder policy: In a live store operation, customers would be advised to inspect parcels upon delivery and contact support within 24–48 hours with their order ID and photos of the damaged items so a replacement or resolution could be arranged. Exact return and refund terms would be finalized before commercial launch.",
  },
  {
    question: "How should I store the products?",
    answer:
      "Recommended storage guidelines for our product types: keep Choco Fruits in a cool, dry place away from direct heat; seal Fruit Snacks tightly after opening to keep them crisp and away from humidity; serve Zest Drinks chilled from the refrigerator; and store Fruit Spreads in a cool pantry before opening and refrigerate after opening.",
  },
  {
    question: "How can I contact customer support?",
    answer:
      "You can reach our project support contact at shabinakadiwalaa652@gmail.com, call 6359270904, visit the listed location at 150feet, ring road, Rajkot, Gujarat, or submit a message directly through our Contact Us page.",
  },
];

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <main className="flex-1 bg-cream">
      {/* Hero */}
      <section className="bg-espresso py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-orange/15 px-3.5 py-1 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              <HelpCircle className="h-3.5 w-3.5" />
              Help &amp; Information
            </div>
            <h1 className="mt-4 font-serif text-4xl font-semibold text-cream sm:text-5xl">
              Frequently Asked Questions
            </h1>
            <p className="mt-4 font-sans text-base leading-relaxed text-cream/75 sm:text-lg">
              Clear answers about the ZESTORA demonstration storefront, products,
              simulated checkout, and support details.
            </p>
          </div>
        </Container>
      </section>

      {/* Accordion */}
      <section className="section-padding">
        <Container>
          <div className="mx-auto max-w-3xl space-y-4">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className="overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-card"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-cream/50 cursor-pointer"
                  >
                    <span className="font-serif text-lg font-semibold text-espresso sm:text-xl">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-espresso-soft transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-espresso" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-border-subtle px-6 py-5 font-sans text-sm leading-relaxed text-espresso-soft sm:text-base">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Support CTA */}
            <div className="mt-10 rounded-3xl border border-border-subtle bg-surface p-8 text-center shadow-card">
              <h2 className="font-serif text-2xl font-semibold text-espresso">
                Still have a question?
              </h2>
              <p className="mt-2 font-sans text-sm text-espresso-soft">
                Send us a message on the Contact page and we will be happy to
                help.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <Link
                  href="/contact"
                  className="rounded-full bg-espresso px-6 py-3 font-sans text-sm font-semibold text-cream transition-colors hover:bg-espresso/85"
                >
                  Contact Support
                </Link>
                <Link
                  href="/shop"
                  className="rounded-full border border-espresso/25 px-6 py-3 font-sans text-sm font-semibold text-espresso transition-colors hover:bg-cream-deep"
                >
                  Browse Shop
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}

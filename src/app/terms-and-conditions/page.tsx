import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Draft Terms & Conditions for the ZESTORA fictional college project and demonstration e-commerce storefront.",
  alternates: {
    canonical: "/terms-and-conditions",
  },
};

const TERMS_SECTIONS = [
  {
    title: "1. Fictional College Project Notice",
    body: [
      "ZESTORA is a fictional brand and demonstration e-commerce website created strictly for an academic college assignment. It is not a registered commercial business, and no real goods are sold, billed, or shipped through this site.",
    ],
  },
  {
    title: "2. Website Usage",
    body: [
      "You may browse product pages, test the shopping cart, submit the simulated checkout form, and test the demonstration contact form for educational or evaluation purposes. Automated scraping, unauthorized access attempts to restricted administrative routes, or misuse of the site is prohibited.",
    ],
  },
  {
    title: "3. Product Descriptions and Availability",
    body: [
      "All 16 products, weights, volumes, ingredient lists, allergen notes, and stock indicators displayed on ZESTORA are fictional demonstration data. Images and descriptions are provided to illustrate a contemporary fruit-inspired snack and beverage brand.",
    ],
  },
  {
    title: "4. Pricing and Payments",
    body: [
      "Prices are displayed in Indian Rupees (₹) for demonstration purposes only. No live payment gateway is integrated on this website; the checkout page operates solely in simulated Cash on Delivery demo mode without processing real financial transactions.",
    ],
  },
  {
    title: "5. Orders and Order Acceptance",
    body: [
      "Submitting the Checkout form generates a simulated order confirmation and demo order ID stored locally in your browser. It does not create a binding commercial contract or obligation to deliver physical goods.",
    ],
  },
  {
    title: "6. Shipping and Delivery",
    body: [
      "Any shipping threshold (such as complimentary shipping above ₹499) or delivery timeframe (such as 3–5 business days) shown in the interface is placeholder demonstration text. No physical shipping or courier dispatch takes place.",
    ],
  },
  {
    title: "7. Cancellations and Returns",
    body: [
      "Because no real purchases or shipments occur on this demonstration storefront, formal cancellation, return, and refund policies are not active. If this project were ever adapted for commercial launch, statutory return and refund terms would be published here.",
    ],
  },
  {
    title: "8. Damaged or Incorrect Products",
    body: [
      "Placeholder clause: In a live storefront, customers receiving damaged or incorrect items would be asked to report the issue with order details and photos within a specified window. No commercial warranty or replacement guarantee is offered on this academic demo.",
    ],
  },
  {
    title: "9. Intellectual Property",
    body: [
      "The ZESTORA brand name, storefront layout, copy, and code structure are presented for educational demonstration. Stock photographs and generated visual assets remain subject to their respective source terms.",
    ],
  },
  {
    title: "10. Limitation of Liability",
    body: [
      "This website is provided 'as is' for academic demonstration purposes without warranties of any kind. The project authors are not liable for any damages arising from the use or inability to use this demonstration site.",
    ],
  },
  {
    title: "11. Changes to Terms",
    body: [
      "These draft Terms & Conditions may be updated as the academic project evolves or if placeholder legal details are replaced in the future.",
    ],
  },
  {
    title: "12. Contact Information",
    body: [
      "For questions regarding this demonstration project, contact: Email: shabinakadiwalaa652@gmail.com | Phone: 6359270904 | Location: 150feet, ring road, Rajkot, Gujarat. [Note: Placeholder contact details for academic demonstration; no corporate registration or FSSAI license is claimed.]",
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <main className="flex-1 bg-cream">
      <section className="bg-espresso py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              Academic Demonstration Terms
            </p>
            <h1 className="mt-3 font-serif text-4xl font-semibold text-cream sm:text-5xl">
              Terms &amp; Conditions
            </h1>
            <p className="mt-4 font-sans text-sm text-cream/75 sm:text-base">
              Last updated: December 2026 · Fictional College Project Draft
            </p>
          </div>
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <div className="mx-auto max-w-3xl space-y-6 rounded-3xl border border-border-subtle bg-surface p-7 shadow-card sm:p-10">
            {TERMS_SECTIONS.map((sec) => (
              <div
                key={sec.title}
                className="space-y-2.5 border-b border-border-subtle pb-6 last:border-b-0 last:pb-0"
              >
                <h2 className="font-serif text-xl font-semibold text-espresso sm:text-2xl">
                  {sec.title}
                </h2>
                {sec.body.map((para) => (
                  <p
                    key={para}
                    className="font-sans text-sm leading-relaxed text-espresso-soft sm:text-base"
                  >
                    {para}
                  </p>
                ))}
              </div>
            ))}

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/faq"
                className="rounded-full bg-espresso px-6 py-3 font-sans text-sm font-semibold text-cream transition-colors hover:bg-espresso/85"
              >
                Read FAQs
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-espresso/25 px-6 py-3 font-sans text-sm font-semibold text-espresso transition-colors hover:bg-cream-deep"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}

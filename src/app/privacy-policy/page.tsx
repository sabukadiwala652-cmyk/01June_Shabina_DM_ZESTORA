import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Draft Privacy Policy for the ZESTORA demonstration storefront explaining browser storage, form inputs, and contact details.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

const SECTIONS = [
  {
    title: "1. Overview & Demonstration Notice",
    body: [
      "ZESTORA is a fictional brand created as a college demonstration e-commerce project. This Privacy Policy is a structured draft explaining how information entered on this website is handled in its current demonstration state.",
      "Where business entity details or future production practices are not yet configured, placeholder notes are marked for replacement before any commercial use.",
    ],
  },
  {
    title: "2. Information Collected from Customers",
    body: [
      "When you interact with the ZESTORA demonstration storefront, you may voluntarily enter information in forms such as the Contact Us form (name, email address, subject, and message), the Newsletter form (email address), or the simulated Checkout form (name, email, phone number, and delivery address).",
      "We do not collect payment card numbers, bank details, or government identification numbers on this website.",
    ],
  },
  {
    title: "3. Personal Information and Order Details",
    body: [
      "Items added to your shopping bag and simulated orders submitted through the demo Checkout page are stored locally in your web browser using localStorage so that cart quantities and demo order summaries remain available across page reloads.",
      "No real commercial orders are processed or fulfilled through this demonstration website.",
    ],
  },
  {
    title: "4. How Information Is Used",
    body: [
      "Information entered in the storefront is used solely to demonstrate core e-commerce features: displaying your shopping bag, showing a simulated order confirmation, and demonstrating enquiry handling.",
      "If ZESTORA were operated as a live commercial store in the future, this section would be updated to specify order fulfilment, customer support, and opt-in marketing uses.",
    ],
  },
  {
    title: "5. Cookies and Website Analytics",
    body: [
      "This storefront uses browser localStorage for shopping bag persistence and demonstration state. No third-party advertising trackers or behavioural analytics platforms are currently installed.",
      "If you sign in to a restricted administrative area, an httpOnly session cookie is used strictly for server-side authentication.",
    ],
  },
  {
    title: "6. Third-Party Services and Payment Providers",
    body: [
      "The Contact Us page includes an embedded Google Maps iframe to display the demonstration location (150feet, ring road, Rajkot, Gujarat). Interacting with the embedded map is subject to Google's own privacy policy.",
      "No live third-party payment gateway is currently connected. Before any live launch, details of configured payment processors and shipping partners should be inserted here.",
    ],
  },
  {
    title: "7. Data Security",
    body: [
      "Because this is a demonstration project, storefront cart and demo form entries are stored locally in your browser rather than on a production customer database. No security certifications (such as PCI-DSS or ISO certifications) are claimed.",
    ],
  },
  {
    title: "8. Data Retention",
    body: [
      "Browser localStorage data remains on your device until you clear your cart, reset demo data, or clear your browser's site data. Retention schedules for any future live backend would be defined prior to deployment.",
    ],
  },
  {
    title: "9. Customer Privacy Rights",
    body: [
      "You can clear locally stored shopping bag or demo data at any time using your browser settings. For privacy questions or requests to update or delete submitted enquiry details, please contact us using the details below.",
    ],
  },
  {
    title: "10. Contact Information for Privacy Questions",
    body: [
      "Email: shabinakadiwalaa652@gmail.com | Phone: 6359270904 | Location: 150feet, ring road, Rajkot, Gujarat. [Note: Replace with registered business legal entity name and official Data Protection Officer contact details if adapted for commercial use.]",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="flex-1 bg-cream">
      <section className="bg-espresso py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              Legal &amp; Privacy (Draft)
            </p>
            <h1 className="mt-3 font-serif text-4xl font-semibold text-cream sm:text-5xl">
              Privacy Policy
            </h1>
            <p className="mt-4 font-sans text-sm text-cream/75 sm:text-base">
              Last updated: December 2026 · Demonstration Storefront Draft
            </p>
          </div>
        </Container>
      </section>

      <section className="section-padding">
        <Container>
          <div className="mx-auto max-w-3xl space-y-6 rounded-3xl border border-border-subtle bg-surface p-7 shadow-card sm:p-10">
            {SECTIONS.map((sec) => (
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

            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-block rounded-full bg-espresso px-6 py-3 font-sans text-sm font-semibold text-cream transition-colors hover:bg-espresso/85"
              >
                Contact Us About Privacy
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}

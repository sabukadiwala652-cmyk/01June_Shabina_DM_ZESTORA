import type { Metadata } from "next";
import ContactPageClient from "@/components/contact/ContactPageClient";

export const metadata: Metadata = {
  title: "Zestora Customer Support & Contact",
  description:
    "Reach ZESTORA customer support in Rajkot, Gujarat by email, phone, or enquiry form.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}

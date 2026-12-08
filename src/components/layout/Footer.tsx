import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";

const shopLinks = [
  { label: "All Products", href: "/shop" },
  { label: "Choco Fruits", href: "/shop/choco-fruits" },
  { label: "Fruit Snacks", href: "/shop/fruit-snacks" },
  { label: "Zest Drinks", href: "/shop/zest-drinks" },
  { label: "Fruit Spreads", href: "/shop/fruit-spreads" },
];

const brandLinks = [
  { label: "About Us", href: "/about" },
  { label: "Zestora Journal", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
  { label: "FAQs", href: "/faq" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
];

export function Footer() {
  return (
    <footer className="border-t border-espresso/10 bg-espresso text-cream">
      <Container className="py-14 sm:py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="space-y-5 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="inline-block h-3 w-3 rounded-full bg-orange" />
              <span className="font-serif text-2xl font-bold tracking-[0.14em] text-cream">
                ZESTORA
              </span>
            </Link>
            <p className="max-w-sm font-sans text-sm leading-relaxed text-cream/80">
              A little more zest in every bite. Contemporary Indian fruit-inspired
              treats—chocolate-covered fruits, crisp snacks, sparkling coolers,
              and small-batch spreads crafted for life&apos;s little moments.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.instagram.com/shabina_kadiwalaa/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ZESTORA on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-orange hover:bg-orange hover:text-espresso"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61597172486777"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ZESTORA on Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-orange hover:bg-orange hover:text-espresso"
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="https://share.google/E0jxumZKA3wOqOIVm"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ZESTORA on Google Business Profile"
                title="Google Business Profile"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-orange hover:bg-orange hover:text-espresso"
              >
                <MapPin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div className="space-y-4 lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              Shop
            </h3>
            <ul className="space-y-2.5 font-sans text-sm text-cream/80">
              {shopLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-orange"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore Links */}
          <div className="space-y-4 lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              Explore
            </h3>
            <ul className="space-y-2.5 font-sans text-sm text-cream/80">
              {brandLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-orange"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sample Contact Info */}
          <div className="space-y-4 lg:col-span-4">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              Studio &amp; Support (Demo)
            </h3>
            <div className="space-y-3 font-sans text-sm text-cream/80">
              <p className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
                <a
                  href="mailto:shabinakadiwalaa652@gmail.com"
                  className="transition-colors hover:text-orange"
                >
                  shabinakadiwalaa652@gmail.com
                </a>
              </p>
              <p className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
                <a
                  href="tel:+916359270904"
                  className="transition-colors hover:text-orange"
                >
                  +91 63592 70904
                </a>
              </p>
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
                <span>
                  150 Feet Ring Road, Rajkot, Gujarat 360005, India · Fictional
                  demonstration storefront for ZESTORA.
                </span>
              </p>
            </div>
            <div className="pt-2">
              <p className="font-sans text-xs text-cream/60">
                Prices displayed in Indian Rupees (₹). Checkout &amp; orders are
                for demonstration only.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-cream/15 pt-8 font-sans text-xs text-cream/65 sm:flex-row sm:items-center">
          <p>© 2026 ZESTORA. Fictional Brand Showcase.</p>
          <div className="flex flex-wrap items-center gap-6">
            {legalLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-orange"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}

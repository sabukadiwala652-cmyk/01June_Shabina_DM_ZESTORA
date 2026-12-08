import { HeartHandshake, Leaf, Sparkles, Sun } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export const metadata: Metadata = {
  title: "About ZESTORA — Indian Fruit Snacks & Chocolate Treats",
  description:
    "Discover the story behind ZESTORA — a contemporary Indian fruit-snack brand crafting chocolate-dipped bites, sparkling drinks, and small-batch spreads.",
  alternates: {
    canonical: "/about",
  },
};

const values = [
  {
    icon: Sun,
    title: "Orchard-First Sourcing",
    description:
      "We celebrate iconic Indian fruit harvests—from Ratnagiri Alphonso mangoes to sweet Mahabaleshwar strawberries and Nagpur citrus.",
  },
  {
    icon: Sparkles,
    title: "Small-Batch Craft",
    description:
      "Every jam jar, dehydrated slice, and tempered chocolate bite is prepared in small batches to lock in real aroma and vibrant crunch.",
  },
  {
    icon: Leaf,
    title: "Clean, Joyful Ingredients",
    description:
      "No heavy artificial syrups or unnecessary fillers—just honest fruit, couverture cacao, raw cane sugar, and bright botanicals.",
  },
  {
    icon: HeartHandshake,
    title: "Made for Everyday Rituals",
    description:
      "Whether it is a 4 PM study break, morning toast, or a festive gift box, ZESTORA brings a little more zest to everyday moments.",
  },
];

export default function AboutPage() {
  return (
    <main className="flex-1 bg-cream">
      {/* Hero Story */}
      <section className="border-b border-border-subtle bg-cream-deep/45 py-12 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="space-y-5 lg:col-span-6">
              <Badge tone="orange">Our Story</Badge>
              <h1 className="font-serif text-4xl font-semibold tracking-tight text-espresso sm:text-5xl">
                A little more zest in every bite.
              </h1>
              <p className="font-sans text-base leading-relaxed text-espresso-soft sm:text-lg">
                ZESTORA began with a simple idea in our kitchen studio: everyday
                fruit snacks deserve the same craft, warmth, and playful
                imagination as artisanal patisserie.
              </p>
              <p className="font-sans text-sm leading-relaxed text-espresso-soft sm:text-base">
                From velvety dark-chocolate-dipped berries to crisp Alphonso
                mango bites, sparkling fruit coolers, and slow-simmered spreads,
                our 12 signature creations are designed to brighten desks,
                picnics, and dining tables across India.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <ButtonLink href="/shop" variant="primary" size="md">
                  Explore the Shop
                </ButtonLink>
                <ButtonLink href="/blog" variant="outline" size="md">
                  Read Our Journal
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border-subtle bg-surface shadow-card">
                <Image
                  src="/images/home/brand-story.webp"
                  alt="Bright arrangement of fresh tropical fruits — ripe mangoes, strawberries, blueberries and citrus — the ingredients at the heart of ZESTORA's craft"
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="section-padding">
        <Container className="space-y-12">
          <SectionHeading
            align="center"
            eyebrow="What Guides Us"
            title="Crafted with sunlight, cacao & curiosity"
            subtitle="Four simple principles behind every jar, pouch, and bottle that leaves our studio."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((val, idx) => {
              const Icon = val.icon;
              return (
                <AnimatedSection key={val.title} delay={idx * 0.06}>
                  <div className="flex h-full flex-col space-y-4 rounded-3xl border border-border-subtle bg-surface p-6 shadow-card">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-orange/20 text-espresso">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="font-serif text-xl font-semibold text-espresso">
                      {val.title}
                    </h2>
                    <p className="font-sans text-sm leading-relaxed text-espresso-soft">
                      {val.description}
                    </p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Studio Banner */}
      <section className="border-t border-border-subtle bg-espresso py-14 text-cream sm:py-20">
        <Container className="text-center space-y-5 max-w-2xl">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-orange">
            Fictional Brand Showcase
          </p>
          <h2 className="font-serif text-3xl font-semibold text-cream sm:text-4xl">
            Want to get in touch with ZESTORA?
          </h2>
          <p className="font-sans text-sm leading-relaxed text-cream/80 sm:text-base">
            Reach us at{" "}
            <a
              href="mailto:shabinakadiwalaa652@gmail.com"
              className="text-orange underline underline-offset-4"
            >
              shabinakadiwalaa652@gmail.com
            </a>{" "}
            or call{" "}
            <a
              href="tel:6359270904"
              className="text-orange underline underline-offset-4"
            >
              6359270904
            </a>
            .
          </p>
          <div className="pt-2">
            <ButtonLink href="/shop" variant="secondary" size="lg">
              Browse All 12 Treats
            </ButtonLink>
          </div>
        </Container>
      </section>
    </main>
  );
}

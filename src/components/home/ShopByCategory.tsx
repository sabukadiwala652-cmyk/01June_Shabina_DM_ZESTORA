import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HOME_CATEGORIES } from "@/lib/home-data";

const accentDotClasses: Record<string, string> = {
  espresso: "bg-espresso",
  orange: "bg-orange",
  green: "bg-green",
  red: "bg-red",
};

export function ShopByCategory() {
  return (
    <section className="section-padding bg-surface">
      <Container className="space-y-10 sm:space-y-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Shop by Category"
            title="Four playful ways to taste real fruit"
            subtitle="From velvety chocolate-dipped berries to chilled sparkling coolers—pick your mood."
          />
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-espresso underline decoration-orange underline-offset-4 transition-colors hover:text-red"
          >
            View all 12 treats
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOME_CATEGORIES.map((category, idx) => (
            <AnimatedSection key={category.slug} delay={idx * 0.06}>
              <Link
                href={`/shop/${category.slug}`}
                className="group block overflow-hidden rounded-3xl border border-border-subtle bg-cream p-3.5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover"
              >
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-cream-deep">
                  <Image
                    src={category.image}
                    alt={`${category.name} — ${category.tagline}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-1.5 px-1.5 pb-1.5 pt-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`h-2.5 w-2.5 rounded-full ${
                          accentDotClasses[category.accentColor]
                        }`}
                      />
                      <h3 className="font-serif text-xl font-semibold text-espresso">
                        {category.name}
                      </h3>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-espresso-soft transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-red" />
                  </div>
                  <p className="font-sans text-sm leading-relaxed text-espresso-soft">
                    {category.description}
                  </p>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>
  );
}

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FEATURED_COLLECTIONS } from "@/lib/home-data";

export function FeaturedCollections() {
  return (
    <section className="section-padding bg-surface">
      <Container className="space-y-10 sm:space-y-12">
        <SectionHeading
          eyebrow="Featured Collections"
          title="Curated edits for every craving"
          subtitle="Thoughtful combinations of snacks, spreads, and coolers grouped around how you actually enjoy them."
        />

        <div className="grid gap-6 lg:grid-cols-2">
          {FEATURED_COLLECTIONS.map((col, idx) => (
            <AnimatedSection key={col.id} delay={idx * 0.08}>
              <Link
                href={col.href}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border-subtle bg-cream transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-cream-deep">
                  <Image
                    src={col.image}
                    alt={`${col.title} — ${col.subtitle.slice(0, 60)}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between space-y-4 p-6">
                  <div className="space-y-2.5">
                    <Badge tone={col.tone}>{col.tag}</Badge>
                    <h3 className="font-serif text-2xl font-semibold text-espresso">
                      {col.title}
                    </h3>
                    <p className="font-sans text-sm leading-relaxed text-espresso-soft">
                      {col.subtitle}
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-espresso group-hover:text-red">
                    Explore Collection
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>
  );
}

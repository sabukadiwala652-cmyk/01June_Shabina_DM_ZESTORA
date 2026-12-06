import { ArrowRight, Leaf, Sun } from "lucide-react";
import Image from "next/image";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function BrandStory() {
  return (
    <section className="section-padding border-y border-border-subtle bg-surface">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <AnimatedSection className="lg:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-border-subtle bg-cream-deep shadow-card">
              <Image
                src="/images/home/brand-story.webp"
                alt="Vibrant arrangement of fresh tropical fruits and berries — mangoes, strawberries, blueberries, and citrus — representing ZESTORA's fruit-first philosophy"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.1} className="space-y-7 lg:col-span-6">
            <SectionHeading
              eyebrow="Our Brand Story"
              title="Sun-ripened Indian fruit, crafted with playful restraint"
              subtitle="ZESTORA began with a simple idea: everyday snacking should feel bright, tactile, and joyful—never dull or overly heavy."
            />

            <div className="space-y-4 font-sans text-base leading-relaxed text-espresso-soft">
              <p>
                Inspired by India&apos;s vibrant orchards—from golden Alphonso
                mangoes to crisp berries and fragrant citrus—we pair real fruit
                textures with rich cacao, gentle dehydration, and sparkling
                botanical infusions.
              </p>
              <p>
                Whether you&apos;re packing a snack for campus, reaching for an
                afternoon cooler at your desk, or sending a thoughtful gift box,
                every ZESTORA jar and pouch is designed to bring a little more
                zest to the moment.
              </p>
            </div>

            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              <div className="rounded-2xl border border-border-subtle bg-cream p-4">
                <Sun className="mb-2 h-5 w-5 text-orange" />
                <h3 className="font-serif text-lg font-semibold text-espresso">
                  Fruit-First Recipes
                </h3>
                <p className="mt-1 font-sans text-sm text-espresso-soft">
                  Bright, recognisable fruit flavours at the heart of every
                  bite and sip.
                </p>
              </div>
              <div className="rounded-2xl border border-border-subtle bg-cream p-4">
                <Leaf className="mb-2 h-5 w-5 text-green" />
                <h3 className="font-serif text-lg font-semibold text-espresso">
                  Gift-Ready Craft
                </h3>
                <p className="mt-1 font-sans text-sm text-espresso-soft">
                  Playful packaging made for sharing, celebrating, and everyday
                  treat rituals.
                </p>
              </div>
            </div>

            <div className="pt-1">
              <ButtonLink href="/about" variant="primary" size="md">
                Read Our Full Story
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>
          </AnimatedSection>
        </div>
      </Container>
    </section>
  );
}

import { Quote } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SAMPLE_TESTIMONIALS } from "@/lib/home-data";

export function Testimonials() {
  return (
    <section className="section-padding border-y border-border-subtle bg-cream-deep/55">
      <Container className="space-y-10 sm:space-y-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Community Notes"
            title="How snack lovers enjoy ZESTORA"
            subtitle="Sample demonstration quotes illustrating how our treats fit into everyday routines and gifting."
          />
          <Badge tone="cream" className="self-start sm:self-auto">
            Sample Showcase Quotes
          </Badge>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {SAMPLE_TESTIMONIALS.map((item, idx) => (
            <AnimatedSection key={item.id} delay={idx * 0.08}>
              <figure className="flex h-full flex-col justify-between rounded-3xl border border-border-subtle bg-surface p-7 shadow-card">
                <div className="space-y-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange/20 text-espresso">
                    <Quote className="h-4 w-4" />
                  </div>
                  <blockquote className="font-serif text-lg leading-relaxed text-espresso">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="mt-6 border-t border-border-subtle pt-4 font-sans text-sm">
                  <p className="font-semibold text-espresso">
                    {item.author} · {item.city}
                  </p>
                  <p className="text-xs text-espresso-soft">
                    Picked: {item.item}
                  </p>
                </figcaption>
              </figure>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>
  );
}

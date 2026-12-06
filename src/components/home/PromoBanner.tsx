import { Gift } from "lucide-react";
import Image from "next/image";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function PromoBanner() {
  return (
    <section className="section-padding bg-cream">
      <Container>
        <AnimatedSection>
          <div className="relative overflow-hidden rounded-[2rem] bg-espresso text-cream shadow-card-hover">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="space-y-5 p-8 sm:p-12 lg:col-span-7 lg:p-14">
                <Badge tone="orange" className="border-orange/40 bg-orange text-espresso">
                  <Gift className="mr-1.5 h-3.5 w-3.5" />
                  Gifting Season Pick
                </Badge>
                <h2 className="font-serif text-3xl font-semibold tracking-tight text-cream sm:text-4xl lg:text-5xl text-balance">
                  Curated fruit &amp; chocolate boxes made to share
                </h2>
                <p className="max-w-xl font-sans text-base leading-relaxed text-cream/80 sm:text-lg">
                  Build an irresistible hamper with Choco Berry Box, Golden Mango
                  Bites, and Berry Fizz—enjoy free shipping across India on
                  orders above ₹499.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <ButtonLink href="/shop" variant="secondary" size="lg">
                    Shop Gift-Worthy Treats
                  </ButtonLink>
                  <ButtonLink
                    href="/shop/choco-fruits"
                    variant="outline"
                    size="lg"
                    className="border-cream/30 text-cream hover:border-cream hover:bg-cream/10"
                  >
                    Browse Choco Fruits
                  </ButtonLink>
                </div>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden lg:col-span-5 lg:aspect-auto lg:h-full lg:min-h-[380px]">
                <Image
                  src="/images/home/gift-collection.webp"
                  alt="Elegant chocolate-dipped strawberry gift box — a perfect ZESTORA curated gifting hamper for birthdays and festive occasions"
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </AnimatedSection>
      </Container>
    </section>
  );
}

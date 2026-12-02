"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-border-subtle bg-cream py-12 sm:py-16 lg:py-24">
      {/* Subtle organic background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-orange/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-green/12 blur-3xl"
      />

      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Copy */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6 lg:col-span-6"
          >
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge tone="orange">
                <Sparkles className="mr-1.5 h-3 w-3" />
                Small-Batch Indian Fruit Treats
              </Badge>
              <Badge tone="green">Choco Fruits · Snacks · Drinks</Badge>
            </div>

            <h1 className="font-serif text-4xl font-semibold tracking-tight text-espresso sm:text-5xl lg:text-[3.75rem] lg:leading-[1.08] text-balance">
              A little more zest in every bite.
            </h1>

            <p className="max-w-xl font-sans text-base leading-relaxed text-espresso-soft sm:text-lg lg:text-xl">
              Discover delicious fruit-inspired snacks and refreshing treats
              made for life&apos;s little moments.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <ButtonLink href="/shop" variant="primary" size="lg">
                Shop Now
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/about" variant="outline" size="lg">
                Explore Our Story
              </ButtonLink>
            </div>

            {/* Editorial Highlights */}
            <div className="grid grid-cols-3 gap-4 border-t border-border-subtle pt-6 sm:max-w-md">
              <div>
                <p className="font-serif text-xl font-semibold text-espresso sm:text-2xl">
                  12+
                </p>
                <p className="font-sans text-xs text-espresso-soft">
                  Fruit-led treats
                </p>
              </div>
              <div>
                <p className="font-serif text-xl font-semibold text-espresso sm:text-2xl">
                  4
                </p>
                <p className="font-sans text-xs text-espresso-soft">
                  Signature ranges
                </p>
              </div>
              <div>
                <p className="font-serif text-xl font-semibold text-espresso sm:text-2xl">
                  ₹89+
                </p>
                <p className="font-sans text-xs text-espresso-soft">
                  Everyday pricing
                </p>
              </div>
            </div>
          </motion.div>

          {/* Hero Photography */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-border-subtle bg-cream-deep shadow-card-hover sm:aspect-[5/4]">
              <Image
                src="/images/hero/zestora-hero.jpg"
                alt="ZESTORA small-batch Indian fruit treats — chocolate-dipped berries, golden mango bites, sparkling coolers, and artisan fruit spreads on a bright table"
                fill
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* Playful Floating Note Card */}
            <div className="mt-4 flex items-center justify-between rounded-2xl border border-border-subtle bg-surface/95 px-5 py-3.5 shadow-card backdrop-blur-sm sm:absolute sm:-bottom-5 sm:left-6 sm:right-6 sm:mt-0">
              <div>
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.16em] text-red">
                  Signature Pairing
                </p>
                <p className="font-serif text-base font-semibold text-espresso">
                  Choco Berry Box + Berry Fizz
                </p>
              </div>
              <ButtonLink href="/shop" variant="secondary" size="sm">
                Explore
              </ButtonLink>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

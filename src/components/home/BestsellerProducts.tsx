"use client";

import { Plus, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useCartStore } from "@/lib/cart";
import { ALL_PRODUCTS, HOME_CATEGORIES } from "@/lib/home-data";
import { formatPrice } from "@/lib/utils";

type FilterValue = "all" | "choco-fruits" | "fruit-snacks" | "zest-drinks" | "fruit-spreads";

export function BestsellerProducts() {
  const [activeCategory, setActiveCategory] = useState<FilterValue>("all");
  const addItem = useCartStore((state) => state.addItem);

  const visibleProducts =
    activeCategory === "all"
      ? ALL_PRODUCTS
      : ALL_PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <section id="products" className="section-padding bg-cream">
      <Container className="space-y-10 sm:space-y-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Most Loved & Full Range"
            title="ZESTORA fruit-inspired favourites"
            subtitle="Explore all 16 treats across Choco Fruits, Fruit Snacks, Zest Drinks, and Fruit Spreads—ready to drop into your bag."
          />

          {/* Interactive Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter products by category"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === "all"}
              onClick={() => setActiveCategory("all")}
              className={`rounded-full px-4 py-2 font-sans text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                activeCategory === "all"
                  ? "bg-espresso text-cream shadow-button"
                  : "border border-espresso/20 bg-surface text-espresso hover:border-espresso"
              }`}
            >
              All ({ALL_PRODUCTS.length})
            </button>
            {HOME_CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.slug}
                onClick={() => setActiveCategory(cat.slug)}
                className={`rounded-full px-4 py-2 font-sans text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                  activeCategory === cat.slug
                    ? "bg-espresso text-cream shadow-button"
                    : "border border-espresso/20 bg-surface text-espresso hover:border-espresso"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product, idx) => (
            <AnimatedSection key={product.id} delay={(idx % 4) * 0.05}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border-subtle bg-surface p-3.5 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover">
                <Link
                  href={`/product/${product.slug}`}
                  className="relative block w-full aspect-square overflow-hidden rounded-2xl bg-cream-deep"
                >
                  <Image
                    src={product.images[0]}
                    alt={`${product.name} — ${product.categoryName}`}
                    fill
                    sizes="(max-width: 640px) calc(100vw - 2rem), (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {product.badge && (
                    <div className="absolute left-3 top-3">
                      <Badge tone="orange" className="bg-surface/95 shadow-sm">
                        {product.badge}
                      </Badge>
                    </div>
                  )}
                </Link>

                <div className="flex flex-1 flex-col justify-between space-y-4 px-1.5 pb-1.5 pt-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 font-sans text-xs text-espresso-soft">
                      <span className="font-medium uppercase tracking-wider text-green">
                        {product.categoryName}
                      </span>
                      <span>{product.weightOrVolume}</span>
                    </div>
                    <Link
                      href={`/product/${product.slug}`}
                      className="block font-serif text-xl font-semibold text-espresso transition-colors hover:text-red"
                    >
                      {product.name}
                    </Link>
                    <p className="line-clamp-2 font-sans text-sm leading-relaxed text-espresso-soft">
                      {product.shortDescription}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-border-subtle pt-3">
                    <p className="font-serif text-xl font-bold text-espresso">
                      {formatPrice(product.price)}
                    </p>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => addItem(product, 1)}
                      aria-label={`Add ${product.name} to bag`}
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      Add
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>
  );
}

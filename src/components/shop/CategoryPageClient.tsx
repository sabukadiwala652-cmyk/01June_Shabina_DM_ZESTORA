"use client";

import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/shop/ProductCard";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { ALL_PRODUCTS, HOME_CATEGORIES } from "@/lib/home-data";
import type { ProductCategory, ProductCategorySlug } from "@/types/product";

type SortOption = "featured" | "price-asc" | "price-desc" | "name-asc";

interface CategoryPageClientProps {
  category: ProductCategory;
  slug: ProductCategorySlug;
}

export function CategoryPageClient({ category, slug }: CategoryPageClientProps) {
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const products = useMemo(() => {
    const filtered = ALL_PRODUCTS.filter((p) => p.category === slug);
    const sorted = [...filtered];
    switch (sortBy) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "name-asc":
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        sorted.sort(
          (a, b) => Number(Boolean(b.isBestseller)) - Number(Boolean(a.isBestseller))
        );
    }
    return sorted;
  }, [slug, sortBy]);

  const otherCategories = HOME_CATEGORIES.filter((c) => c.slug !== slug);

  return (
    <main className="flex-1 bg-cream">
      {/* Category Hero */}
      <section className="border-b border-border-subtle bg-cream-deep/45 py-10 sm:py-14">
        <Container>
          <Link
            href="/shop"
            className="mb-6 inline-flex items-center gap-1.5 font-sans text-sm font-medium text-espresso-soft transition-colors hover:text-espresso"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Products
          </Link>

          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <Badge tone={category.accentColor === "espresso" ? "orange" : category.accentColor}>
                Category Collection
              </Badge>
              <h1 className="font-serif text-4xl font-semibold tracking-tight text-espresso sm:text-5xl">
                {category.name}
              </h1>
              <p className="font-serif text-xl italic text-espresso-soft">
                {category.tagline}
              </p>
              <p className="max-w-xl font-sans text-base leading-relaxed text-espresso-soft">
                {category.description}
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-border-subtle bg-surface shadow-card">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Products */}
      <section className="section-padding">
        <Container className="space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-sans text-sm font-medium text-espresso-soft">
              {products.length} treats in {category.name}
            </p>
            <select
              aria-label="Sort products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="h-10 rounded-full border border-border-subtle bg-surface px-4 font-sans text-sm font-medium text-espresso focus:border-espresso focus:outline-none cursor-pointer"
            >
              <option value="featured">Featured &amp; Bestsellers</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product, idx) => (
              <AnimatedSection key={product.id} delay={idx * 0.05}>
                <ProductCard product={product} />
              </AnimatedSection>
            ))}
          </div>

          {/* Other Categories */}
          <div className="border-t border-border-subtle pt-12">
            <h2 className="mb-6 font-serif text-2xl font-semibold text-espresso">
              Explore other categories
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {otherCategories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/shop/${cat.slug}`}
                  className="group flex items-center gap-4 rounded-2xl border border-border-subtle bg-surface p-3.5 shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover"
                >
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-cream-deep">
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-serif text-lg font-semibold text-espresso group-hover:text-red">
                      {cat.name}
                    </p>
                    <p className="font-sans text-xs text-espresso-soft">
                      {cat.tagline}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}

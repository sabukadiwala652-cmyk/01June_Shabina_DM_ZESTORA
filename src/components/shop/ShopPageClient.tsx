"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/shop/ProductCard";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ALL_PRODUCTS, HOME_CATEGORIES } from "@/lib/home-data";
import type { ProductCategorySlug } from "@/types/product";

type SortOption = "featured" | "price-asc" | "price-desc" | "name-asc";
type CategoryFilter = "all" | ProductCategorySlug;

export function ShopPageClient() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = ALL_PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.shortDescription.toLowerCase().includes(query) ||
        product.categoryName.toLowerCase().includes(query) ||
        product.ingredients.some((i) => i.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });

    const sorted = [...list];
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
  }, [selectedCategory, searchQuery, sortBy]);

  const resetFilters = () => {
    setSelectedCategory("all");
    setSearchQuery("");
    setSortBy("featured");
  };

  return (
    <main className="flex-1 bg-cream">
      {/* Page Header */}
      <section className="border-b border-border-subtle bg-cream-deep/45 py-12 sm:py-16">
        <Container className="space-y-4">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-red">
            Full Catalog
          </p>
          <h1 className="font-serif text-4xl font-semibold tracking-tight text-espresso sm:text-5xl">
            Shop all ZESTORA treats
          </h1>
          <p className="max-w-2xl font-sans text-base leading-relaxed text-espresso-soft sm:text-lg">
            Explore all {ALL_PRODUCTS.length} small-batch fruit snacks,
            chocolate-dipped bites, sparkling drinks, and artisan spreads. Free
            shipping on orders above ₹499.
          </p>
        </Container>
      </section>

      {/* Filters & Grid */}
      <section className="section-padding">
        <Container className="space-y-8">
          {/* Controls Bar */}
          <div className="flex flex-col gap-5 rounded-3xl border border-border-subtle bg-surface p-4 shadow-card sm:p-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              {/* Search */}
              <div className="relative flex-1 lg:max-w-md">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso-soft" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search mango, strawberry, chocolate, jam..."
                  aria-label="Search products"
                  className="h-11 w-full rounded-full border border-border-subtle bg-cream pl-11 pr-10 font-sans text-sm text-espresso placeholder:text-espresso-soft/65 focus:border-espresso focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-espresso-soft hover:bg-cream-deep hover:text-espresso cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Sort */}
              <div className="flex items-center gap-3 self-start lg:self-auto">
                <label
                  htmlFor="shop-sort"
                  className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold uppercase tracking-wider text-espresso-soft"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Sort
                </label>
                <select
                  id="shop-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="h-10 rounded-full border border-border-subtle bg-cream px-4 font-sans text-sm font-medium text-espresso focus:border-espresso focus:outline-none cursor-pointer"
                >
                  <option value="featured">Featured &amp; Bestsellers</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name-asc">Name: A to Z</option>
                </select>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
              <div
                role="tablist"
                aria-label="Filter by category"
                className="flex flex-wrap items-center gap-2"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === "all"}
                  onClick={() => setSelectedCategory("all")}
                  className={`rounded-full px-4 py-1.5 font-sans text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                    selectedCategory === "all"
                      ? "bg-espresso text-cream shadow-button"
                      : "border border-espresso/20 bg-cream text-espresso hover:border-espresso"
                  }`}
                >
                  All ({ALL_PRODUCTS.length})
                </button>
                {HOME_CATEGORIES.map((cat) => {
                  const count = ALL_PRODUCTS.filter(
                    (p) => p.category === cat.slug
                  ).length;
                  return (
                    <button
                      key={cat.slug}
                      type="button"
                      role="tab"
                      aria-selected={selectedCategory === cat.slug}
                      onClick={() => setSelectedCategory(cat.slug)}
                      className={`rounded-full px-4 py-1.5 font-sans text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                        selectedCategory === cat.slug
                          ? "bg-espresso text-cream shadow-button"
                          : "border border-espresso/20 bg-cream text-espresso hover:border-espresso"
                      }`}
                    >
                      {cat.name} ({count})
                    </button>
                  );
                })}
              </div>

              <p className="font-sans text-xs font-medium text-espresso-soft">
                Showing {filteredProducts.length} of {ALL_PRODUCTS.length}{" "}
                products
              </p>
            </div>
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="rounded-3xl border border-border-subtle bg-surface p-12 text-center shadow-card">
              <p className="font-serif text-2xl font-semibold text-espresso">
                No matching treats found
              </p>
              <p className="mt-2 font-sans text-sm text-espresso-soft">
                Try clearing your search or switching to a different category.
              </p>
              <div className="mt-6">
                <Button variant="primary" size="md" onClick={resetFilters}>
                  Reset All Filters
                </Button>
              </div>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filteredProducts.map((product, idx) => (
                <AnimatedSection key={product.id} delay={(idx % 4) * 0.04}>
                  <ProductCard product={product} />
                </AnimatedSection>
              ))}
            </div>
          )}
        </Container>
      </section>
    </main>
  );
}

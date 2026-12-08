"use client";

import {
  Check,
  ChevronRight,
  Minus,
  Package,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ProductCard } from "@/components/shop/ProductCard";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { useCartStore } from "@/lib/cart";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types/product";

interface ProductPageClientProps {
  product: Product;
  related: Product[];
}

export function ProductPageClient({
  product,
  related,
}: ProductPageClientProps) {
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [imgSrc, setImgSrc] = useState(product.images[0]);
  const addItem = useCartStore((state) => state.addItem);

  const handleAdd = () => {
    addItem(product, quantity);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  return (
    <main className="flex-1 bg-cream">
      <Container className="py-8 sm:py-12">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 font-sans text-xs font-medium text-espresso-soft sm:text-sm"
        >
          <Link href="/" className="hover:text-espresso">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/shop" className="hover:text-espresso">
            Shop
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link
            href={`/shop/${product.category}`}
            className="hover:text-espresso"
          >
            {product.categoryName}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-espresso">{product.name}</span>
        </nav>

        {/* Product Detail Grid */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Product Image */}
          <div className="lg:col-span-6">
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-border-subtle bg-surface p-4 shadow-card">
              <div className="relative h-full w-full overflow-hidden rounded-2xl bg-cream-deep">
                <Image
                  src={imgSrc}
                  alt={`${product.name} — ${product.shortDescription}`}
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 50vw"
                  onError={() => setImgSrc("/images/hero/zestora-hero.webp")}
                  className="object-cover"
                />
              </div>
              {product.badge && (
                <div className="absolute left-8 top-8">
                  <Badge tone="orange" className="bg-surface/95 shadow-sm">
                    {product.badge}
                  </Badge>
                </div>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col justify-center space-y-6 lg:col-span-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <Badge tone="green">{product.categoryName}</Badge>
                <span className="font-sans text-xs font-medium text-espresso-soft">
                  {product.weightOrVolume} · SKU: {product.sku}
                </span>
              </div>

              <h1 className="font-serif text-3xl font-semibold tracking-tight text-espresso sm:text-4xl lg:text-5xl">
                {product.name}
              </h1>

              <div className="flex items-baseline gap-4 pt-1">
                <p className="font-serif text-3xl font-bold text-espresso">
                  {formatPrice(product.price)}
                </p>
                <span className="font-sans text-xs font-medium text-green">
                  {product.inStock ? "In stock · Demo storefront" : "Out of stock"}
                </span>
              </div>
            </div>

            <p className="font-sans text-base leading-relaxed text-espresso-soft sm:text-lg">
              {product.shortDescription}
            </p>
            <p className="font-sans text-sm leading-relaxed text-espresso-soft">
              {product.detailedDescription}
            </p>

            {/* Quantity & Add to Bag */}
            <div className="flex flex-wrap items-center gap-4 border-y border-border-subtle py-5">
              <div className="inline-flex items-center rounded-full border border-border-subtle bg-surface p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-espresso transition-colors hover:bg-cream-deep cursor-pointer"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center font-sans text-sm font-semibold text-espresso">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-espresso transition-colors hover:bg-cream-deep cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <Button
                variant="primary"
                size="lg"
                onClick={handleAdd}
                disabled={!product.inStock}
                className="flex-1 sm:flex-none sm:min-w-56"
              >
                {addedFeedback ? (
                  <>
                    <Check className="h-4 w-4" />
                    Added to Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    Add to Bag · {formatPrice(product.price * quantity)}
                  </>
                )}
              </Button>
            </div>

            {/* Ingredients & Allergens */}
            <div className="space-y-4">
              <div>
                <h2 className="mb-2 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-espresso-soft">
                  Key Ingredients
                </h2>
                <div className="flex flex-wrap gap-2">
                  {product.ingredients.map((item) => (
                    <Badge key={item} tone="cream">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>

              {product.allergens.length > 0 && (
                <div className="rounded-2xl border border-border-subtle bg-surface p-3.5">
                  <p className="font-sans text-xs font-semibold uppercase tracking-wider text-red">
                    Allergen Note
                  </p>
                  <p className="mt-1 font-sans text-sm text-espresso-soft">
                    {product.allergens.join(" · ")}
                  </p>
                </div>
              )}
            </div>

            {/* Highlights */}
            <div className="grid gap-3 pt-2 sm:grid-cols-3">
              <div className="flex items-center gap-2.5 rounded-2xl border border-border-subtle bg-surface px-3.5 py-2.5">
                <Sparkles className="h-4 w-4 shrink-0 text-orange" />
                <span className="font-sans text-xs font-medium text-espresso">
                  Small-batch crafted
                </span>
              </div>
              <div className="flex items-center gap-2.5 rounded-2xl border border-border-subtle bg-surface px-3.5 py-2.5">
                <Package className="h-4 w-4 shrink-0 text-green" />
                <span className="font-sans text-xs font-medium text-espresso">
                  Free shipping ₹499+
                </span>
              </div>
              <div className="flex items-center gap-2.5 rounded-2xl border border-border-subtle bg-surface px-3.5 py-2.5">
                <ShieldCheck className="h-4 w-4 shrink-0 text-red" />
                <span className="font-sans text-xs font-medium text-espresso">
                  Real fruit forward
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-16 border-t border-border-subtle pt-14 sm:mt-20">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-red">
                  Pairs Well With
                </p>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-espresso">
                  You might also enjoy
                </h2>
              </div>
              <Link
                href="/shop"
                className="font-sans text-sm font-semibold text-espresso underline-offset-4 hover:text-red hover:underline"
              >
                View All
              </Link>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </Container>
    </main>
  );
}

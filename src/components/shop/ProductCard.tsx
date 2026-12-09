"use client";

import { Plus, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/lib/cart";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const [imgSrc, setImgSrc] = useState(product.images[0]);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border-subtle bg-surface p-3.5 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover">
      <Link
        href={`/product/${product.slug}`}
        className="relative block w-full aspect-square overflow-hidden rounded-2xl bg-cream-deep"
      >
        <Image
          src={imgSrc}
          alt={`${product.name} — ${product.shortDescription}`}
          fill
          sizes="(max-width: 640px) calc(100vw - 2rem), (max-width: 1024px) 50vw, 25vw"
          onError={() => setImgSrc("/images/hero/zestora-hero.webp")}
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
  );
}

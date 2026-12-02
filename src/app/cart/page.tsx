"use client";

import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { useCartStore } from "@/lib/cart";
import { formatPrice } from "@/lib/utils";

const FREE_SHIPPING_THRESHOLD = 499;

export default function CartPage() {
  const { items, updateQuantity, removeItem, clearCart } = useCartStore();

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const shippingFee =
    subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 49;
  const total = subtotal + shippingFee;
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <main className="flex-1 bg-cream">
      <Container className="py-10 sm:py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-serif text-3xl font-semibold text-espresso sm:text-4xl">
              Your Zest Bag
            </h1>
            <p className="mt-1 font-sans text-sm text-espresso-soft">
              {totalItems === 0
                ? "Your bag is empty."
                : `${totalItems} item${totalItems > 1 ? "s" : ""}`}
            </p>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="font-sans text-xs font-semibold uppercase tracking-wider text-red hover:underline cursor-pointer"
            >
              Clear bag
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-border-subtle bg-surface py-20 text-center">
            <ShoppingBag className="h-12 w-12 text-espresso-soft" />
            <h2 className="mt-5 font-serif text-2xl font-semibold text-espresso">
              Nothing here yet
            </h2>
            <p className="mt-2 max-w-xs font-sans text-sm text-espresso-soft">
              Explore our chocolate fruits, vibrant snacks, and sparkling coolers.
            </p>
            <Link
              href="/shop"
              className="mt-6 inline-block rounded-full bg-espresso px-7 py-3 font-sans text-sm font-semibold text-cream transition-colors hover:bg-espresso/80"
            >
              Browse Shop
            </Link>
          </div>
        ) : (
          <div className="grid gap-10 lg:grid-cols-3 lg:gap-14">
            {/* Item List */}
            <div className="lg:col-span-2 space-y-4">
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex gap-5 rounded-2xl border border-border-subtle bg-surface p-5"
                >
                  <Link
                    href={`/product/${product.slug}`}
                    className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-cream-deep"
                  >
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Link
                          href={`/product/${product.slug}`}
                          className="font-serif text-lg font-semibold text-espresso hover:text-red"
                        >
                          {product.name}
                        </Link>
                        <p className="font-sans text-xs text-espresso-soft">
                          {product.categoryName} · {product.weightOrVolume}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="rounded-full p-1.5 text-espresso-soft transition-colors hover:bg-cream-deep hover:text-red cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-border-subtle bg-cream px-1.5 py-0.5">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          aria-label="Decrease quantity"
                          className="rounded-full p-1.5 text-espresso hover:bg-cream-deep cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[2rem] text-center font-sans text-sm font-semibold text-espresso">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          aria-label="Increase quantity"
                          className="rounded-full p-1.5 text-espresso hover:bg-cream-deep cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="font-sans text-base font-semibold text-espresso">
                        {formatPrice(product.price * quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 rounded-3xl border border-border-subtle bg-surface p-7 space-y-5">
                <h2 className="font-serif text-xl font-semibold text-espresso">
                  Order Summary
                </h2>
                <div className="space-y-3 font-sans text-sm">
                  <div className="flex justify-between text-espresso-soft">
                    <span>Subtotal</span>
                    <span className="font-medium text-espresso">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-espresso-soft">
                    <span>Shipping</span>
                    <span className="font-medium text-espresso">
                      {shippingFee === 0 ? "Free" : formatPrice(shippingFee)}
                    </span>
                  </div>
                  {subtotal > 0 && subtotal < FREE_SHIPPING_THRESHOLD && (
                    <p className="text-xs text-espresso-soft">
                      Add{" "}
                      <span className="font-semibold text-espresso">
                        {formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)}
                      </span>{" "}
                      more for free shipping.
                    </p>
                  )}
                  <div className="border-t border-border-subtle pt-3 flex justify-between font-semibold text-base text-espresso">
                    <span>Estimated Total</span>
                    <span>{formatPrice(total)}</span>
                  </div>
                </div>
                <Link
                  href="/checkout"
                  className="block w-full rounded-full bg-espresso py-3.5 text-center font-sans text-sm font-semibold text-cream transition-colors hover:bg-espresso/80"
                >
                  Proceed to Checkout
                </Link>
                <Link
                  href="/shop"
                  className="block text-center font-sans text-xs font-medium text-espresso-soft underline-offset-4 hover:text-espresso hover:underline"
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </Container>
    </main>
  );
}

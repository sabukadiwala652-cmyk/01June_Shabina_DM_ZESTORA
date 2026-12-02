"use client";

import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { Button, ButtonLink } from "@/components/ui/Button";
import { useCartStore } from "@/lib/cart";
import { formatPrice } from "@/lib/utils";

const FREE_SHIPPING_THRESHOLD = 499;

export function CartDrawer() {
  const { items, isOpen, closeCart, updateQuantity, removeItem } =
    useCartStore();
  const shouldReduceMotion = useReducedMotion();

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal
  );
  const shippingFee = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 49;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping cart"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
            onClick={closeCart}
            className="fixed inset-0 bg-espresso/45 backdrop-blur-[2px]"
          />

          {/* Drawer Panel */}
          <motion.aside
            initial={shouldReduceMotion ? { opacity: 0 } : { x: "100%" }}
            animate={shouldReduceMotion ? { opacity: 1 } : { x: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { x: "100%" }}
            transition={{
              type: "spring",
              damping: 30,
              stiffness: 300,
            }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-cream shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border-subtle px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-espresso" />
                <h2 className="font-serif text-xl font-semibold text-espresso">
                  Your Zest Bag
                </h2>
                <span className="rounded-full bg-orange/25 px-2.5 py-0.5 font-sans text-xs font-semibold text-espresso">
                  {items.reduce((sum, i) => sum + i.quantity, 0)}
                </span>
              </div>
              <button
                type="button"
                onClick={closeCart}
                aria-label="Close cart"
                className="rounded-full p-2 text-espresso-soft transition-colors hover:bg-cream-deep hover:text-espresso cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            {items.length > 0 && (
              <div className="border-b border-border-subtle bg-cream-soft px-6 py-3">
                <p className="font-sans text-xs text-espresso-soft">
                  {remainingForFreeShipping > 0 ? (
                    <>
                      Add{" "}
                      <span className="font-semibold text-espresso">
                        {formatPrice(remainingForFreeShipping)}
                      </span>{" "}
                      more for complimentary India shipping.
                    </>
                  ) : (
                    <span className="font-semibold text-green">
                      You&apos;ve unlocked free shipping across India!
                    </span>
                  )}
                </p>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-cream-deep">
                  <div
                    className="h-full rounded-full bg-green transition-all duration-300"
                    style={{
                      width: `${Math.min(
                        100,
                        (subtotal / FREE_SHIPPING_THRESHOLD) * 100
                      )}%`,
                    }}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-cream-deep text-espresso-soft">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <p className="font-serif text-xl font-semibold text-espresso">
                    Your bag is empty
                  </p>
                  <p className="mt-2 max-w-xs font-sans text-sm text-espresso-soft">
                    Explore our chocolate-covered fruits, vibrant snacks, and
                    sparkling coolers to add a little zest.
                  </p>
                  <div className="mt-6">
                    <ButtonLink
                      href="/shop"
                      variant="primary"
                      size="md"
                      className="px-7"
                    >
                      Browse Shop
                    </ButtonLink>
                  </div>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map(({ product, quantity }) => (
                    <li
                      key={product.id}
                      className="flex gap-4 rounded-2xl border border-border-subtle bg-surface p-3.5"
                    >
                      <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-cream-deep">
                        <Image
                          src={product.images[0]}
                          alt={product.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link
                              href={`/product/${product.slug}`}
                              onClick={closeCart}
                              className="font-serif text-base font-semibold text-espresso hover:text-red"
                            >
                              {product.name}
                            </Link>
                            <p className="font-sans text-xs text-espresso-soft">
                              {product.weightOrVolume}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(product.id)}
                            aria-label={`Remove ${product.name}`}
                            className="rounded-full p-1 text-espresso-soft transition-colors hover:bg-cream-deep hover:text-red cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-border-subtle bg-cream px-1.5 py-0.5">
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(product.id, quantity - 1)
                              }
                              aria-label="Decrease quantity"
                              className="rounded-full p-1 text-espresso hover:bg-cream-deep cursor-pointer"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-[1.5rem] text-center font-sans text-xs font-semibold text-espresso">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateQuantity(product.id, quantity + 1)
                              }
                              aria-label="Increase quantity"
                              className="rounded-full p-1 text-espresso hover:bg-cream-deep cursor-pointer"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <p className="font-sans text-sm font-semibold text-espresso">
                            {formatPrice(product.price * quantity)}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-border-subtle bg-surface px-6 py-5 space-y-4">
                <div className="space-y-1.5 font-sans text-sm">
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
                  <div className="flex justify-between border-t border-border-subtle pt-2 text-base font-semibold text-espresso">
                    <span>Estimated Total</span>
                    <span>{formatPrice(subtotal + shippingFee)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Link href="/cart" onClick={closeCart} className="w-full">
                    <Button variant="outline" size="md" className="w-full">
                      View Cart
                    </Button>
                  </Link>
                  <Link href="/checkout" onClick={closeCart} className="w-full">
                    <Button variant="primary" size="md" className="w-full">
                      Checkout
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

"use client";

import { useState } from "react";
import { CheckCircle, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { useCartStore } from "@/lib/cart";
import { useAdminStore } from "@/lib/admin-store";
import { formatPrice } from "@/lib/utils";

export default function CheckoutPage() {
  const { items, clearCart } = useCartStore();
  const addOrder = useAdminStore((state) => state.addOrder);
  const [placed, setPlaced] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    state: "",
  });

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const shippingFee = subtotal === 0 || subtotal >= 499 ? 0 : 49;
  const total = subtotal + shippingFee;

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handlePlaceOrder(e: React.FormEvent) {
    e.preventDefault();
    const id = addOrder({
      customerName: form.name,
      email: form.email,
      phone: form.phone,
      city: form.city,
      state: form.state,
      cartItems: items,
      subtotal,
      shippingFee,
      total,
    });
    setOrderId(id);
    clearCart();
    setPlaced(true);
  }

  if (placed) {
    return (
      <main className="flex-1 bg-cream">
        <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
          <CheckCircle className="h-16 w-16 text-green" />
          <h1 className="mt-6 font-serif text-3xl font-semibold text-espresso sm:text-4xl">
            Order Confirmed!
          </h1>
          {orderId && (
            <p className="mt-2 font-sans text-xs font-semibold uppercase tracking-widest text-orange">
              Order ID: {orderId}
            </p>
          )}
          <p className="mt-4 max-w-md font-sans text-base text-espresso-soft">
            Thank you, {form.name.split(" ")[0]}! Your ZESTORA order has been
            placed successfully. A confirmation will be sent to{" "}
            <span className="font-medium text-espresso">{form.email}</span>.
          </p>
          <p className="mt-2 font-sans text-sm text-espresso-soft">
            Expected delivery: 3–5 business days.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <Link
              href="/"
              className="rounded-full bg-espresso px-7 py-3 font-sans text-sm font-semibold text-cream hover:bg-espresso/80"
            >
              Back to Home
            </Link>
            <Link
              href="/shop"
              className="rounded-full border border-espresso px-7 py-3 font-sans text-sm font-semibold text-espresso hover:bg-cream-deep"
            >
              Shop Again
            </Link>
          </div>
        </Container>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="flex-1 bg-cream">
        <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
          <ShoppingBag className="h-14 w-14 text-espresso-soft" />
          <h1 className="mt-5 font-serif text-2xl font-semibold text-espresso">
            Your bag is empty
          </h1>
          <Link
            href="/shop"
            className="mt-6 inline-block rounded-full bg-espresso px-7 py-3 font-sans text-sm font-semibold text-cream hover:bg-espresso/80"
          >
            Browse Shop
          </Link>
        </Container>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-cream">
      <Container className="py-10 sm:py-16">
        <h1 className="mb-10 font-serif text-3xl font-semibold text-espresso sm:text-4xl">
          Checkout
        </h1>

        <div className="grid gap-10 lg:grid-cols-3 lg:gap-14">
          {/* Form */}
          <form
            onSubmit={handlePlaceOrder}
            className="lg:col-span-2 space-y-8"
          >
            {/* Contact */}
            <section className="rounded-2xl border border-border-subtle bg-surface p-6 space-y-5">
              <h2 className="font-serif text-xl font-semibold text-espresso">
                Contact Information
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { id: "name", label: "Full Name", type: "text", placeholder: "Priya Sharma" },
                  { id: "email", label: "Email", type: "email", placeholder: "priya@email.com" },
                  { id: "phone", label: "Phone", type: "tel", placeholder: "+91 98765 43210" },
                ].map((f) => (
                  <div key={f.id} className={f.id === "name" ? "sm:col-span-2" : ""}>
                    <label
                      htmlFor={f.id}
                      className="block font-sans text-xs font-semibold uppercase tracking-wider text-espresso-soft"
                    >
                      {f.label} *
                    </label>
                    <input
                      id={f.id}
                      name={f.id}
                      type={f.type}
                      required
                      value={form[f.id as keyof typeof form]}
                      onChange={handleChange}
                      placeholder={f.placeholder}
                      className="mt-2 w-full rounded-xl border border-border-subtle bg-cream px-4 py-3 font-sans text-sm text-espresso placeholder:text-espresso-soft/40 focus:border-espresso focus:outline-none focus:ring-2 focus:ring-espresso/10"
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Shipping */}
            <section className="rounded-2xl border border-border-subtle bg-surface p-6 space-y-5">
              <h2 className="font-serif text-xl font-semibold text-espresso">
                Shipping Address
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="address"
                    className="block font-sans text-xs font-semibold uppercase tracking-wider text-espresso-soft"
                  >
                    Street Address *
                  </label>
                  <input
                    id="address"
                    name="address"
                    type="text"
                    required
                    value={form.address}
                    onChange={handleChange}
                    placeholder="Flat 4B, Prestige Layout, Koramangala"
                    className="mt-2 w-full rounded-xl border border-border-subtle bg-cream px-4 py-3 font-sans text-sm text-espresso placeholder:text-espresso-soft/40 focus:border-espresso focus:outline-none focus:ring-2 focus:ring-espresso/10"
                  />
                </div>
                {[
                  { id: "city", label: "City", placeholder: "Bengaluru" },
                  { id: "pincode", label: "Pincode", placeholder: "560034" },
                ].map((f) => (
                  <div key={f.id}>
                    <label
                      htmlFor={f.id}
                      className="block font-sans text-xs font-semibold uppercase tracking-wider text-espresso-soft"
                    >
                      {f.label} *
                    </label>
                    <input
                      id={f.id}
                      name={f.id}
                      type="text"
                      required
                      value={form[f.id as keyof typeof form]}
                      onChange={handleChange}
                      placeholder={f.placeholder}
                      className="mt-2 w-full rounded-xl border border-border-subtle bg-cream px-4 py-3 font-sans text-sm text-espresso placeholder:text-espresso-soft/40 focus:border-espresso focus:outline-none focus:ring-2 focus:ring-espresso/10"
                    />
                  </div>
                ))}
                <div>
                  <label
                    htmlFor="state"
                    className="block font-sans text-xs font-semibold uppercase tracking-wider text-espresso-soft"
                  >
                    State *
                  </label>
                  <select
                    id="state"
                    name="state"
                    required
                    value={form.state}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-xl border border-border-subtle bg-cream px-4 py-3 font-sans text-sm text-espresso focus:border-espresso focus:outline-none focus:ring-2 focus:ring-espresso/10"
                  >
                    <option value="">Select state</option>
                    {[
                      "Andhra Pradesh","Assam","Bihar","Delhi","Goa","Gujarat",
                      "Haryana","Himachal Pradesh","Jharkhand","Karnataka",
                      "Kerala","Madhya Pradesh","Maharashtra","Odisha","Punjab",
                      "Rajasthan","Tamil Nadu","Telangana","Uttar Pradesh",
                      "Uttarakhand","West Bengal",
                    ].map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </section>

            {/* Payment — demo */}
            <section className="rounded-2xl border border-border-subtle bg-surface p-6 space-y-4">
              <h2 className="font-serif text-xl font-semibold text-espresso">
                Payment
              </h2>
              <div className="rounded-xl border border-orange/30 bg-orange/10 px-4 py-3">
                <p className="font-sans text-sm font-semibold text-espresso">
                  Demo Mode — Cash on Delivery
                </p>
                <p className="mt-1 font-sans text-xs text-espresso-soft">
                  This is a demonstration storefront. No real payment is
                  processed. Click &quot;Place Order&quot; to simulate checkout.
                </p>
              </div>
            </section>

            <button
              type="submit"
              className="w-full rounded-full bg-espresso py-4 font-sans text-sm font-semibold text-cream transition-colors hover:bg-espresso/80 cursor-pointer"
            >
              Place Order · {formatPrice(total)}
            </button>
          </form>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-3xl border border-border-subtle bg-surface p-6 space-y-5">
              <h2 className="font-serif text-xl font-semibold text-espresso">
                Order Summary
              </h2>
              <ul className="space-y-3">
                {items.map(({ product, quantity }) => (
                  <li key={product.id} className="flex gap-3">
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-cream-deep">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 items-center justify-between">
                      <div>
                        <p className="font-sans text-sm font-semibold text-espresso leading-tight">
                          {product.name}
                        </p>
                        <p className="font-sans text-xs text-espresso-soft">
                          Qty {quantity}
                        </p>
                      </div>
                      <p className="font-sans text-sm font-semibold text-espresso">
                        {formatPrice(product.price * quantity)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="border-t border-border-subtle pt-4 space-y-2 font-sans text-sm">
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
                <div className="flex justify-between pt-2 border-t border-border-subtle text-base font-semibold text-espresso">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </main>
  );
}

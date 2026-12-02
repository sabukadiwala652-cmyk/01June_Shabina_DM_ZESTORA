"use client";

import {
  CheckCircle2,
  ExternalLink,
  IndianRupee,
  LayoutDashboard,
  LogOut,
  Mail,
  Package,
  RotateCcw,
  Search,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import {
  useAdminStore,
  type MessageStatus,
  type OrderStatus,
} from "@/lib/admin-store";
import { HOME_CATEGORIES } from "@/lib/home-data";
import { formatPrice } from "@/lib/utils";
import type { ProductCategorySlug } from "@/types/product";

type AdminTab = "overview" | "products" | "orders" | "messages";

const ORDER_STATUS_TONE: Record<
  OrderStatus,
  "orange" | "green" | "red" | "cream"
> = {
  Pending: "orange",
  Packed: "cream",
  Shipped: "cream",
  Delivered: "green",
};

interface AdminDashboardClientProps {
  adminEmail: string;
}

export function AdminDashboardClient({
  adminEmail,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const {
    products,
    orders,
    messages,
    toggleProductStock,
    updateProductPrice,
    updateOrderStatus,
    updateMessageStatus,
    resetDemoData,
  } = useAdminStore();

  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [productQuery, setProductQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<
    "all" | ProductCategorySlug
  >("all");
  const [editingPriceId, setEditingPriceId] = useState<string | null>(null);
  const [priceDraft, setPriceDraft] = useState("");
  const [signingOut, setSigningOut] = useState(false);

  const totalRevenue = useMemo(
    () => orders.reduce((sum, o) => sum + o.total, 0),
    [orders]
  );
  const inStockCount = useMemo(
    () => products.filter((p) => p.inStock).length,
    [products]
  );
  const unreadCount = useMemo(
    () => messages.filter((m) => m.status === "Unread").length,
    [messages]
  );
  const pendingOrdersCount = useMemo(
    () => orders.filter((o) => o.status === "Pending").length,
    [orders]
  );

  const filteredProducts = useMemo(() => {
    const q = productQuery.trim().toLowerCase();
    return products.filter((p) => {
      const catOk = categoryFilter === "all" || p.category === categoryFilter;
      const queryOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q);
      return catOk && queryOk;
    });
  }, [products, productQuery, categoryFilter]);

  const startEditPrice = (id: string, currentPrice: number) => {
    setEditingPriceId(id);
    setPriceDraft(String(currentPrice));
  };

  const saveEditPrice = (id: string) => {
    const parsed = Number(priceDraft);
    if (!Number.isNaN(parsed) && parsed > 0) {
      updateProductPrice(id, Math.round(parsed));
    }
    setEditingPriceId(null);
  };

  async function handleSignOut() {
    setSigningOut(true);
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } finally {
      router.push("/admin/login");
      router.refresh();
    }
  }

  return (
    <main className="flex-1 bg-cream">
      {/* Admin Header */}
      <section className="border-b border-espresso/10 bg-espresso text-cream">
        <Container className="py-10 sm:py-12">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-orange/15 px-3 py-1 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-orange">
                <Sparkles className="h-3.5 w-3.5" />
                ZESTORA Admin Studio
              </div>
              <h1 className="font-serif text-3xl font-semibold tracking-tight text-cream sm:text-4xl">
                Storefront Operations
              </h1>
              <p className="max-w-xl font-sans text-sm text-cream/75">
                Signed in as{" "}
                <span className="font-semibold text-cream">{adminEmail}</span>.
                Manage products, track checkout orders, and review customer
                enquiries.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-4 py-2 font-sans text-xs font-semibold text-cream transition-colors hover:border-orange hover:text-orange"
              >
                View Storefront
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={resetDemoData}
                className="inline-flex items-center gap-2 rounded-full bg-cream/10 px-4 py-2 font-sans text-xs font-semibold text-cream transition-colors hover:bg-cream/20 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Demo Data
              </button>
              <button
                type="button"
                onClick={handleSignOut}
                disabled={signingOut}
                className="inline-flex items-center gap-2 rounded-full bg-red/85 px-4 py-2 font-sans text-xs font-semibold text-cream transition-colors hover:bg-red disabled:opacity-60 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                {signingOut ? "Signing out..." : "Sign Out"}
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div
            role="tablist"
            aria-label="Admin sections"
            className="mt-8 flex flex-wrap gap-2"
          >
            {[
              {
                id: "overview" as const,
                label: "Overview",
                icon: <LayoutDashboard className="h-4 w-4" />,
              },
              {
                id: "products" as const,
                label: `Products (${products.length})`,
                icon: <Package className="h-4 w-4" />,
              },
              {
                id: "orders" as const,
                label: `Orders (${orders.length})`,
                icon: <ShoppingBag className="h-4 w-4" />,
              },
              {
                id: "messages" as const,
                label: `Messages (${unreadCount} unread)`,
                icon: <Mail className="h-4 w-4" />,
              },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 font-sans text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                    active
                      ? "bg-orange text-espresso shadow-button"
                      : "bg-cream/10 text-cream/85 hover:bg-cream/20"
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Main Content */}
      <Container className="py-10 sm:py-12">
        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-3xl border border-border-subtle bg-surface p-6 shadow-card">
                <div className="flex items-center justify-between">
                  <p className="font-sans text-xs font-semibold uppercase tracking-wider text-espresso-soft">
                    Demo Revenue
                  </p>
                  <IndianRupee className="h-5 w-5 text-orange" />
                </div>
                <p className="mt-3 font-serif text-3xl font-bold text-espresso">
                  {formatPrice(totalRevenue)}
                </p>
                <p className="mt-1 font-sans text-xs text-espresso-soft">
                  Across {orders.length} orders
                </p>
              </div>

              <div className="rounded-3xl border border-border-subtle bg-surface p-6 shadow-card">
                <div className="flex items-center justify-between">
                  <p className="font-sans text-xs font-semibold uppercase tracking-wider text-espresso-soft">
                    Active Orders
                  </p>
                  <ShoppingBag className="h-5 w-5 text-green" />
                </div>
                <p className="mt-3 font-serif text-3xl font-bold text-espresso">
                  {orders.length}
                </p>
                <p className="mt-1 font-sans text-xs text-espresso-soft">
                  {pendingOrdersCount} pending fulfilment
                </p>
              </div>

              <div className="rounded-3xl border border-border-subtle bg-surface p-6 shadow-card">
                <div className="flex items-center justify-between">
                  <p className="font-sans text-xs font-semibold uppercase tracking-wider text-espresso-soft">
                    Catalog Stock
                  </p>
                  <Package className="h-5 w-5 text-espresso" />
                </div>
                <p className="mt-3 font-serif text-3xl font-bold text-espresso">
                  {inStockCount}/{products.length}
                </p>
                <p className="mt-1 font-sans text-xs text-espresso-soft">
                  Products currently in stock
                </p>
              </div>

              <div className="rounded-3xl border border-border-subtle bg-surface p-6 shadow-card">
                <div className="flex items-center justify-between">
                  <p className="font-sans text-xs font-semibold uppercase tracking-wider text-espresso-soft">
                    Customer Inbox
                  </p>
                  <Mail className="h-5 w-5 text-red" />
                </div>
                <p className="mt-3 font-serif text-3xl font-bold text-espresso">
                  {unreadCount}
                </p>
                <p className="mt-1 font-sans text-xs text-espresso-soft">
                  Unread enquiries ({messages.length} total)
                </p>
              </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-12">
              <div className="rounded-3xl border border-border-subtle bg-surface p-6 shadow-card lg:col-span-5">
                <h2 className="font-serif text-xl font-semibold text-espresso">
                  Catalog by Category
                </h2>
                <p className="mt-1 font-sans text-xs text-espresso-soft">
                  Distribution across ZESTORA&apos;s four collections
                </p>
                <div className="mt-6 space-y-4">
                  {HOME_CATEGORIES.map((cat) => {
                    const count = products.filter(
                      (p) => p.category === cat.slug
                    ).length;
                    const pct =
                      products.length > 0
                        ? Math.round((count / products.length) * 100)
                        : 0;
                    return (
                      <div key={cat.slug} className="space-y-1.5">
                        <div className="flex items-center justify-between font-sans text-sm">
                          <span className="font-medium text-espresso">
                            {cat.name}
                          </span>
                          <span className="text-xs text-espresso-soft">
                            {count} items ({pct}%)
                          </span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-cream-deep">
                          <div
                            className="h-full rounded-full bg-orange"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-3xl border border-border-subtle bg-surface p-6 shadow-card lg:col-span-7">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="font-serif text-xl font-semibold text-espresso">
                      Recent Orders
                    </h2>
                    <p className="mt-1 font-sans text-xs text-espresso-soft">
                      Latest simulated &amp; checkout orders
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab("orders")}
                    className="font-sans text-xs font-semibold text-red hover:underline cursor-pointer"
                  >
                    Manage All
                  </button>
                </div>

                <div className="mt-5 divide-y divide-border-subtle">
                  {orders.slice(0, 4).map((order) => (
                    <div
                      key={order.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                    >
                      <div>
                        <p className="font-sans text-sm font-semibold text-espresso">
                          {order.id} · {order.customerName}
                        </p>
                        <p className="font-sans text-xs text-espresso-soft">
                          {order.city}, {order.state} ·{" "}
                          {order.items.reduce((s, i) => s + i.quantity, 0)}{" "}
                          items
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge tone={ORDER_STATUS_TONE[order.status]}>
                          {order.status}
                        </Badge>
                        <span className="font-sans text-sm font-semibold text-espresso">
                          {formatPrice(order.total)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS TAB */}
        {activeTab === "products" && (
          <div className="space-y-6">
            <div className="flex flex-col gap-4 rounded-3xl border border-border-subtle bg-surface p-5 shadow-card lg:flex-row lg:items-center lg:justify-between">
              <div className="relative flex-1 lg:max-w-sm">
                <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso-soft" />
                <input
                  type="search"
                  value={productQuery}
                  onChange={(e) => setProductQuery(e.target.value)}
                  placeholder="Search by product name or SKU..."
                  className="h-10 w-full rounded-full border border-border-subtle bg-cream pl-10 pr-4 font-sans text-sm text-espresso placeholder:text-espresso-soft/60 focus:border-espresso focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setCategoryFilter("all")}
                  className={`rounded-full px-3.5 py-1.5 font-sans text-xs font-semibold cursor-pointer ${
                    categoryFilter === "all"
                      ? "bg-espresso text-cream"
                      : "border border-border-subtle bg-cream text-espresso"
                  }`}
                >
                  All ({products.length})
                </button>
                {HOME_CATEGORIES.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => setCategoryFilter(cat.slug)}
                    className={`rounded-full px-3.5 py-1.5 font-sans text-xs font-semibold cursor-pointer ${
                      categoryFilter === cat.slug
                        ? "bg-espresso text-cream"
                        : "border border-border-subtle bg-cream text-espresso"
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-border-subtle bg-surface shadow-card">
              <div className="overflow-x-auto">
                <table className="w-full text-left font-sans text-sm">
                  <thead className="border-b border-border-subtle bg-cream-deep/40 text-xs uppercase tracking-wider text-espresso-soft">
                    <tr>
                      <th className="px-5 py-4">Product</th>
                      <th className="px-4 py-4">SKU</th>
                      <th className="px-4 py-4">Category</th>
                      <th className="px-4 py-4">Price</th>
                      <th className="px-4 py-4">Stock</th>
                      <th className="px-5 py-4 text-right">Page</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-subtle">
                    {filteredProducts.map((product) => (
                      <tr
                        key={product.id}
                        className="transition-colors hover:bg-cream/50"
                      >
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3.5">
                            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-cream-deep">
                              <Image
                                src={product.images[0]}
                                alt={product.name}
                                fill
                                sizes="48px"
                                className="object-cover"
                              />
                            </div>
                            <div>
                              <p className="font-serif text-base font-semibold text-espresso">
                                {product.name}
                              </p>
                              <p className="text-xs text-espresso-soft">
                                {product.weightOrVolume}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3.5 text-xs font-medium text-espresso-soft">
                          {product.sku}
                        </td>
                        <td className="px-4 py-3.5">
                          <Badge tone="cream">{product.categoryName}</Badge>
                        </td>
                        <td className="px-4 py-3.5">
                          {editingPriceId === product.id ? (
                            <div className="flex items-center gap-1.5">
                              <input
                                type="number"
                                min={1}
                                value={priceDraft}
                                onChange={(e) => setPriceDraft(e.target.value)}
                                className="w-20 rounded-lg border border-espresso bg-cream px-2 py-1 text-xs font-semibold text-espresso focus:outline-none"
                              />
                              <button
                                type="button"
                                onClick={() => saveEditPrice(product.id)}
                                className="rounded-lg bg-espresso px-2 py-1 text-xs font-semibold text-cream cursor-pointer"
                              >
                                Save
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                startEditPrice(product.id, product.price)
                              }
                              title="Click to edit demo price"
                              className="font-semibold text-espresso underline decoration-dotted underline-offset-4 hover:text-red cursor-pointer"
                            >
                              {formatPrice(product.price)}
                            </button>
                          )}
                        </td>
                        <td className="px-4 py-3.5">
                          <button
                            type="button"
                            onClick={() => toggleProductStock(product.id)}
                            className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                              product.inStock
                                ? "bg-green/15 text-green hover:bg-green/25"
                                : "bg-red/15 text-red hover:bg-red/25"
                            }`}
                          >
                            {product.inStock ? "In Stock" : "Out of Stock"}
                          </button>
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <Link
                            href={`/product/${product.slug}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-espresso hover:text-red"
                          >
                            View
                            <ExternalLink className="h-3.5 w-3.5" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ORDERS TAB */}
        {activeTab === "orders" && (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="rounded-3xl border border-border-subtle bg-surface p-6 shadow-card"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border-subtle pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="font-serif text-xl font-semibold text-espresso">
                        {order.id}
                      </h3>
                      <Badge tone={ORDER_STATUS_TONE[order.status]}>
                        {order.status}
                      </Badge>
                    </div>
                    <p className="mt-1 font-sans text-sm text-espresso-soft">
                      {order.customerName} · {order.email} · {order.phone}
                    </p>
                    <p className="font-sans text-xs text-espresso-soft">
                      {order.city}, {order.state}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <label
                      htmlFor={`status-${order.id}`}
                      className="font-sans text-xs font-semibold uppercase tracking-wider text-espresso-soft"
                    >
                      Status
                    </label>
                    <select
                      id={`status-${order.id}`}
                      value={order.status}
                      onChange={(e) =>
                        updateOrderStatus(
                          order.id,
                          e.target.value as OrderStatus
                        )
                      }
                      className="rounded-full border border-border-subtle bg-cream px-3.5 py-1.5 font-sans text-xs font-semibold text-espresso focus:border-espresso focus:outline-none cursor-pointer"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Packed">Packed</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
                  <ul className="space-y-1 font-sans text-sm text-espresso">
                    {order.items.map((item, idx) => (
                      <li key={idx}>
                        {item.quantity} × {item.name}{" "}
                        <span className="text-espresso-soft">
                          ({formatPrice(item.price * item.quantity)})
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="text-right font-sans">
                    <p className="text-xs text-espresso-soft">
                      Shipping:{" "}
                      {order.shippingFee === 0
                        ? "Free"
                        : formatPrice(order.shippingFee)}
                    </p>
                    <p className="font-serif text-xl font-bold text-espresso">
                      {formatPrice(order.total)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* MESSAGES TAB */}
        {activeTab === "messages" && (
          <div className="space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className="rounded-3xl border border-border-subtle bg-surface p-6 shadow-card"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-serif text-lg font-semibold text-espresso">
                        {msg.name}
                      </h3>
                      <Badge
                        tone={msg.status === "Unread" ? "orange" : "green"}
                      >
                        {msg.status}
                      </Badge>
                      <Badge tone="cream">{msg.subject}</Badge>
                    </div>
                    <p className="font-sans text-xs text-espresso-soft">
                      {msg.email}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      updateMessageStatus(
                        msg.id,
                        (msg.status === "Unread"
                          ? "Replied"
                          : "Unread") as MessageStatus
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-cream px-3.5 py-1.5 font-sans text-xs font-semibold text-espresso transition-colors hover:bg-cream-deep cursor-pointer"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-green" />
                    {msg.status === "Unread"
                      ? "Mark as Replied"
                      : "Mark Unread"}
                  </button>
                </div>

                <p className="mt-4 rounded-2xl bg-cream/70 p-4 font-sans text-sm leading-relaxed text-espresso">
                  {msg.message}
                </p>
              </div>
            ))}
          </div>
        )}
      </Container>
    </main>
  );
}

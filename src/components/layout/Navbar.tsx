"use client";

import { ChevronDown, Menu, Search, ShoppingBag, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { useCartStore } from "@/lib/cart";
import { HOME_CATEGORIES } from "@/lib/home-data";

const navLinks = [
  { label: "Shop All", href: "/shop" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const items = useCartStore((state) => state.items);
  const openCart = useCartStore((state) => state.openCart);
  const shouldReduceMotion = useReducedMotion();

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-cream/90 backdrop-blur-md">
      <Container>
        <div className="flex h-18 items-center justify-between gap-4 sm:h-20">
          {/* Mobile Menu Trigger */}
          <div className="flex items-center lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="rounded-full p-2 text-espresso transition-colors hover:bg-cream-deep cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>

          {/* Left Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            <Link
              href="/shop"
              className="font-sans text-sm font-medium text-espresso transition-colors hover:text-red"
            >
              Shop All
            </Link>

            {/* Categories Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setCategoriesOpen(true)}
              onMouseLeave={() => setCategoriesOpen(false)}
            >
              <button
                type="button"
                onClick={() => setCategoriesOpen((prev) => !prev)}
                aria-expanded={categoriesOpen}
                className="inline-flex items-center gap-1 font-sans text-sm font-medium text-espresso transition-colors hover:text-red cursor-pointer"
              >
                Categories
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    categoriesOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {categoriesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.18 }}
                    className="absolute left-0 top-full pt-3"
                  >
                    <div className="w-64 rounded-2xl border border-border-subtle bg-surface p-2 shadow-card-hover">
                      {HOME_CATEGORIES.map((cat) => (
                        <Link
                          key={cat.slug}
                          href={`/shop/${cat.slug}`}
                          onClick={() => setCategoriesOpen(false)}
                          className="block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-cream-deep/60"
                        >
                          <p className="font-serif text-sm font-semibold text-espresso">
                            {cat.name}
                          </p>
                          <p className="font-sans text-xs text-espresso-soft">
                            {cat.tagline}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/about"
              className="font-sans text-sm font-medium text-espresso transition-colors hover:text-red"
            >
              Our Story
            </Link>
          </nav>

          {/* Center Brand Wordmark */}
          <Link
            href="/"
            className="group flex items-center gap-2 text-center"
            aria-label="ZESTORA Home"
          >
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-orange transition-transform duration-300 group-hover:scale-125" />
            <span className="font-serif text-2xl font-bold tracking-[0.14em] text-espresso sm:text-[1.75rem]">
              ZESTORA
            </span>
          </Link>

          {/* Right Desktop Nav + Actions */}
          <div className="flex items-center gap-2 sm:gap-5">
            <div className="hidden items-center gap-7 lg:flex">
              <Link
                href="/blog"
                className="font-sans text-sm font-medium text-espresso transition-colors hover:text-red"
              >
                Journal
              </Link>
              <Link
                href="/contact"
                className="font-sans text-sm font-medium text-espresso transition-colors hover:text-red"
              >
                Contact
              </Link>
            </div>

            <Link
              href="/shop?focus=search"
              aria-label="Search products"
              className="rounded-full p-2 text-espresso transition-colors hover:bg-cream-deep"
            >
              <Search className="h-5 w-5" />
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Open shopping bag with ${totalItems} items`}
              className="relative inline-flex items-center gap-2 rounded-full border border-espresso/15 bg-surface px-3.5 py-2 font-sans text-sm font-medium text-espresso transition-all hover:border-espresso hover:bg-cream-deep cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Bag</span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-orange px-1.5 text-[11px] font-semibold text-espresso">
                {totalItems}
              </span>
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
            className="overflow-hidden border-t border-border-subtle bg-surface lg:hidden"
          >
            <Container className="py-5 space-y-5">
              <div className="space-y-1">
                <p className="px-3 font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-espresso-soft">
                  Shop Categories
                </p>
                <div className="grid grid-cols-2 gap-2 pt-1">
                  {HOME_CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/shop/${cat.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-xl border border-border-subtle bg-cream px-3.5 py-2.5 font-serif text-sm font-semibold text-espresso transition-colors hover:bg-cream-deep"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>

              <nav
                aria-label="Mobile navigation"
                className="flex flex-col space-y-1 border-t border-border-subtle pt-4"
              >
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-3 py-2.5 font-sans text-base font-medium text-espresso transition-colors hover:bg-cream-deep/60"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

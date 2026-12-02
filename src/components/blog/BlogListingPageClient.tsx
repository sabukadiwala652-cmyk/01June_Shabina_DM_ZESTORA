"use client";

import { ArrowRight, Calendar } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { ALL_BLOG_POSTS } from "@/lib/blog-data";

export function BlogListingPageClient() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(ALL_BLOG_POSTS.map((p) => p.category)))],
    []
  );

  const visiblePosts =
    activeCategory === "All"
      ? ALL_BLOG_POSTS
      : ALL_BLOG_POSTS.filter((p) => p.category === activeCategory);

  return (
    <main className="flex-1 bg-cream">
      {/* Header */}
      <section className="border-b border-border-subtle bg-cream-deep/45 py-12 sm:py-16">
        <Container className="space-y-4">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-red">
            The Zestora Journal
          </p>
          <h1 className="font-serif text-4xl font-semibold tracking-tight text-espresso sm:text-5xl">
            Stories, pairings &amp; bright snack ideas
          </h1>
          <p className="max-w-2xl font-sans text-base leading-relaxed text-espresso-soft sm:text-lg">
            Editorial notes from our kitchen studio on fruit craft, chocolate
            pairings, and seasonal drinks.
          </p>

          <div className="flex flex-wrap gap-2 pt-3">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-1.5 font-sans text-xs font-semibold transition-all cursor-pointer sm:text-sm ${
                  activeCategory === cat
                    ? "bg-espresso text-cream shadow-button"
                    : "border border-espresso/20 bg-surface text-espresso hover:border-espresso"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Container>
      </section>

      {/* Posts Grid */}
      <section className="section-padding">
        <Container>
          <div className="grid gap-8 md:grid-cols-3">
            {visiblePosts.map((post, idx) => (
              <AnimatedSection key={post.slug} delay={idx * 0.06}>
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border-subtle bg-surface shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="relative aspect-[16/10] overflow-hidden bg-cream-deep"
                  >
                    <Image
                      src={post.featuredImage}
                      alt={`${post.title} — ${post.category} article cover`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between space-y-4 p-6">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <Badge tone="green">{post.category}</Badge>
                        <span className="inline-flex items-center gap-1 font-sans text-xs text-espresso-soft">
                          <Calendar className="h-3.5 w-3.5" />
                          {post.readTime}
                        </span>
                      </div>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="block font-serif text-2xl font-semibold leading-snug text-espresso transition-colors hover:text-red"
                      >
                        {post.title}
                      </Link>
                      <p className="font-sans text-sm leading-relaxed text-espresso-soft">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-border-subtle pt-4">
                      <span className="font-sans text-xs text-espresso-soft">
                        {post.publishedAt}
                      </span>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-espresso group-hover:text-red"
                      >
                        Read Article
                        <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </article>
              </AnimatedSection>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}

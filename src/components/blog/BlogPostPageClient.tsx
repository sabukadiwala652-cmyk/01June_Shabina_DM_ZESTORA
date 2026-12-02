"use client";

import { ArrowLeft, Calendar, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import type { BlogPost } from "@/types/blog";

interface BlogPostPageClientProps {
  post: BlogPost;
  related: BlogPost[];
}

export function BlogPostPageClient({
  post,
  related,
}: BlogPostPageClientProps) {
  return (
    <main className="flex-1 bg-cream">
      <article className="py-10 sm:py-16">
        <Container className="max-w-3xl space-y-8">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-espresso-soft transition-colors hover:text-espresso"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Zestora Journal
          </Link>

          <header className="space-y-5">
            <Badge tone="green">{post.category}</Badge>
            <h1 className="font-serif text-3xl font-semibold tracking-tight text-espresso sm:text-5xl">
              {post.title}
            </h1>
            <p className="font-sans text-lg leading-relaxed text-espresso-soft">
              {post.excerpt}
            </p>
            <div className="flex flex-wrap items-center gap-4 border-y border-border-subtle py-4 font-sans text-xs text-espresso-soft sm:text-sm">
              <span className="font-semibold text-espresso">
                {post.author.name} · {post.author.role}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                {post.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4" />
                {post.readTime}
              </span>
            </div>
          </header>

          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-border-subtle bg-surface shadow-card">
            <Image
              src={post.featuredImage}
              alt={`${post.title} — featured image for ${post.category} article`}
              fill
              priority
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 768px"
              className="object-cover"
            />
          </div>

          <div className="space-y-6 font-sans text-base leading-relaxed text-espresso sm:text-lg">
            {post.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="rounded-3xl border border-border-subtle bg-surface p-6 shadow-card sm:p-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <p className="font-serif text-xl font-semibold text-espresso">
                  Craving something bright?
                </p>
                <p className="font-sans text-sm text-espresso-soft">
                  Explore our full range of fruit snacks, chocolate bites, and
                  coolers.
                </p>
              </div>
              <ButtonLink href="/shop" variant="primary" size="md">
                Shop ZESTORA
              </ButtonLink>
            </div>
          </div>

          {related.length > 0 && (
            <section className="border-t border-border-subtle pt-10">
              <h2 className="mb-6 font-serif text-2xl font-semibold text-espresso">
                More from the Journal
              </h2>
              <div className="grid gap-6 sm:grid-cols-2">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/blog/${item.slug}`}
                    className="group overflow-hidden rounded-2xl border border-border-subtle bg-surface p-4 shadow-card transition-all hover:-translate-y-1 hover:shadow-card-hover"
                  >
                    <p className="font-sans text-xs font-semibold uppercase tracking-wider text-green">
                      {item.category}
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-espresso group-hover:text-red">
                      {item.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 font-sans text-sm text-espresso-soft">
                      {item.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </Container>
      </article>
    </main>
  );
}

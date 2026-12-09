import { ArrowRight, Calendar } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HOME_BLOG_PREVIEWS } from "@/lib/home-data";

export function BlogPreview() {
  return (
    <section className="section-padding bg-surface">
      <Container className="space-y-10 sm:space-y-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="The Zestora Journal"
            title="Stories, pairings & bright snack ideas"
            subtitle="Editorial notes from our kitchen studio on fruit craft, chocolate pairings, and seasonal drinks."
          />
          <ButtonLink href="/blog" variant="outline" size="md">
            Read All Articles
          </ButtonLink>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {HOME_BLOG_PREVIEWS.map((post, idx) => (
            <AnimatedSection key={post.slug} delay={idx * 0.08}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border-subtle bg-cream transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card-hover">
                <Link
                  href={`/blog/${post.slug}`}
                  className="relative block w-full aspect-[16/10] overflow-hidden bg-cream-deep"
                >
                  <Image
                    src={post.featuredImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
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
                      className="block font-serif text-xl font-semibold leading-snug text-espresso transition-colors hover:text-red"
                    >
                      {post.title}
                    </Link>
                    <p className="line-clamp-3 font-sans text-sm leading-relaxed text-espresso-soft">
                      {post.excerpt}
                    </p>
                  </div>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-espresso group-hover:text-red"
                  >
                    Read Article
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            </AnimatedSection>
          ))}
        </div>
      </Container>
    </section>
  );
}

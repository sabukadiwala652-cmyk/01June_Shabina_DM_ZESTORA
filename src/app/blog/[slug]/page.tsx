import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogPostPageClient } from "@/components/blog/BlogPostPageClient";
import { ALL_BLOG_POSTS } from "@/lib/blog-data";

const BASE_URL = "https://zestora-3h3t.onrender.com";

type Params = { slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  return ALL_BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = ALL_BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) return { title: "Post Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: `${post.title} | ZESTORA`,
      description: post.excerpt,
      url: `${BASE_URL}/blog/${post.slug}`,
      images: [{ url: post.featuredImage, alt: post.title }],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const post = ALL_BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) notFound();

  const related = ALL_BLOG_POSTS.filter(
    (p) => p.slug !== slug && p.category === post.category
  ).slice(0, 2);

  const postUrl = `${BASE_URL}/blog/${post.slug}`;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: post.title,
        description: post.excerpt,
        image: `${BASE_URL}${post.featuredImage}`,
        author: {
          "@type": "Organization",
          name: post.author.name,
        },
        publisher: {
          "@type": "Organization",
          name: "ZESTORA",
        },
        mainEntityOfPage: postUrl,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Journal",
            item: `${BASE_URL}/blog`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: postUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <BlogPostPageClient post={post} related={related} />
    </>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogPostPageClient } from "@/components/blog/BlogPostPageClient";
import { ALL_BLOG_POSTS } from "@/lib/blog-data";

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

  return <BlogPostPageClient post={post} related={related} />;
}

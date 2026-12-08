import type { Metadata } from "next";
import { BlogListingPageClient } from "@/components/blog/BlogListingPageClient";

export const metadata: Metadata = {
  title: "Zestora Journal — Fruit Snacking & Drink Guides",
  description:
    "Recipes, snacking ideas, craft stories, and seasonal guides from the ZESTORA kitchen studio.",
  alternates: {
    canonical: "/blog",
  },
};

export default function BlogPage() {
  return <BlogListingPageClient />;
}

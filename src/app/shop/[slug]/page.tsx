import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryPageClient } from "@/components/shop/CategoryPageClient";
import { HOME_CATEGORIES } from "@/lib/home-data";
import type { ProductCategorySlug } from "@/types/product";

type Params = { slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  return HOME_CATEGORIES.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = HOME_CATEGORIES.find((c) => c.slug === slug);
  if (!category) return { title: "Category Not Found" };
  return {
    title: `${category.name} — Shop`,
    description: category.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const category = HOME_CATEGORIES.find((c) => c.slug === slug);
  if (!category) notFound();

  return (
    <CategoryPageClient category={category} slug={slug as ProductCategorySlug} />
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryPageClient } from "@/components/shop/CategoryPageClient";
import { HOME_CATEGORIES } from "@/lib/home-data";
import type { ProductCategorySlug } from "@/types/product";

const BASE_URL = "https://zestora-3h3t.onrender.com";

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
    title: `${category.name} — Shop Online`,
    description: category.description,
    alternates: {
      canonical: `/shop/${category.slug}`,
    },
    openGraph: {
      title: `${category.name} | ZESTORA`,
      description: category.description,
      url: `${BASE_URL}/shop/${category.slug}`,
      images: [{ url: category.image, alt: category.name }],
    },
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

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      { "@type": "ListItem", position: 2, name: "Shop", item: `${BASE_URL}/shop` },
      {
        "@type": "ListItem",
        position: 3,
        name: category.name,
        item: `${BASE_URL}/shop/${category.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <CategoryPageClient category={category} slug={slug as ProductCategorySlug} />
    </>
  );
}

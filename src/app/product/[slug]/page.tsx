import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductPageClient } from "@/components/product/ProductPageClient";
import { ALL_PRODUCTS } from "@/lib/home-data";

const BASE_URL = "https://zestora-3h3t.onrender.com";

type Params = { slug: string };

export async function generateStaticParams(): Promise<Params[]> {
  return ALL_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = ALL_PRODUCTS.find((p) => p.slug === slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: `${product.name} (${product.weightOrVolume}) — ${product.categoryName}`,
    description: product.shortDescription,
    alternates: {
      canonical: `/product/${product.slug}`,
    },
    openGraph: {
      title: `${product.name} | ZESTORA`,
      description: product.shortDescription,
      url: `${BASE_URL}/product/${product.slug}`,
      images: [
        {
          url: product.images[0],
          alt: `${product.name} — ${product.shortDescription}`,
        },
      ],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const product = ALL_PRODUCTS.find((p) => p.slug === slug);
  if (!product) notFound();

  const related = ALL_PRODUCTS.filter((p) =>
    product.relatedSlugs.includes(p.slug)
  ).slice(0, 3);

  const productUrl = `${BASE_URL}/product/${product.slug}`;
  const productJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: product.name,
        description: product.detailedDescription || product.shortDescription,
        sku: product.sku,
        category: product.categoryName,
        image: product.images.map((img) => `${BASE_URL}${img}`),
        brand: {
          "@type": "Brand",
          name: "ZESTORA",
        },
        offers: {
          "@type": "Offer",
          url: productUrl,
          priceCurrency: "INR",
          price: product.price,
          availability: product.inStock
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Shop",
            item: `${BASE_URL}/shop`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: product.categoryName,
            item: `${BASE_URL}/shop/${product.category}`,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: product.name,
            item: productUrl,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <ProductPageClient product={product} related={related} />
    </>
  );
}

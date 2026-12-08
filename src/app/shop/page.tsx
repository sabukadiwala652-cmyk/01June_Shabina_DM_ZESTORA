import type { Metadata } from "next";
import { ShopPageClient } from "@/components/shop/ShopPageClient";

export const metadata: Metadata = {
  title: "Shop All Fruit Snacks, Choco Fruits & Drinks",
  description:
    "Browse all 16 ZESTORA products — chocolate-covered fruits, tropical snacks, sparkling drinks, and artisanal fruit spreads. Free shipping over ₹499.",
  alternates: {
    canonical: "/shop",
  },
};

export default function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  void searchParams;
  return <ShopPageClient />;
}

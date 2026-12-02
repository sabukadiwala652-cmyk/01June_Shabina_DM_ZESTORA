import type { Metadata } from "next";
import { ShopPageClient } from "@/components/shop/ShopPageClient";

export const metadata: Metadata = {
  title: "Shop All Products",
  description:
    "Browse all ZESTORA products — chocolate-covered fruits, tropical snacks, sparkling drinks, and artisanal fruit spreads. Free shipping over ₹499.",
};

export default function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  void searchParams;
  return <ShopPageClient />;
}

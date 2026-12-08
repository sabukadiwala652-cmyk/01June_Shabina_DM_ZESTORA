import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { ShopByCategory } from "@/components/home/ShopByCategory";
import { BestsellerProducts } from "@/components/home/BestsellerProducts";
import { BrandStory } from "@/components/home/BrandStory";
import { PromoBanner } from "@/components/home/PromoBanner";
import { FeaturedCollections } from "@/components/home/FeaturedCollections";
import { Testimonials } from "@/components/home/Testimonials";
import { BlogPreview } from "@/components/home/BlogPreview";
import { HomeFaqSection } from "@/components/home/HomeFaqSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <main className="flex-1">
      <HeroSection />
      <ShopByCategory />
      <BestsellerProducts />
      <BrandStory />
      <PromoBanner />
      <FeaturedCollections />
      <Testimonials />
      <BlogPreview />
      <HomeFaqSection />
      <NewsletterSection />
    </main>
  );
}

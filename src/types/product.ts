export type ProductCategorySlug =
  | "choco-fruits"
  | "fruit-snacks"
  | "zest-drinks"
  | "fruit-spreads";

export interface ProductCategory {
  slug: ProductCategorySlug;
  name: string;
  tagline: string;
  description: string;
  accentColor: "orange" | "green" | "red" | "espresso";
  image: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategorySlug;
  categoryName: string;
  price: number;
  weightOrVolume: string;
  sku: string;
  shortDescription: string;
  detailedDescription: string;
  ingredients: string[];
  allergens: string[];
  inStock: boolean;
  isBestseller?: boolean;
  isFeatured?: boolean;
  badge?: string;
  images: string[];
  relatedSlugs: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

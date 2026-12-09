import type { BlogPost } from "@/types/blog";
import type { Product, ProductCategory } from "@/types/product";

export const HOME_CATEGORIES: ProductCategory[] = [
  {
    slug: "choco-fruits",
    name: "Choco Fruits",
    tagline: "Velvety cacao meets sun-ripened fruit",
    description:
      "Hand-dipped berries and orchard mango coated in rich dark and milk chocolate.",
    accentColor: "espresso",
    image: "/images/categories/choco-fruits.webp",
  },
  {
    slug: "fruit-snacks",
    name: "Fruit Snacks",
    tagline: "Crisp, chewy & naturally vibrant",
    description:
      "Gently dehydrated tropical bites and berry crisps made for anytime munching.",
    accentColor: "orange",
    image: "/images/categories/fruit-snacks.webp",
  },
  {
    slug: "zest-drinks",
    name: "Zest Drinks",
    tagline: "Sparkling fruit refreshment",
    description:
      "Chilled, lightly sparkling Indian fruit coolers crafted for warm afternoons.",
    accentColor: "green",
    image: "/images/categories/zest-drinks.webp",
  },
  {
    slug: "fruit-spreads",
    name: "Fruit Spreads",
    tagline: "Small-batch jars for morning rituals",
    description:
      "Chunky, fruit-forward jams and bright citrus marmalades simmered slowly.",
    accentColor: "red",
    image: "/images/categories/fruit-spreads.webp",
  },
];

export const ALL_PRODUCTS: Product[] = [
  // ── CHOCO FRUITS ──────────────────────────────────────────────
  {
    id: "prod-choco-berry-box",
    slug: "choco-berry-box",
    name: "Choco Berry Box",
    category: "choco-fruits",
    categoryName: "Choco Fruits",
    price: 399,
    weightOrVolume: "180 g",
    sku: "ZST-CF-001",
    shortDescription:
      "Assorted freeze-dried strawberries and berries enrobed in rich 64% dark & silky milk chocolate.",
    detailedDescription:
      "Our signature gifting and indulgence box pairs crisp, tangy berries with slow-tempered chocolate for an effortless sweet-tart crunch.",
    ingredients: ["Strawberries", "Dark Chocolate", "Milk Chocolate", "Cocoa Butter"],
    allergens: ["Contains Milk", "May contain traces of tree nuts"],
    inStock: true,
    isBestseller: true,
    badge: "Bestseller",
    images: ["/images/products/choco-berry-box.webp"],
    relatedSlugs: ["dark-choco-strawberry", "berry-choco-crunch"],
  },
  {
    id: "prod-dark-choco-strawberry",
    slug: "dark-choco-strawberry",
    name: "Dark Choco Strawberry",
    category: "choco-fruits",
    categoryName: "Choco Fruits",
    price: 349,
    weightOrVolume: "150 g",
    sku: "ZST-CF-002",
    shortDescription:
      "Whole crisp strawberries coated in intense 70% single-origin dark chocolate.",
    detailedDescription:
      "A bold pairing of bright berry acidity and deep roasted cacao notes — perfect with black coffee or red wine.",
    ingredients: ["Freeze-Dried Strawberries", "70% Dark Chocolate", "Cocoa Butter"],
    allergens: ["May contain traces of milk and tree nuts"],
    inStock: true,
    images: ["/images/products/dark-choco-strawberry.webp"],
    relatedSlugs: ["choco-berry-box", "strawberry-bliss-jam"],
  },
  {
    id: "prod-choco-mango-bites",
    slug: "choco-mango-bites",
    name: "Choco Mango Bites",
    category: "choco-fruits",
    categoryName: "Choco Fruits",
    price: 329,
    weightOrVolume: "150 g",
    sku: "ZST-CF-003",
    shortDescription:
      "Chewy sun-dried mango pieces enrobed in smooth milk chocolate for a tropical twist.",
    detailedDescription:
      "Indian Alphonso mango meets silky Belgian-style milk chocolate in this addictive tropical pairing.",
    ingredients: ["Dried Alphonso Mango", "Milk Chocolate", "Cocoa Butter"],
    allergens: ["Contains Milk", "May contain traces of tree nuts"],
    inStock: true,
    badge: "New",
    images: ["/images/products/choco-mango-bites.webp"],
    relatedSlugs: ["golden-mango-bites", "berry-choco-crunch"],
  },
  {
    id: "prod-berry-choco-crunch",
    slug: "berry-choco-crunch",
    name: "Berry Choco Crunch",
    category: "choco-fruits",
    categoryName: "Choco Fruits",
    price: 359,
    weightOrVolume: "160 g",
    sku: "ZST-CF-004",
    shortDescription:
      "Mixed wild berries coated in crunchy dark chocolate with a crispy cereal centre.",
    detailedDescription:
      "Every bite delivers a satisfying triple-texture crunch — freeze-dried berries, roasted cereal, and tempered dark chocolate.",
    ingredients: ["Mixed Berries", "Dark Chocolate", "Puffed Rice", "Cocoa Butter"],
    allergens: ["Contains Gluten", "Contains Milk", "May contain tree nuts"],
    inStock: true,
    images: ["/images/products/berry-choco-crunch.webp"],
    relatedSlugs: ["choco-berry-box", "dark-choco-strawberry"],
  },

  // ── FRUIT SNACKS ──────────────────────────────────────────────
  {
    id: "prod-golden-mango-bites",
    slug: "golden-mango-bites",
    name: "Golden Mango Bites",
    category: "fruit-snacks",
    categoryName: "Fruit Snacks",
    price: 199,
    weightOrVolume: "120 g",
    sku: "ZST-FS-001",
    shortDescription:
      "Chewy, sun-kissed Alphonso mango cubes gently dried to lock in vibrant tropical sweetness.",
    detailedDescription:
      "Crafted from ripe Indian mangoes, sliced and slow-dried in small batches for a satisfyingly chewy desk or travel snack.",
    ingredients: ["Alphonso Mango", "Lime Zest"],
    allergens: ["Packed in a facility that handles tree nuts"],
    inStock: true,
    isBestseller: true,
    badge: "Fan Favourite",
    images: ["/images/products/golden-mango-bites.webp"],
    relatedSlugs: ["tropical-fruit-mix", "mango-splash"],
  },
  {
    id: "prod-tropical-fruit-mix",
    slug: "tropical-fruit-mix",
    name: "Tropical Fruit Mix",
    category: "fruit-snacks",
    categoryName: "Fruit Snacks",
    price: 219,
    weightOrVolume: "130 g",
    sku: "ZST-FS-002",
    shortDescription:
      "A colourful medley of dehydrated mango, pineapple, papaya, and coconut flakes.",
    detailedDescription:
      "Grab-and-go tropical trail mix made without artificial colours or preservatives — just vibrant fruit sunshine in a pouch.",
    ingredients: ["Mango", "Pineapple", "Papaya", "Coconut Flakes"],
    allergens: [],
    inStock: true,
    images: ["/images/products/tropical-fruit-mix.webp"],
    relatedSlugs: ["golden-mango-bites", "pineapple-crunch"],
  },
  {
    id: "prod-strawberry-crisps",
    slug: "strawberry-crisps",
    name: "Strawberry Crisps",
    category: "fruit-snacks",
    categoryName: "Fruit Snacks",
    price: 229,
    weightOrVolume: "80 g",
    sku: "ZST-FS-003",
    shortDescription:
      "Feather-light freeze-dried strawberry slices with concentrated berry tang and crunch.",
    detailedDescription:
      "No added oil — just crisp sliced strawberries ready to snack or sprinkle over breakfast bowls and yogurt.",
    ingredients: ["100% Sliced Strawberries"],
    allergens: [],
    inStock: true,
    images: ["/images/products/strawberry-crisps.webp"],
    relatedSlugs: ["dark-choco-strawberry", "strawberry-bliss-jam"],
  },
  {
    id: "prod-pineapple-crunch",
    slug: "pineapple-crunch",
    name: "Pineapple Crunch",
    category: "fruit-snacks",
    categoryName: "Fruit Snacks",
    price: 179,
    weightOrVolume: "100 g",
    sku: "ZST-FS-004",
    shortDescription:
      "Golden sun-dried pineapple rings with a zesty sweet-tart finish.",
    detailedDescription:
      "Slow-dried golden pineapple rings bursting with bright tropical aroma and natural sweetness.",
    ingredients: ["Pineapple", "Pinch of Sea Salt"],
    allergens: [],
    inStock: true,
    images: ["/images/products/pineapple-crunch.webp"],
    relatedSlugs: ["tropical-fruit-mix", "tropical-cooler"],
  },

  // ── ZEST DRINKS ───────────────────────────────────────────────
  {
    id: "prod-mango-splash",
    slug: "mango-splash",
    name: "Mango Splash",
    category: "zest-drinks",
    categoryName: "Zest Drinks",
    price: 99,
    weightOrVolume: "250 ml",
    sku: "ZST-ZD-001",
    shortDescription:
      "Chilled Alphonso mango refresher lifted with a crisp splash of lime.",
    detailedDescription:
      "Smooth, golden mango nectar balanced with bright citrus zest for sunny afternoons. Best served ice-cold.",
    ingredients: ["Water", "Mango Puree", "Lime Juice", "Cane Sugar"],
    allergens: [],
    inStock: true,
    images: ["/images/products/mango-splash.webp"],
    relatedSlugs: ["orange-burst", "tropical-cooler"],
  },
  {
    id: "prod-orange-burst",
    slug: "orange-burst",
    name: "Orange Burst",
    category: "zest-drinks",
    categoryName: "Zest Drinks",
    price: 89,
    weightOrVolume: "250 ml",
    sku: "ZST-ZD-002",
    shortDescription:
      "Sparkling Nagpur-style sweet orange cooler with bright peel aroma.",
    detailedDescription:
      "Crisp, effervescent citrus refreshment made with Nagpur orange juice. Served best straight from the fridge.",
    ingredients: ["Sparkling Water", "Orange Juice", "Natural Citrus Oil"],
    allergens: [],
    inStock: true,
    images: ["/images/products/orange-burst.webp"],
    relatedSlugs: ["mango-splash", "citrus-marmalade"],
  },
  {
    id: "prod-berry-fizz",
    slug: "berry-fizz",
    name: "Berry Fizz",
    category: "zest-drinks",
    categoryName: "Zest Drinks",
    price: 119,
    weightOrVolume: "250 ml",
    sku: "ZST-ZD-003",
    shortDescription:
      "Sparkling crushed-berry cooler with a crisp botanical finish and zero heaviness.",
    detailedDescription:
      "Bright raspberry, blueberry, and a hint of mint fizzed to perfection. Best served chilled over ice.",
    ingredients: ["Sparkling Water", "Mixed Berry Puree", "Cane Sugar", "Mint Extract"],
    allergens: [],
    inStock: true,
    isBestseller: true,
    badge: "Chilled Pick",
    images: ["/images/products/berry-fizz.webp"],
    relatedSlugs: ["tropical-cooler", "mixed-berry-spread"],
  },
  {
    id: "prod-tropical-cooler",
    slug: "tropical-cooler",
    name: "Tropical Cooler",
    category: "zest-drinks",
    categoryName: "Zest Drinks",
    price: 109,
    weightOrVolume: "250 ml",
    sku: "ZST-ZD-004",
    shortDescription:
      "Lightly sparkling pineapple, passionfruit, and lime cooler in a glass bottle.",
    detailedDescription:
      "A lively tropical blend crafted for warm Indian evenings and weekend picnics. Naturally flavoured, no artificial colours.",
    ingredients: ["Sparkling Water", "Pineapple Juice", "Passionfruit", "Lime"],
    allergens: [],
    inStock: true,
    images: ["/images/products/tropical-cooler.webp"],
    relatedSlugs: ["mango-splash", "berry-fizz"],
  },

  // ── FRUIT SPREADS ─────────────────────────────────────────────
  {
    id: "prod-strawberry-bliss-jam",
    slug: "strawberry-bliss-jam",
    name: "Strawberry Bliss Jam",
    category: "fruit-spreads",
    categoryName: "Fruit Spreads",
    price: 249,
    weightOrVolume: "220 g",
    sku: "ZST-SP-001",
    shortDescription:
      "Chunky Mahabaleshwar-inspired strawberry preserve simmered in small batches with lemon zest.",
    detailedDescription:
      "Spread generously over warm sourdough, swirl into yogurt bowls, or pair with cheese boards. No artificial pectin.",
    ingredients: ["Strawberries", "Raw Cane Sugar", "Lemon Juice", "Fruit Pectin"],
    allergens: [],
    inStock: true,
    isBestseller: true,
    badge: "Small Batch",
    images: ["/images/products/strawberry-bliss-jam.webp"],
    relatedSlugs: ["mixed-berry-spread", "mango-magic-spread"],
  },
  {
    id: "prod-mango-magic-spread",
    slug: "mango-magic-spread",
    name: "Mango Magic Spread",
    category: "fruit-spreads",
    categoryName: "Fruit Spreads",
    price: 229,
    weightOrVolume: "220 g",
    sku: "ZST-SP-002",
    shortDescription:
      "Silky Alphonso mango preserve with a hint of cardamom — sunshine in a jar.",
    detailedDescription:
      "Slow-cooked in small batches from ripe Indian mangoes with a delicate cardamom whisper. Perfect on warm parathas or croissants.",
    ingredients: ["Alphonso Mango", "Raw Cane Sugar", "Cardamom", "Lemon Juice"],
    allergens: [],
    inStock: true,
    images: ["/images/products/mango-magic-spread.webp"],
    relatedSlugs: ["strawberry-bliss-jam", "mango-splash"],
  },
  {
    id: "prod-mixed-berry-spread",
    slug: "mixed-berry-spread",
    name: "Mixed Berry Spread",
    category: "fruit-spreads",
    categoryName: "Fruit Spreads",
    price: 279,
    weightOrVolume: "220 g",
    sku: "ZST-SP-003",
    shortDescription:
      "Deep ruby preserve bursting with blackberries, blueberries, and raspberries.",
    detailedDescription:
      "Richly fruity and lightly tart — crafted for morning croissants, yogurt parfaits, and cheese boards.",
    ingredients: ["Blackberries", "Blueberries", "Raspberries", "Cane Sugar"],
    allergens: [],
    inStock: true,
    images: ["/images/products/mixed-berry-spread.webp"],
    relatedSlugs: ["strawberry-bliss-jam", "berry-fizz"],
  },
  {
    id: "prod-citrus-marmalade",
    slug: "citrus-marmalade",
    name: "Citrus Marmalade",
    category: "fruit-spreads",
    categoryName: "Fruit Spreads",
    price: 199,
    weightOrVolume: "220 g",
    sku: "ZST-SP-004",
    shortDescription:
      "Bright, bittersweet orange and lime peel marmalade simmered to glossy perfection.",
    detailedDescription:
      "A zesty classic with fine citrus ribbons for crisp buttered toast. No artificial colour or preservatives.",
    ingredients: ["Sweet Oranges", "Lime Peel", "Raw Cane Sugar", "Fruit Pectin"],
    allergens: [],
    inStock: true,
    images: ["/images/products/citrus-marmalade.webp"],
    relatedSlugs: ["orange-burst", "strawberry-bliss-jam"],
  },
];

export const BESTSELLER_PRODUCTS: Product[] = ALL_PRODUCTS.filter(
  (p) => p.isBestseller
);

export interface FeaturedCollection {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  href: string;
  image: string;
  tone: "orange" | "green" | "red";
}

export const FEATURED_COLLECTIONS: FeaturedCollection[] = [
  {
    id: "col-gifting",
    title: "The Zestora Gift Edit",
    subtitle:
      "Thoughtfully packed chocolate fruits, tropical snacks, and spreads ready for birthdays, festive dinners, and thank-you notes.",
    tag: "Curated Gifting",
    href: "/shop/choco-fruits",
    image: "/images/home/gift-collection.webp",
    tone: "orange",
  },
  {
    id: "col-coolers",
    title: "Afternoon Cooler Ritual",
    subtitle:
      "Lightly sparkling mango, orange, and berry refreshments crafted to brighten study breaks and sunny weekends.",
    tag: "Zest Drinks",
    href: "/shop/zest-drinks",
    image: "/images/home/orange-cooler-pexels.webp",
    tone: "green",
  },
];

export interface SampleTestimonial {
  id: string;
  quote: string;
  author: string;
  city: string;
  item: string;
}

export const SAMPLE_TESTIMONIALS: SampleTestimonial[] = [
  {
    id: "t-1",
    quote:
      "The Choco Berry Box disappeared in one evening with friends. Crisp berries under dark chocolate feels so thoughtfully balanced.",
    author: "Ananya K.",
    city: "Bengaluru",
    item: "Choco Berry Box",
  },
  {
    id: "t-2",
    quote:
      "Golden Mango Bites are my go-to desk snack between classes. Bright, chewy, and packed with real mango flavour.",
    author: "Rohan M.",
    city: "Mumbai",
    item: "Golden Mango Bites",
  },
  {
    id: "t-3",
    quote:
      "Paired Berry Fizz and Strawberry Bliss Jam for a Sunday brunch spread — everybody asked where the jars came from.",
    author: "Meera S.",
    city: "New Delhi",
    item: "Strawberry Bliss Jam",
  },
];

export const HOME_BLOG_PREVIEWS: BlogPost[] = [
  {
    slug: "five-creative-ways-to-enjoy-dried-fruits",
    title: "Five Creative Ways to Enjoy Dried Fruits",
    category: "Snacking Ideas",
    publishedAt: "November 14, 2026",
    readTime: "4 min read",
    author: { name: "ZESTORA Editorial", role: "Kitchen Studio" },
    excerpt:
      "From crisp yogurt parfaits to spiced trail mixes, discover playful everyday ways to bring dried mango and berry crisps to your table.",
    featuredImage: "/images/blog/dried-fruits-guide.webp",
    content: [],
    relatedSlugs: [],
  },
  {
    slug: "the-art-of-pairing-chocolate-and-fruits",
    title: "The Art of Pairing Chocolate and Fruits",
    category: "Craft & Flavour",
    publishedAt: "November 08, 2026",
    readTime: "5 min read",
    author: { name: "ZESTORA Editorial", role: "Kitchen Studio" },
    excerpt:
      "Why bright acidity from strawberries and tropical mango makes dark and milk cacao sing — plus tips for building a tasting platter.",
    featuredImage: "/images/blog/chocolate-fruit-pairing.webp",
    content: [],
    relatedSlugs: [],
  },
  {
    slug: "refreshing-fruit-drinks-for-summer",
    title: "Refreshing Fruit Drinks for Summer",
    category: "Beverages",
    publishedAt: "October 29, 2026",
    readTime: "3 min read",
    author: { name: "ZESTORA Editorial", role: "Kitchen Studio" },
    excerpt:
      "Chilled glassware, citrus wheels, and sparkling berry coolers: simple hosting ideas for warm Indian afternoons.",
    featuredImage: "/images/blog/summer-fruit-drinks.webp",
    content: [],
    relatedSlugs: [],
  },
];

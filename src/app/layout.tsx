import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import Script from "next/script";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://zestora-3h3t.onrender.com"),
  title: {
    default: "ZESTORA — Fruit Snacks, Choco Fruits & Drinks | India",
    template: "%s | ZESTORA",
  },
  description:
    "Shop ZESTORA fruit snacks, choco berry box, golden mango bites, sparkling zest drinks, and small-batch fruit spreads crafted in India.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://zestora-3h3t.onrender.com",
    siteName: "ZESTORA",
    title: "ZESTORA — Fruit Snacks, Choco Fruits & Drinks | India",
    description:
      "Shop ZESTORA fruit snacks, choco berry box, golden mango bites, sparkling zest drinks, and small-batch fruit spreads crafted in India.",
    images: [
      {
        url: "/images/hero/zestora-hero.webp",
        width: 1280,
        height: 1024,
        alt: "ZESTORA small-batch Indian fruit treats",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ZESTORA — Fruit Snacks, Choco Fruits & Drinks | India",
    description:
      "Shop ZESTORA fruit snacks, choco berry box, golden mango bites, sparkling zest drinks, and small-batch fruit spreads crafted in India.",
    images: ["/images/hero/zestora-hero.webp"],
  },
};

const SITE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://zestora-3h3t.onrender.com/#website",
      url: "https://zestora-3h3t.onrender.com",
      name: "ZESTORA",
      description:
        "Contemporary Indian fruit-inspired snacks, chocolate-covered fruits, sparkling drinks, and small-batch spreads.",
    },
    {
      "@type": ["OnlineStore", "LocalBusiness", "Organization"],
      "@id": "https://zestora-3h3t.onrender.com/#business",
      name: "ZESTORA",
      url: "https://zestora-3h3t.onrender.com",
      logo: "https://zestora-3h3t.onrender.com/images/hero/zestora-hero.webp",
      image: "https://zestora-3h3t.onrender.com/images/hero/zestora-hero.webp",
      telephone: "+91 63592 70904",
      email: "shabinakadiwalaa652@gmail.com",
      priceRange: "₹89 - ₹399",
      address: {
        "@type": "PostalAddress",
        streetAddress: "150 Feet Ring Road",
        addressLocality: "Rajkot",
        addressRegion: "Gujarat",
        postalCode: "360005",
        addressCountry: "IN",
      },
      sameAs: [
        "https://www.instagram.com/shabina_kadiwalaa/",
        "https://www.facebook.com/profile.php?id=61597172486777",
        "https://share.google/E0jxumZKA3wOqOIVm",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${dmSans.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-cream text-espresso font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_JSON_LD) }}
        />
        <Script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-T7R5R6G4"
          strategy="afterInteractive"
        />
        <Script id="gtm-gtag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`}
        </Script>
        <AnnouncementBar />
        <Navbar />
        <CartDrawer />
        {children}
        <Footer />
      </body>
    </html>
  );
}

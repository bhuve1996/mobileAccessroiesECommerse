import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/layout/header";
import { BottomNav } from "@/components/layout/bottom-nav";
import { Footer } from "@/components/layout/footer";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { SocialShareWidget } from "@/components/common/social-share-widget";
import { CartToast } from "@/components/common/toast";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#090d16" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://sastacover.com"
  ),
  title: {
    default: "SastaCover | Best Cases, Screen Protectors & Fast Chargers",
    template: "%s | SastaCover",
  },
  description:
    "Shop premium drop-tested phone cases, 9H tempered glass, 65W GaN chargers and MagSafe accessories for iPhone, Samsung, OnePlus & more across India with Free Delivery & COD.",
  keywords: [
    "mobile accessories India",
    "iPhone 16 cases",
    "Samsung S24 Ultra tempered glass",
    "65W GaN charger India",
    "MagSafe car mount",
    "OnePlus 12 covers",
    "Cash on delivery phone accessories",
  ],
  authors: [{ name: "SastaCover" }],
  creator: "SastaCover",
  publisher: "SastaCover",
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://sastacover.com",
    siteName: "SastaCover",
    title: "SastaCover | Style & Armour for Your Phone",
    description:
      "Engineered mobile accessories with 10ft drop protection, 9H privacy tempered glass & 65W GaN fast chargers with pan-India Cash on Delivery.",
    images: [
      {
        url: "/images/homepage-banner.jpg",
        width: 1200,
        height: 630,
        alt: "SastaCover - Mobile Accessories Store",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SastaCover | Best Mobile Cases, Glass & GaN Chargers",
    description:
      "Drop-tested cases, scratch-free glass guards, and super-fast chargers for Apple, Samsung, OnePlus & more. Free express delivery on orders over ₹500.",
    images: ["/images/homepage-banner.jpg"],
    creator: "@sastacover",
  },
  alternates: {
    canonical: "https://sastacover.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark overflow-x-clip">
      <body
        className={`${inter.className} ${spaceGrotesk.variable} antialiased bg-white dark:bg-[#0a0a0a] text-zinc-950 dark:text-zinc-50 min-h-screen flex flex-col selection:bg-yellow-400 selection:text-black overflow-x-clip w-full max-w-full`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Store",
              name: "SastaCover",
              url: "https://sastacover.com",
              logo: "https://sastacover.com/images/logo.png",
              image: "https://sastacover.com/images/homepage-banner.jpg",
              description:
                "MagSafe Anti-Yellowing cases, 9H Edge-to-Edge screenguards, and custom photo covers across India.",
            }),
          }}
        />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <Header />
          <main className="flex-1 w-full pt-[108px] md:pt-[96px] pb-2 overflow-x-clip">{children}</main>
          <Footer />
          <Suspense fallback={null}>
            <BottomNav />
          </Suspense>
          <CartDrawer />
          <SocialShareWidget />
          <CartToast />
        </ThemeProvider>
      </body>
    </html>
  );
}

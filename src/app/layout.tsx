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
      : "https://www.vmobilecity.com"
  ),
  title: {
    default: "VMobile City | Best Phone Covers, Screenguards & Mobile Accessories",
    template: "%s | VMobile City",
  },
  description:
    "Shop premium MagSafe anti-yellowing covers, 9H tempered glass, wireless audio, watch gear & 65W GaN fast chargers across India at VMobile City.",
  keywords: [
    "VMobile City",
    "vmobilecity",
    "mobile accessories India",
    "iPhone 17 Pro MagSafe case",
    "Samsung S25 Ultra tempered glass",
    "65W GaN charger India",
    "custom phone covers",
  ],
  authors: [{ name: "VMobile City" }],
  creator: "VMobile City",
  publisher: "VMobile City",
  manifest: "/site.webmanifest",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.vmobilecity.com",
    siteName: "VMobile City",
    title: "VMobile City | Style & Armour for Your Phone",
    description:
      "MagSafe anti-yellowing covers, 9H privacy tempered glass, wireless audio & 65W GaN chargers with Pan-India express delivery.",
    images: [
      {
        url: "/images/homepage-banner.jpg",
        width: 1200,
        height: 630,
        alt: "VMobile City - Mobile Accessories Store",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VMobile City | Best Mobile Cases, Glass & Accessories",
    description:
      "Drop-tested cases, scratch-free screenguards, wireless audio & fast chargers for Apple, Samsung, OnePlus & more.",
    images: ["/images/homepage-banner.jpg"],
    creator: "@vmobilecity",
  },
  alternates: {
    canonical: "https://www.vmobilecity.com",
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
              name: "VMobile City",
              url: "https://www.vmobilecity.com",
              logo: "https://www.vmobilecity.com/images/logo.svg",
              image: "https://www.vmobilecity.com/images/homepage-banner.jpg",
              telephone: "+91-8586037909",
              sameAs: [
                "https://www.instagram.com/vmobilecity?jplx=MXJvc2ZxcmJmNzIxaw==",
                "https://youtube.com/@vmobilecity?si=jMd3KIYwaObf4e7C",
              ],
              description:
                "MagSafe Anti-Yellowing cases, 9H Edge-to-Edge screenguards, wireless audio, and custom phone covers across India.",
            }),
          }}
        />
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-[4px] focus:bg-yellow-400 focus:text-black focus:font-black focus:text-xs focus:shadow-2xl"
          >
            Skip to main content
          </a>
          <Header />
          <main id="main-content" tabIndex={-1} className="flex-1 w-full pt-[134px] md:pt-[126px] pb-2 overflow-x-clip focus:outline-none">
            {children}
          </main>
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

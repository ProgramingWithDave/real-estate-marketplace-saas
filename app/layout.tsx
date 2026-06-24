import type { Metadata, Viewport } from "next";
import {  Geist_Mono, Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ClerkProvider } from "@clerk/nextjs";
import { SanityLive } from "@/sanity/lib/live";
import { Toaster } from "sonner";

// Body font - highly readable
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Heading font - modern, friendly geometric
const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

// Mono font for code
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Plaza Real Estate | Find Your Dream Property",
    template: "%s | Plaza Real Estate",
  },
  description:
    "Discover and list premium real estate properties. Plaza Real Estate helps you find your perfect home, investment property, or commercial space.",
  keywords: [
    "Plaza Real Estate",
    "real estate marketplace",
    "houses for sale",
    "property listings",
    "buy property",
    "sell property",
    "homes for sale",
    "apartments for rent",
    "condos",
    "commercial real estate",
    "investment properties",
    "property search",
    "real estate listings",
    "find homes",
    "list property",
    "houses",
    "apartments",
  ],
  authors: [{ name: "Plaza Real Estate" }],
  creator: "Programming with Dave",
  openGraph: {
    title: "Plaza Real Estate | Find Your Dream Property",
    description:
      "Discover and list premium real estate properties. Plaza Real Estate helps you find your perfect home, investment property, or commercial space.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// for light and dark mode
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FBF9F6" },
    { media: "(prefers-color-scheme: dark)", color: "#2D2824" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <head>
          {/* Preconnect to external domains for performance */}
          <link rel="preconnect" href="https://cdn.sanity.io" />
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link
            rel="preconnect"
            href="https://fonts.gstatic.com"
            crossOrigin="anonymous"
          />
        </head>
        <body
            className={`${inter.variable} ${plusJakarta.variable} ${geistMono.variable} font-body antialiased`}
        >
          {children}
          <Toaster />
          <SanityLive />
        </body>
      </html>
    </ClerkProvider>
  );
}

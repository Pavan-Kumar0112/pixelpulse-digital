import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Apex Marketing Agency | Strategy, Visibility & Growth",
  description: "Apex Marketing Agency helps businesses improve online visibility through SEO, Google Ads, Meta Ads and AI visibility strategies.",
  keywords: [
    "digital marketing agency",
    "SEO agency",
    "Google PPC Ads",
    "Facebook Ads management",
    "Instagram marketing",
    "brand strategy",
    "conversion rate optimization",
    "web design agency",
    "analytics and reporting",
  ],
  authors: [{ name: "Apex Marketing Agency" }],
  creator: "Apex Marketing Agency",
  openGraph: {
    title: "Apex Marketing Agency | Strategy, Visibility & Growth",
    description: "Scale your client acquisition volume and revenue with data-backed search, social, and brand identity strategies.",
    url: "https://apexmarketingagency.in",
    siteName: "Apex Marketing Agency",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Apex Marketing Agency | Strategy, Visibility & Growth",
    description: "Scale your client acquisition volume and revenue with data-backed search, social, and brand identity strategies.",
    creator: "",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

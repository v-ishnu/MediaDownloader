import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { GoogleAdSenseScript } from "@/components/ads/GoogleAdSense";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://mediaflow.local").replace(/\/$/, "");

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "MediaFlow — Online Video Downloader & Media Utility",
  description:
    "Online video downloader for publicly accessible YouTube, Facebook, Instagram, and TikTok videos, Reels, Shorts, photos, thumbnails, and MP3 audio. No account required.",
  openGraph: {
    type: "website",
    title: "MediaFlow — Online Video Downloader & Media Utility",
    description:
      "Inspect and download publicly accessible YouTube, Facebook, Instagram, and TikTok videos, Reels, Shorts, thumbnails, photos, and MP3 audio.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MediaFlow — Online Video Downloader & Media Utility",
    description:
      "Inspect and download publicly accessible YouTube, Facebook, Instagram, and TikTok media.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">
        <GoogleAdSenseScript />
        {children}
      </body>
    </html>
  );
}

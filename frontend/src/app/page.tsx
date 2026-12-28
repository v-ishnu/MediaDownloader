import type { Metadata } from "next";

import { AdSlot } from "@/components/ads/GoogleAdSense";
import { FaqSection } from "@/components/FaqSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroDownloader } from "@/components/HeroDownloader";
import { HowItWorks } from "@/components/HowItWorks";
import { PlatformCards } from "@/components/PlatformCards";
import { JsonLd } from "@/components/seo/JsonLd";
import { AD_SLOTS } from "@/config/ads";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://fastmediadownload.local").replace(/\/$/, "");

export const metadata: Metadata = {
  title: "fastmediadownload — Online Video Downloader (YouTube, Facebook, Instagram, TikTok)",
  description:
    "Use fastmediadownload's free online video downloader to inspect and save publicly accessible videos, Reels, Shorts, photos, thumbnails, and MP3 audio. No account required.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "fastmediadownload",
    url: `${SITE_URL}/`,
    description:
      "Online video and media utility for publicly accessible YouTube, Facebook, Instagram, and TikTok links.",
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--fg)]">
      <JsonLd data={websiteJsonLd} />
      <Header />
      <main className="flex-1">
        <HeroDownloader />
        <AdSlot slot={AD_SLOTS.homepageTop} />
        <PlatformCards />
        <HowItWorks />
        <AdSlot slot={AD_SLOTS.homepageMid} />
        <FeaturesSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}

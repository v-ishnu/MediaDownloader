import { FaqSection } from "@/components/FaqSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { HeroDownloader } from "@/components/HeroDownloader";
import { HowItWorks } from "@/components/HowItWorks";
import { PlatformCards } from "@/components/PlatformCards";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <HeroDownloader />
        <PlatformCards />
        <HowItWorks />
        <FeaturesSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}

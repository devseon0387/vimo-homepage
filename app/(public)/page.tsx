import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import HomePortfolioSection from "@/components/HomePortfolioSection";
import CTASection from "@/components/CTASection";
import { getPortfolioItems } from "@/lib/portfolio";

export const dynamic = "force-dynamic";

export default function Home() {
  const featuredItems = getPortfolioItems().slice(0, 4);

  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <HomePortfolioSection items={featuredItems} />
      <CTASection />
    </>
  );
}

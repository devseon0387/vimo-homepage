import type { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import HomePortfolioSection from "@/components/HomePortfolioSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { getPortfolioItems } from "@/lib/portfolio";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "VideoMoment | 순간을 영상으로, 감동을 현실로",
  description:
    "비디오모먼트는 브랜드의 이야기를 시네마틱 영상으로 만들어 잊을 수 없는 순간을 선사합니다. 광고, 뮤직비디오, 기업홍보 영상 제작.",
};

export default async function Home() {
  const allItems = await getPortfolioItems();
  const featuredItems = allItems.slice(0, 4);

  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <HomePortfolioSection items={featuredItems} />
      <CTASection />
      <Footer />
    </>
  );
}

import type { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import ClientsSection from "@/components/ClientsSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import HomePortfolioSection from "@/components/HomePortfolioSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import { getPortfolioItems } from "@/lib/portfolio";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "VideoMoment | 영상 제작의 모든 순간, 비디오모먼트",
  description:
    "비디오모먼트는 기업홍보, 정보성 콘텐츠, 예능형 콘텐츠, 모션그래픽까지 기획부터 완성까지 함께하는 영상 제작 프로덕션입니다.",
};

export default async function Home() {
  const allItems = await getPortfolioItems();
  const featuredItems = allItems.slice(0, 4);

  return (
    <>
      <HeroSection />
      <AboutSection />
      <ClientsSection />
      <ServicesSection />
      <HomePortfolioSection items={featuredItems} />
      <CTASection />
      <Footer />
    </>
  );
}

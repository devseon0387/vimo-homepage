import { Metadata } from "next";
import PortfolioGrid from "@/components/PortfolioGrid";
import PortfolioPageHeader from "@/components/PortfolioPageHeader";
import Footer from "@/components/Footer";
import { getPortfolioItems, getCategories } from "@/lib/portfolio";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "포트폴리오 | VideoMoment",
  description:
    "비디오모먼트의 포트폴리오를 확인하세요. 기업홍보, 정보성 콘텐츠, 예능형 콘텐츠, 모션그래픽 작품을 만나보세요.",
  openGraph: {
    title: "포트폴리오 | VideoMoment",
    description: "비디오모먼트가 만들어 온 다양한 영상 작품을 카테고리별로 확인해보세요.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "VideoMoment 포트폴리오" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "포트폴리오 | VideoMoment",
    images: ["/og-image.png"],
  },
};

export default async function PortfolioPage() {
  const [items, dbCategories] = await Promise.all([
    getPortfolioItems(),
    getCategories(),
  ]);

  return (
    <>
      <section className="pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24 px-4 relative">
        {/* Background decoration */}
        <div className="absolute top-0 left-0 right-0 h-96 bg-gradient-to-b from-accent/5 to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto relative">
          <PortfolioPageHeader />
          <PortfolioGrid items={items} categories={["전체", ...dbCategories]} />
        </div>
      </section>
      <Footer />
    </>
  );
}

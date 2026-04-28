import { Metadata } from "next";
import PortfolioGrid from "@/components/PortfolioGrid";
import PortfolioPageHeader from "@/components/PortfolioPageHeader";
import Footer from "@/components/Footer";
import { getPortfolioItems, getPortfolioCategories } from "@/lib/portfolio";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "포트폴리오 | VideoMoment",
  description:
    "비디오모먼트의 포트폴리오를 확인하세요. 광고, 뮤직비디오, 기업홍보 등 다양한 영상 작품을 만나보세요.",
};

export default async function PortfolioPage() {
  const [items, dbCategories] = await Promise.all([
    getPortfolioItems(),
    getPortfolioCategories(),
  ]);
  const categories = ["전체", ...dbCategories];

  return (
    <>
      <section className="pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24 px-4 relative">
        {/* Background decoration */}
        <div className="absolute top-0 left-0 right-0 h-96 bg-gradient-to-b from-accent/5 to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto relative">
          <PortfolioPageHeader />
          <PortfolioGrid items={items} categories={categories} />
        </div>
      </section>
      <Footer />
    </>
  );
}

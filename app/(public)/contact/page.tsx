import { Metadata } from "next";
import ContactPageContent from "@/components/ContactPageContent";

export const metadata: Metadata = {
  title: "문의하기 | VideoMoment",
  description:
    "비디오모먼트에 프로젝트를 문의해보세요. 기업홍보, 정보성 콘텐츠, 예능형 콘텐츠, 모션그래픽 제작 상담을 도와드립니다.",
  openGraph: {
    title: "문의하기 | VideoMoment",
    description: "영상 제작 프로젝트를 문의해보세요. 기획부터 완성까지 함께합니다.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "VideoMoment 문의하기" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "문의하기 | VideoMoment",
    images: ["/og-image.png"],
  },
};

export default function ContactPage() {
  return (
    <section className="min-h-[calc(100svh-4rem)] mt-16 flex items-center px-4 py-6 sm:py-10 relative">
      <div className="max-w-6xl mx-auto w-full">
        <ContactPageContent />
      </div>
    </section>
  );
}

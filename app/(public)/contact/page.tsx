import { Metadata } from "next";
import ContactPageContent from "@/components/ContactPageContent";

export const metadata: Metadata = {
  title: "문의하기 | VideoMoment",
  description:
    "비디오모먼트에 프로젝트를 문의해보세요. 광고, 뮤직비디오, 기업홍보 영상 등 다양한 영상 제작 상담을 도와드립니다.",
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

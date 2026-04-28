import type { Metadata } from "next";
import { V2Header } from "@/components/v2/V2Header";
import { V2Hero } from "@/components/v2/V2Hero";

export const metadata: Metadata = {
  title: "v2 · VideoMoment Redesign Lab",
  description: "Lusion-inspired light direction redesign",
  robots: { index: false, follow: false },
};

export default function V2Page() {
  return (
    <div className="min-h-screen bg-[#EDE8F0] text-[#0a0a0a] selection:bg-[#0a0a0a] selection:text-[#EDE8F0]">
      <V2Header />
      <V2Hero />

      {/* 다음 섹션 자리 — 빈 공간으로 페이싱 표현 */}
      <section className="px-6 sm:px-10 lg:px-12 py-24 text-center">
        <span className="text-xs tracking-[0.4em] uppercase text-[#0a0a0a]/30">
          ↓ 다음 섹션은 Brand Statement (작업 예정)
        </span>
      </section>
    </div>
  );
}

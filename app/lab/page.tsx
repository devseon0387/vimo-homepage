import type { Metadata } from "next";
import { UIOverlay } from "@/components/lab/UIOverlay";
import { LabScene } from "@/components/lab/LabScene";
import { SectionText } from "@/components/lab/SectionText";

export const metadata: Metadata = {
  title: "Lab · VideoMoment Cinema",
  description: "Experimental WebGL lab — Active Theory inspired",
  robots: { index: false, follow: false },
};

export default function LabPage() {
  return (
    <main className="min-h-screen bg-[#050507] text-white overflow-hidden relative">
      <LabScene />
      <SectionText />
      <UIOverlay />

      {/* 배경 미세 그레인 (CSS로 추가 텍스처) */}
      <div
        className="pointer-events-none fixed inset-0 z-10 opacity-[0.07] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E\")",
        }}
        aria-hidden
      />
    </main>
  );
}

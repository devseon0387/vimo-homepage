import { CornerMarks } from "./CornerMarks";

export function V2Hero() {
  return (
    <section className="relative px-6 sm:px-10 lg:px-12 pt-8 sm:pt-12 pb-10 sm:pb-14">
      {/* 상단 행: 좌측 라벨 + 우측 거대 태그라인 */}
      <div className="flex items-start justify-between gap-8 mb-12 sm:mb-16 lg:mb-20">
        <div className="hidden md:block pt-2">
          <span className="text-[10px] tracking-[0.3em] text-[#0a0a0a]/40">
            ⟶ 01
          </span>
        </div>

        <h1 className="text-right text-[28px] sm:text-[40px] md:text-[52px] lg:text-[60px] font-bold leading-[1.05] tracking-tight max-w-[820px]">
          순간을 영상으로,
          <br />
          브랜드를 <span className="text-[#F84000]">기억</span>에 남게.
        </h1>
      </div>

      {/* 히어로 콘텐츠 박스 — 어두운 영역에 진짜 영상 들어갈 자리 */}
      <div className="relative">
        <CornerMarks />
        <div className="relative aspect-[16/9] w-full rounded-[28px] bg-[#0a0a0a] overflow-hidden">
          {/* 임시 플레이스홀더: 미세한 그라디언트 + 라벨 */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] via-[#0a0a0a] to-[#0a0a0a]" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-white/50">
            <span className="text-[11px] tracking-[0.4em] uppercase">
              Showreel · placeholder
            </span>
            <span className="text-xs tracking-wider opacity-60">
              실제 비디오모먼트 쇼릴이 들어갈 자리
            </span>
          </div>

          {/* 하단 라벨 (Lusion 스타일) */}
          <div className="absolute bottom-4 left-6 text-white/60 text-[10px] sm:text-xs tracking-[0.3em] uppercase">
            Live · 2026
          </div>
          <div className="absolute bottom-4 right-6 text-white/60 text-[10px] sm:text-xs tracking-[0.3em] uppercase">
            01 / 04
          </div>
        </div>
      </div>

      {/* 하단 SCROLL 인디케이터 */}
      <div className="mt-8 flex items-center justify-center gap-3 text-[#0a0a0a]/50">
        <span className="h-px w-10 bg-current opacity-40" />
        <span className="text-[10px] tracking-[0.4em] uppercase">
          Scroll to explore
        </span>
        <span className="h-px w-10 bg-current opacity-40" />
      </div>
    </section>
  );
}

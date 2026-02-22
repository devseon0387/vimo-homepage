"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

const STATS = [
  { value: "150+", label: "완성 프로젝트" },
  { value: "50+",  label: "브랜드 파트너" },
  { value: "8년",  label: "업계 경력"     },
  { value: "15+",  label: "수상 경력"     },
];

// ── 개별 StatCard: hooks-in-loop 방지를 위해 분리 ──────────
function StatCard({
  scrollYProgress,
  start,
  value,
  label,
}: {
  scrollYProgress: MotionValue<number>;
  start: number;
  value: string;
  label: string;
}) {
  const opacity = useTransform(scrollYProgress, [start, start + 0.13], [0, 1]);
  const y       = useTransform(scrollYProgress, [start, start + 0.13], [48, 0]);

  return (
    <motion.div
      style={{ opacity, y }}
      className="rounded-2xl p-6 border border-white/8 bg-white/[0.03] text-center"
    >
      <p className="text-4xl font-bold text-[#e63946] mb-1">{value}</p>
      <p className="text-[#999999] text-sm">{label}</p>
    </motion.div>
  );
}

// ── 메인 섹션 ───────────────────────────────────────────────
export default function StickyAbout() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // 각 요소 등장 타이밍
  const badgeOpacity = useTransform(scrollYProgress, [0.00, 0.10], [0, 1]);
  const badgeY       = useTransform(scrollYProgress, [0.00, 0.10], [24, 0]);

  const headOpacity  = useTransform(scrollYProgress, [0.08, 0.20], [0, 1]);
  const headY        = useTransform(scrollYProgress, [0.08, 0.20], [40, 0]);

  const descOpacity  = useTransform(scrollYProgress, [0.18, 0.30], [0, 1]);
  const descY        = useTransform(scrollYProgress, [0.18, 0.30], [30, 0]);

  // 섹션 전체 퇴장 페이드
  const exitOpacity  = useTransform(scrollYProgress, [0.84, 1.00], [1, 0]);

  return (
    <div ref={containerRef} style={{ height: "230vh" }}>
      <motion.div
        style={{ opacity: exitOpacity }}
        className="sticky top-0 h-screen flex flex-col items-center justify-center px-4 overflow-hidden bg-[#0a0a0a]"
      >
        {/* 배경 장식 */}
        <div className="pointer-events-none absolute top-1/3 left-1/4 w-96 h-96 rounded-full bg-[#e63946]/5 blur-3xl" />
        <div className="pointer-events-none absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full bg-[#e63946]/3 blur-3xl" />

        <div className="relative max-w-5xl w-full mx-auto text-center">
          {/* Badge */}
          <motion.span
            style={{ opacity: badgeOpacity, y: badgeY }}
            className="inline-block text-[#e63946] text-sm font-semibold uppercase tracking-widest mb-6"
          >
            About Us
          </motion.span>

          {/* Heading */}
          <motion.h2
            style={{ opacity: headOpacity, y: headY }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
          >
            우리는 <span className="text-[#e63946]">비디오모먼트</span>입니다
          </motion.h2>

          {/* Description */}
          <motion.p
            style={{ opacity: descOpacity, y: descY }}
            className="text-[#999999] text-base sm:text-lg max-w-2xl mx-auto mb-10 sm:mb-16 leading-relaxed"
          >
            광고, 뮤직비디오, 기업홍보 영상까지 —<br />
            클라이언트의 이야기를 시네마틱 영상으로 담아냅니다.
          </motion.p>

          {/* 통계 카드 — 하나씩 순서대로 등장 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {STATS.map((stat, i) => (
              <StatCard
                key={stat.label}
                scrollYProgress={scrollYProgress}
                start={0.34 + i * 0.13}
                value={stat.value}
                label={stat.label}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

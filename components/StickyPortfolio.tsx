"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import type { PortfolioItem } from "@/data/portfolio";
import VideoModal from "@/components/VideoModal";

export default function StickyPortfolio({ items }: { items: PortfolioItem[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef     = useRef<HTMLDivElement>(null);
  const [dragRange, setDragRange] = useState(0);
  const [selected, setSelected]   = useState<PortfolioItem | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // 카드 트랙 너비를 마운트 후 측정 → 가로 이동 범위 산출
  useEffect(() => {
    const measure = () => {
      if (trackRef.current) {
        setDragRange(trackRef.current.scrollWidth - window.innerWidth);
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [items]);

  // 스크롤 진행도 → 가로 이동량 (콜백 형태로 최신 dragRange 참조)
  const x = useTransform(scrollYProgress, (v) => {
    const pct = Math.max(0, Math.min(1, (v - 0.06) / 0.88));
    return -pct * dragRange;
  });

  const titleOpacity = useTransform(scrollYProgress, [0, 0.06], [0, 1]);
  const progressW    = useTransform(scrollYProgress, [0.06, 0.94], ["0%", "100%"]);

  return (
    <>
      {/* ── 스크롤 공간 + 스티키 뷰포트 ─────────────────── */}
      <div ref={containerRef} style={{ height: "450vh" }}>
        <div className="sticky top-0 h-screen overflow-hidden bg-[#111111]">

          {/* 상단 구분선 */}
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#e63946]/25 to-transparent" />

          {/* 섹션 제목 */}
          <motion.div
            style={{ opacity: titleOpacity }}
            className="pointer-events-none absolute top-14 inset-x-0 text-center z-10"
          >
            <h2 className="text-3xl sm:text-4xl font-bold">
              대표 <span className="text-[#e63946]">작품</span>
            </h2>
            <p className="text-[#999999] text-sm mt-2">스크롤하여 둘러보세요</p>
          </motion.div>

          {/* 가로 스크롤 트랙 */}
          <div className="absolute inset-0 flex items-center">
            <motion.div
              ref={trackRef}
              style={{ x }}
              className="flex gap-3 sm:gap-5 pl-[5vw] pr-[5vw] sm:pl-[10vw] sm:pr-[10vw]"
            >
              {items.map((item, idx) => (
                <motion.button
                  key={item.id}
                  onClick={() => setSelected(item)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.08, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="group relative flex-shrink-0 rounded-2xl overflow-hidden focus:outline-none"
                  style={{ width: "min(85vw, 780px)", height: "62vh" }}
                >
                  {/* 썸네일 */}
                  {item.thumbnail ? (
                    <Image
                      src={item.thumbnail}
                      alt={item.title}
                      fill
                      draggable={false}
                      sizes="(max-width: 640px) 85vw, min(68vw, 780px)"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  ) : (
                    <div className="w-full h-full bg-white/5 flex items-center justify-center text-[#999999]">
                      이미지 없음
                    </div>
                  )}

                  {/* 그라디언트 오버레이 */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                  {/* 재생 버튼 (hover 시) */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </div>

                  {/* 카드 정보 */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 lg:p-7 text-left">
                    <span className="text-[#e63946] text-xs font-semibold uppercase tracking-widest">
                      {item.category}
                    </span>
                    <h3 className="text-white text-xl font-bold mt-1.5 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-white/55 text-sm mt-1">{item.client}</p>
                  </div>
                </motion.button>
              ))}
            </motion.div>
          </div>

          {/* 하단 진행 바 */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-28 h-[2px] rounded-full bg-white/10 overflow-hidden">
            <motion.div
              style={{ width: progressW }}
              className="h-full bg-[#e63946] rounded-full origin-left"
            />
          </div>

        </div>
      </div>

      {/* 영상 모달 */}
      <VideoModal item={selected} onClose={() => setSelected(null)} />
    </>
  );
}

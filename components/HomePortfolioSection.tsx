"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import type { PortfolioItem } from "@/data/portfolio";
import { getYoutubeThumbnail } from "@/data/portfolio";
import VideoModal from "@/components/VideoModal";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0  },
};

const SPRING = { damping: 20, stiffness: 200, mass: 0.5 };
const MAX_TILT = 10; // 최대 기울기 (deg)

function TiltCard({
  item,
  onSelect,
  delay,
}: {
  item: PortfolioItem;
  onSelect: () => void;
  delay: number;
}) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [canHover, setCanHover] = useState(true);
  const [imgSrc, setImgSrc] = useState(getYoutubeThumbnail(item.youtube_url));
  const handleImgError = useCallback(() => setImgSrc(getYoutubeThumbnail(item.youtube_url, "hq")), [item.youtube_url]);

  useEffect(() => {
    setCanHover(window.matchMedia("(hover: hover)").matches);
  }, []);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateX = useSpring(rawX, SPRING);
  const rotateY = useSpring(rawY, SPRING);

  // hover 시 카드 위쪽 가장자리에 빛 반사 효과
  const glareX = useTransform(rawY, [-MAX_TILT, MAX_TILT], ["0%", "100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!canHover) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width  - 0.5; // -0.5 ~ 0.5
    const py = (e.clientY - rect.top)  / rect.height - 0.5;
    rawX.set(-py * MAX_TILT);
    rawY.set( px * MAX_TILT);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    /* perspective 래퍼 */
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay }}
      style={{ perspective: "900px" }}
    >
      <motion.button
        ref={cardRef}
        onClick={onSelect}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileTap={!canHover ? { scale: 0.98 } : undefined}
        style={{
          rotateX: canHover ? rotateX : 0,
          rotateY: canHover ? rotateY : 0,
          transformStyle: "preserve-3d",
        }}
        className="group relative w-full aspect-video rounded-2xl overflow-hidden text-left focus:outline-none"
      >
        {imgSrc ? (
          <Image
            src={imgSrc}
            alt={item.title}
            onError={handleImgError}
            fill
            draggable={false}
            sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 640px"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="w-full h-full bg-white/5 flex items-center justify-center text-[#888888]">
            이미지 없음
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

        {/* 빛 반사 레이어 */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            background: useTransform(
              glareX,
              (x) => `radial-gradient(ellipse at ${x} 0%, rgba(255,255,255,0.08) 0%, transparent 70%)`
            ),
          }}
        />

        {/* 재생 버튼 */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>

        {/* 카드 정보 */}
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
          <span className="text-[#f94000] text-xs font-semibold uppercase tracking-widest">
            {item.category}
          </span>
          <h3 className="text-white text-xl font-bold mt-1 leading-snug">
            {item.title}
          </h3>
          <p className="text-white/55 text-sm mt-1">{item.client}</p>
        </div>
      </motion.button>
    </motion.div>
  );
}

export default function HomePortfolioSection({ items }: { items: PortfolioItem[] }) {
  const [selected, setSelected] = useState<PortfolioItem | null>(null);

  return (
    <>
      <section className="bg-[#111111] py-16 sm:py-24 lg:py-32 px-4">
        <div className="max-w-5xl mx-auto">

          {/* 섹션 헤딩 */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <span className="text-[#f94000] text-sm font-semibold uppercase tracking-widest mb-4 block">
              Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
              대표 <span className="text-[#f94000]">작품</span>
            </h2>
          </motion.div>

          {/* 2열 그리드 */}
          <div className="grid sm:grid-cols-2 gap-5">
            {items.map((item, i) => (
              <TiltCard
                key={item.id}
                item={item}
                onSelect={() => setSelected(item)}
                delay={(i % 2) * 0.1}
              />
            ))}
          </div>

          {/* 전체 보기 */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center mt-12"
          >
            <Link
              href="/portfolio"
              className="inline-block px-8 py-3.5 border border-white/20 hover:border-[#f94000] hover:text-[#f94000] text-white/70 font-medium rounded-full transition-all duration-300"
            >
              전체 포트폴리오 보기
            </Link>
          </motion.div>

        </div>
      </section>

      <VideoModal
        item={selected}
        items={items}
        onClose={() => setSelected(null)}
        onNavigate={setSelected}
      />
    </>
  );
}

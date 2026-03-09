"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import MagneticButton from "./animations/MagneticButton";

export default function HeroSection() {
  const ref = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // 각 요소가 서로 다른 속도로 위로 이동 → 깊이감
  const line1Y   = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const line2Y   = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const subtextY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const ctaY     = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const opacity  = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center bg-[#0a0a0a] overflow-hidden"
    >
      {/* 배경 레드 광원 */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="w-[min(700px,90vw)] h-[min(400px,60vh)] bg-[#f94000]/10 rounded-full blur-[130px]" />
      </div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 text-center px-4 max-w-4xl mx-auto"
      >
        {/* Heading line 1 */}
        <motion.div style={{ y: line1Y }} className="overflow-hidden mb-0">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.85, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight"
          >
            영상 제작의 모든 순간,
          </motion.h1>
        </motion.div>

        {/* Heading line 2 */}
        <motion.div style={{ y: line2Y }} className="overflow-hidden mb-8">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.85, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight"
          >
            {[
              { char: "비", accent: true },
              { char: "디", accent: false },
              { char: "오", accent: false },
              { char: "모", accent: true },
              { char: "먼", accent: false },
              { char: "트", accent: false },
            ].map(({ char, accent }) => (
              <motion.span
                key={char}
                initial={{ color: "#f94000" }}
                animate={
                  accent
                    ? { color: "#f94000" }
                    : {
                        color: [
                          "#f94000", "#f94000",
                          "#ffffff", "#ffffff",
                          "#f94000", "#f94000",
                        ],
                      }
                }
                transition={{
                  duration: 8,
                  delay: 2,
                  repeat: Infinity,
                  times: [0, 0.2, 0.3, 0.7, 0.8, 1],
                  ease: "easeInOut",
                }}
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
          </motion.h1>
        </motion.div>

        {/* Subtext */}
        <motion.p
          style={{ y: subtextY }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="text-[#999999] text-base sm:text-lg max-w-xl mx-auto mb-8 sm:mb-12 leading-relaxed"
        >
          웹예능, 스포츠, 리뷰, 의학, 법률, 경제 등 <strong className="text-white font-semibold">다양한 분야의 영상을 제작</strong>해왔습니다.
          <br />
          <strong className="text-white font-semibold">3,000건이 넘는 영상을 제작</strong>하며 <strong className="text-white font-semibold">쌓아온 경험</strong>과 <strong className="text-white font-semibold">넓은 제작 스펙트럼</strong>을 바탕으로
          <br />
          <strong className="text-white font-semibold">가장 최적화된 영상을 제작</strong>합니다.
        </motion.p>

        {/* CTA */}
        <motion.div
          style={{ y: ctaY }}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <MagneticButton>
            <Link
              href="/portfolio"
              className="inline-block px-8 py-3.5 bg-[#f94000] hover:bg-[#d93800] text-white font-medium rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-[#f94000]/25"
            >
              포트폴리오 보기
            </Link>
          </MagneticButton>
          <MagneticButton>
            <Link
              href="/contact"
              className="inline-block px-8 py-3.5 border border-white/20 hover:border-[#f94000] hover:text-[#f94000] text-white/70 font-medium rounded-full transition-all duration-300"
            >
              프로젝트 문의
            </Link>
          </MagneticButton>
        </motion.div>
      </motion.div>

      {/* 스크롤 인디케이터 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/30 text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-8 border border-white/20 rounded-full flex justify-center pt-1.5"
        >
          <div className="w-1 h-1.5 bg-[#f94000] rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}

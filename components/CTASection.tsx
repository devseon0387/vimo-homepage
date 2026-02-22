"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import MagneticButton from "./animations/MagneticButton";

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0  },
};

export default function CTASection() {
  return (
    <section className="bg-[#0a0a0a] py-16 sm:py-24 lg:py-32 px-4 relative overflow-hidden">
      {/* 배경 빨간 광원 */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.12, 0.2, 0.12] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="w-[min(500px,80vw)] h-[min(500px,80vw)] rounded-full bg-[#e63946] blur-[120px]"
        />
      </div>

      {/* 테두리 카드 */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="relative max-w-3xl mx-auto rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-sm p-6 sm:p-10 lg:p-14 text-center"
      >
        {/* 카드 모서리 악센트 */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-px bg-gradient-to-r from-transparent via-[#e63946]/60 to-transparent" />

        <motion.span
          variants={fadeUp}
          transition={{ delay: 0.1 }}
          className="text-[#e63946] text-sm font-semibold uppercase tracking-widest mb-6 block"
        >
          Contact Us
        </motion.span>

        <motion.h2
          variants={fadeUp}
          transition={{ delay: 0.15 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-tight"
        >
          프로젝트를{" "}
          <span className="text-[#e63946]">시작</span>
          하세요
        </motion.h2>

        <motion.p
          variants={fadeUp}
          transition={{ delay: 0.2 }}
          className="text-[#999999] text-lg leading-relaxed mb-10 max-w-xl mx-auto"
        >
          새로운 영상 프로젝트를 계획하고 계신가요?
          <br />
          비디오모먼트와 함께 특별한 결과물을 만들어보세요.
        </motion.p>

        <motion.div
          variants={fadeUp}
          transition={{ delay: 0.25 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <MagneticButton>
            <Link
              href="/contact"
              className="inline-block px-10 py-4 bg-[#e63946] hover:bg-[#c1121f] text-white font-medium rounded-full transition-colors duration-300 text-base"
            >
              무료 상담 신청하기
            </Link>
          </MagneticButton>
          <MagneticButton>
            <Link
              href="/portfolio"
              className="inline-block px-10 py-4 border border-white/20 hover:border-white/40 text-white/60 hover:text-white/90 font-medium rounded-full transition-all duration-300 text-base"
            >
              포트폴리오 보기
            </Link>
          </MagneticButton>
        </motion.div>
      </motion.div>
    </section>
  );
}

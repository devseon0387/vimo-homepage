"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";

const STATS = [
  { value: "150+", label: "완성 프로젝트" },
  { value: "50+",  label: "브랜드 파트너" },
  { value: "8년",  label: "업계 경력"     },
  { value: "15+",  label: "수상 경력"     },
];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0  },
};

// 숫자 + 접미사 파싱
function parseValue(raw: string) {
  const num    = parseInt(raw.replace(/[^0-9]/g, ""), 10);
  const suffix = raw.replace(/[0-9]/g, "");
  return { num, suffix };
}

function StatCard({ value, label, delay }: { value: string; label: string; delay: number }) {
  const ref    = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const { num, suffix } = parseValue(value);
  const count  = useMotionValue(0);
  const rounded = useTransform(count, (v) => `${Math.round(v)}${suffix}`);

  useEffect(() => {
    if (!isInView || isNaN(num)) return;
    const controls = animate(count, num, {
      duration: 2.4,
      ease: [0.43, 0.13, 0.23, 0.96],
      delay,
    });
    return () => controls.stop();
  }, [isInView, num, delay, count]);

  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -4 }}
      className="group rounded-2xl p-6 border border-white/8 bg-white/[0.03] text-center
                 hover:border-[#e63946]/40 hover:bg-[#e63946]/[0.05] transition-colors duration-300 cursor-default"
    >
      <motion.p className="text-4xl font-bold text-[#e63946] mb-1 transition-transform duration-300">
        {isNaN(num) ? value : rounded}
      </motion.p>
      <p className="text-[#999999] text-sm group-hover:text-white/60 transition-colors duration-300">{label}</p>
    </motion.div>
  );
}

export default function AboutSection() {
  return (
    <section className="bg-[#0a0a0a] py-16 sm:py-24 lg:py-32 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* 텍스트 */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <span className="text-[#e63946] text-sm font-semibold uppercase tracking-widest mb-4 block">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-tight">
              우리는<br />
              <span className="text-[#e63946]">비디오모먼트</span>입니다
            </h2>
            <p className="text-[#999999] text-lg leading-relaxed">
              광고, 뮤직비디오, 기업홍보 영상까지 —<br />
              클라이언트의 이야기를 시네마틱 영상으로 담아냅니다.
            </p>
          </motion.div>

          {/* 통계 그리드 — 카운트업 */}
          <div className="grid grid-cols-2 gap-4">
            {STATS.map((stat, i) => (
              <StatCard
                key={stat.label}
                value={stat.value}
                label={stat.label}
                delay={i * 0.1}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

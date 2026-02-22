"use client";

import { motion } from "framer-motion";

const SERVICES = [
  {
    title: "광고 / CF",
    description: "브랜드의 메시지를 압축된 순간에 담아냅니다. 제품 광고부터 브랜드 필름까지.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5" />
      </svg>
    ),
  },
  {
    title: "뮤직비디오",
    description: "음악의 감성을 시각적 언어로 번역합니다. 아티스트의 세계관을 영상으로 구현합니다.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 11-.99-3.467l2.31-.66a2.25 2.25 0 001.632-2.163zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 01-1.632 2.163l-1.32.377a1.803 1.803 0 01-.99-3.467l2.31-.66A2.25 2.25 0 009 15.553z" />
      </svg>
    ),
  },
  {
    title: "기업 홍보",
    description: "기업의 가치와 비전을 신뢰감 있게 전달합니다. 기업문화 영상, IR 영상, 채용 영상.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" />
      </svg>
    ),
  },
  {
    title: "다큐멘터리",
    description: "현실의 이야기를 감동적으로 담아냅니다. 진정성 있는 스토리텔링으로 기억에 남는 작품을.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-7 h-7">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
      </svg>
    ),
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0  },
};

export default function ServicesSection() {
  return (
    <section className="bg-[#111111] py-16 sm:py-24 lg:py-32 px-4">
      <div className="max-w-5xl mx-auto">

        {/* 헤딩 */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="text-[#e63946] text-sm font-semibold uppercase tracking-widest mb-4 block">
            Services
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
            우리가 만드는 <span className="text-[#e63946]">영상</span>
          </h2>
        </motion.div>

        {/* 서비스 카드 그리드 */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative rounded-2xl p-7 border border-white/8 bg-white/[0.02] hover:border-[#e63946]/40 hover:bg-[#e63946]/[0.04] hover:shadow-[0_0_20px_rgba(230,57,70,0.06)] transition-all duration-300 cursor-default"
            >
              {/* 아이콘 */}
              <div className="text-[#e63946] mb-5 transition-transform duration-300 group-hover:scale-110 origin-left">
                {service.icon}
              </div>

              <h3 className="text-white font-bold text-lg mb-3 leading-snug">
                {service.title}
              </h3>
              <p className="text-[#999999] text-sm leading-relaxed">
                {service.description}
              </p>

              {/* 하단 악센트 라인 */}
              <div className="absolute bottom-0 left-7 right-7 h-px bg-gradient-to-r from-[#e63946]/0 via-[#e63946]/40 to-[#e63946]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

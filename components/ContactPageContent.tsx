"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ContactForm from "./ContactForm";


const steps = [
  {
    badge: "반가워요 👋",
    lines: ["먼저, 기본 정보를", "알려주세요"],
    accent: 1,
    sub: "",
  },
  {
    badge: "좋아요 ✓",
    lines: ["원하는 느낌의", "영상이 있나요?"],
    accent: 1,
    sub: "레퍼런스가 있다면 추가해주세요.\n없으면 건너뛰어도 괜찮아요.",
  },
  {
    badge: "잘 하고 있어요 ✓",
    lines: ["어떤 영상을", "만들고 싶으세요?"],
    accent: 1,
    sub: "구체적일수록 더 잘\n도와드릴 수 있어요.",
  },
  {
    badge: "마지막이에요!",
    lines: ["거의 다 왔어요!", "연락처만 남겨주세요"],
    accent: 1,
    sub: "빠른 시일 내에 연락드리겠습니다.",
  },
  {
    badge: "전송 완료 ✓",
    lines: ["감사합니다!", "곧 연락드릴게요 🙌"],
    accent: 0,
    sub: "보통 영업일 기준 1~2일 내로\n답변드리고 있습니다.",
  },
];

export default function ContactPageContent() {
  const [currentStep, setCurrentStep] = useState(0);
  const step = steps[currentStep];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-6 sm:gap-8 lg:gap-12 items-start">
      {/* 왼쪽: 동적 텍스트 패널 */}
      <div className="lg:sticky lg:top-32">

        {/* 텍스트 블록 — step 바뀔 때 교체 애니메이션 */}
        <div className="overflow-hidden mb-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {/* 뱃지 */}
              <motion.span
                className="inline-block text-accent text-xs font-semibold uppercase tracking-widest mb-1"
              >
                {step.badge}
              </motion.span>

              {/* 타이틀 */}
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold leading-tight mb-3">
                {step.lines.map((line, i) => (
                  <span key={i} className={`block ${i === step.accent ? "text-accent" : ""}`}>
                    {line}
                  </span>
                ))}
              </h1>

              {/* 서브텍스트 */}
              <p className="text-muted leading-relaxed text-[15px] whitespace-pre-line">
                {step.sub}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>

      {/* 오른쪽: 문의 폼 */}
      <motion.div
        layout
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          layout: { type: "spring", stiffness: 260, damping: 28 },
          opacity: { delay: 0.2, duration: 0.6 },
          y: { delay: 0.2, duration: 0.6 },
        }}
        data-cursor-light
        style={{ colorScheme: "light" }}
        className="bg-[#f5f5f5] border border-black/5 rounded-2xl p-8 sm:p-10 flex flex-col justify-center min-h-[260px] text-[#1a1a1a]"
      >
        <ContactForm onStepChange={setCurrentStep} />
      </motion.div>
    </div>
  );
}

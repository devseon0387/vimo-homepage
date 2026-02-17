"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ContactForm from "./ContactForm";

const contactInfo = [
  {
    title: "전화",
    value: "02-1234-5678",
    sub: "평일 09:00 ~ 18:00",
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
      />
    ),
  },
  {
    title: "이메일",
    value: "hello@videomoment.kr",
    sub: null,
    icon: (
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      />
    ),
  },
];

const steps = [
  {
    badge: "Contact Us",
    lines: ["프로젝트에 대해", "이야기해주세요"],
    accent: 1,
    sub: "아이디어 단계부터 함께합니다.\n빠른 시일 내에 답변드리겠습니다.",
  },
  {
    badge: "✓ 시작했어요",
    lines: ["어떤 영상을", "만들고 싶으세요?"],
    accent: 1,
    sub: "레퍼런스가 있다면 추가해주세요.\n영상의 분위기 파악에 큰 도움이 됩니다.",
  },
  {
    badge: "✓ 잘 되고 있어요",
    lines: ["예산은 어느 정도", "생각하세요?"],
    accent: 1,
    sub: "예산에 맞는 최선의 결과물을\n만들어 드릴게요.",
  },
  {
    badge: "거의 다 왔어요!",
    lines: ["마지막으로", "연락처를 남겨주세요"],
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
    <div className="grid grid-cols-1 lg:grid-cols-[2fr_3fr] gap-16 lg:gap-20 items-start">
      {/* 왼쪽: 동적 텍스트 패널 */}
      <div className="lg:sticky lg:top-32">

        {/* 텍스트 블록 — step 바뀔 때 교체 애니메이션 */}
        <div className="overflow-hidden mb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {/* 뱃지 */}
              <motion.span
                className="inline-block text-accent text-xs font-semibold uppercase tracking-widest mb-6"
              >
                {step.badge}
              </motion.span>

              {/* 타이틀 */}
              <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-6">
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

        {/* 연락처 정보 — 항상 표시 */}
        <AnimatePresence>
          {currentStep < 4 && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.4 }}
              className="space-y-6"
            >
              {contactInfo.map((info, i) => (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      {info.icon}
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs text-muted uppercase tracking-wider mb-1">{info.title}</p>
                    <p className="font-medium text-[15px]">{info.value}</p>
                    {info.sub && <p className="text-muted text-sm mt-0.5">{info.sub}</p>}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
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
        className="bg-surface border border-white/5 rounded-2xl p-8 sm:p-10"
      >
        <ContactForm onStepChange={setCurrentStep} />
      </motion.div>
    </div>
  );
}

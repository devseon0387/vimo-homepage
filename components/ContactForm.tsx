"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from "@emailjs/browser";
import CustomSelect from "./CustomSelect";
import PortfolioReferenceModal from "./PortfolioReferenceModal";
import ReferenceLinkModal from "./ReferenceLinkModal";
import ReferralModal from "./ReferralModal";

interface PortfolioItem {
  id: number;
  title: string;
  category: string;
  thumbnail: string;
  client: string;
  description: string;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  budget: string;
  references: [string, string, string];
  message: string;
}

const initialFormData: FormData = {
  name: "",
  email: "",
  phone: "",
  projectType: "",
  budget: "",
  references: ["", "", ""],
  message: "",
};

const projectTypeOptions = [
  { value: "유튜브 영상", label: "유튜브 영상" },
  { value: "개인 브랜딩", label: "개인 브랜딩" },
  { value: "기업 홍보 영상", label: "기업 홍보 영상" },
  { value: "숏폼 콘텐츠", label: "숏폼 콘텐츠" },
  { value: "모션그래픽", label: "모션그래픽" },
  { value: "기타", label: "기타" },
];

const budgetOptions = [
  { value: "50만원 미만", label: "50만원 미만" },
  { value: "50만원 ~ 100만원", label: "50만원 ~ 100만원" },
  { value: "100만원 ~ 300만원", label: "100만원 ~ 300만원" },
  { value: "300만원 ~ 1,000만원", label: "300만원 ~ 1,000만원" },
  { value: "협의 필요", label: "협의 필요" },
];

const MAX_PORTFOLIO = 3;

function SectionReveal({ children, delay = 0, className = "" }: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      layout
      className={`relative ${className}`}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 2, delay: delay + 0.3, ease: "easeOut" }}
        className="absolute -inset-3 rounded-xl bg-accent/[0.04] border border-accent/20 pointer-events-none"
      />
      {children}
    </motion.div>
  );
}

export default function ContactForm({ onStepChange }: { onStepChange?: (step: number) => void }) {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [portfolioRefs, setPortfolioRefs] = useState<PortfolioItem[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [linkModalOpen, setLinkModalOpen] = useState(false);
  const [messageSaved, setMessageSaved] = useState(false);
  const [referralModalOpen, setReferralModalOpen] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (referralSource: string) => {
    const filledRefs = formData.references.filter(Boolean);
    const portfolioRefStr =
      portfolioRefs.length > 0
        ? portfolioRefs.map((p) => `[${p.category}] ${p.title} (${p.client})`).join("\n")
        : "없음";
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "YOUR_SERVICE_ID",
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "YOUR_TEMPLATE_ID",
        {
          from_name: formData.name,
          from_email: formData.email,
          phone: formData.phone,
          project_type: formData.projectType,
          budget: formData.budget,
          referral_source: referralSource,
          portfolio_references: portfolioRefStr,
          extra_references: filledRefs.length > 0 ? filledRefs.join("\n") : "없음",
          message: formData.message,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "YOUR_PUBLIC_KEY"
      );
    } catch (e) {
      console.error("EmailJS 전송 오류:", e);
    }
    onStepChange?.(4);
  };

  const step1Done = formData.name.trim().length > 0 && formData.projectType !== "";
  const step3Done = formData.budget !== "";

  useEffect(() => {
    if (step3Done) onStepChange?.(3);
    else if (messageSaved) onStepChange?.(2);
    else if (step1Done) onStepChange?.(1);
    else onStepChange?.(0);
  }, [step1Done, messageSaved, step3Done]);

  const inputClass = (name: string) =>
    `w-full bg-white/[0.03] border rounded-lg px-4 py-3 text-foreground placeholder:text-muted/40 focus:outline-none transition-all duration-200 text-[15px] ${
      focusedField === name
        ? "border-accent/60 bg-white/[0.05]"
        : "border-white/10 hover:border-white/20"
    }`;

  const labelClass = "block text-xs font-medium text-muted uppercase tracking-wider mb-2";
  const filledRefCount = formData.references.filter(Boolean).length;

  const phase = messageSaved ? 2 : 1;

  return (
    <>
      <motion.div
        layout
        className="flex flex-col gap-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <AnimatePresence mode="wait">

          {/* ─── PHASE 1: 기본 정보 입력 ─── */}
          {phase === 1 && (
            <motion.div
              key="phase1"
              className="flex flex-col gap-5"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {/* 이름 + 프로젝트 유형 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className={labelClass}>
                    이름 <span className="text-accent normal-case tracking-normal">*</span>
                  </label>
                  <input
                    type="text" id="name" name="name" required
                    value={formData.name} onChange={handleChange}
                    onFocus={() => setFocusedField("name")} onBlur={() => setFocusedField(null)}
                    placeholder="홍길동" className={inputClass("name")}
                  />
                </div>
                <div>
                  <label htmlFor="projectType" className={labelClass}>
                    프로젝트 유형 <span className="text-accent normal-case tracking-normal">*</span>
                  </label>
                  <CustomSelect
                    id="projectType" name="projectType" value={formData.projectType}
                    options={projectTypeOptions} placeholder="선택해주세요" required
                    onChange={(val) => setFormData((prev) => ({ ...prev, projectType: val }))}
                  />
                </div>
              </div>

              {/* 레퍼런스 + 프로젝트 내용 */}
              {step1Done && (
                <>
                  <SectionReveal key="references" delay={0} className="flex flex-col gap-3">
                    {/* 레퍼런스 (포트폴리오 선택) */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className={labelClass + " mb-0"}>레퍼런스</label>
                        <span className="text-xs text-muted">
                          {portfolioRefs.length > 0 ? <span className="text-accent">{portfolioRefs.length}</span> : "0"}
                          /{MAX_PORTFOLIO}
                        </span>
                      </div>
                      <AnimatePresence>
                        {portfolioRefs.length > 0 && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }} className="flex flex-wrap gap-2 mb-2.5 overflow-hidden"
                          >
                            {portfolioRefs.map((item) => (
                              <motion.div key={item.id}
                                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                                className="flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-lg pl-2.5 pr-1.5 py-1.5"
                              >
                                <img src={item.thumbnail} alt={item.title} className="w-6 h-6 rounded object-cover shrink-0" />
                                <div className="min-w-0">
                                  <p className="text-[12px] font-medium leading-tight line-clamp-1">{item.title}</p>
                                  <p className="text-[10px] text-muted leading-tight">{item.category}</p>
                                </div>
                                <button type="button"
                                  onClick={() => setPortfolioRefs((prev) => prev.filter((p) => p.id !== item.id))}
                                  className="ml-1 text-muted/60 hover:text-accent transition-colors shrink-0"
                                >
                                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                                  </svg>
                                </button>
                              </motion.div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                      <button type="button" onClick={() => setModalOpen(true)}
                        disabled={portfolioRefs.length >= MAX_PORTFOLIO}
                        className={`w-full flex items-center justify-center gap-2 border border-dashed rounded-lg py-3 text-sm transition-all duration-200 ${
                          portfolioRefs.length >= MAX_PORTFOLIO
                            ? "border-white/10 text-muted/30 cursor-not-allowed"
                            : "border-white/15 text-muted hover:border-accent/40 hover:text-accent hover:bg-accent/5"
                        }`}
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        {portfolioRefs.length >= MAX_PORTFOLIO ? "최대 3개까지 선택 가능합니다" : "포트폴리오에서 선택하기"}
                      </button>
                    </div>

                    {/* 레퍼런스 링크 */}
                    <div>
                      <AnimatePresence>
                        {filledRefCount > 0 && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }} className="flex flex-wrap gap-2 mb-2.5 overflow-hidden"
                          >
                            {formData.references.map((link, i) => link ? (
                              <motion.div key={i}
                                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                                className="flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-lg px-3 py-1.5"
                              >
                                <span className="text-[11px] text-accent font-semibold shrink-0">레퍼런스 {i + 1}</span>
                              </motion.div>
                            ) : null)}
                          </motion.div>
                        )}
                      </AnimatePresence>
                      <button type="button" onClick={() => setLinkModalOpen(true)}
                        className="w-full flex items-center justify-center gap-2 border border-dashed rounded-lg py-3 text-sm transition-all duration-200 border-white/15 text-muted hover:border-accent/40 hover:text-accent hover:bg-accent/5"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                            d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                        </svg>
                        직접 레퍼런스 링크 붙여넣기
                        {filledRefCount > 0 && (
                          <span className="ml-1 bg-accent/20 text-accent text-[11px] px-1.5 py-0.5 rounded-full">{filledRefCount}/3</span>
                        )}
                      </button>
                    </div>
                  </SectionReveal>

                  {/* 프로젝트 내용 + 저장 버튼 */}
                  <SectionReveal key="message" delay={0.18}>
                    <label htmlFor="message" className={labelClass}>
                      프로젝트 내용 <span className="text-accent normal-case tracking-normal">*</span>
                    </label>
                    <textarea id="message" name="message" required rows={6}
                      value={formData.message} onChange={handleChange}
                      onFocus={() => setFocusedField("message")} onBlur={() => setFocusedField(null)}
                      placeholder="프로젝트에 대해 자세히 알려주세요..."
                      className={inputClass("message") + " resize-none"}
                    />
                    <motion.button
                      type="button"
                      disabled={formData.message.trim().length === 0}
                      onClick={() => setMessageSaved(true)}
                      whileHover={{ scale: formData.message.trim().length > 0 ? 1.01 : 1 }}
                      whileTap={{ scale: formData.message.trim().length > 0 ? 0.98 : 1 }}
                      className={`mt-3 w-full py-3.5 rounded-lg text-[15px] font-medium flex items-center justify-center gap-2 transition-all duration-300 ${
                        formData.message.trim().length === 0
                          ? "bg-white/5 border border-white/10 text-muted/40 cursor-not-allowed"
                          : "bg-accent hover:bg-accent-hover text-white hover:shadow-lg hover:shadow-accent/20"
                      }`}
                    >
                      다음
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </motion.button>
                  </SectionReveal>
                </>
              )}
            </motion.div>
          )}

          {/* ─── PHASE 2: 예산 + 연락처 ─── */}
          {phase === 2 && (
            <motion.div
              key="phase2"
              className="flex flex-col gap-5"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {/* 요약 칩 */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs bg-white/5 border border-white/10 rounded-full px-3 py-1.5 text-muted">
                  {formData.name}
                </span>
                <span className="text-xs bg-white/5 border border-white/10 rounded-full px-3 py-1.5 text-muted">
                  {formData.projectType}
                </span>
                {portfolioRefs.length > 0 && (
                  <span className="text-xs bg-accent/10 border border-accent/20 rounded-full px-3 py-1.5 text-accent">
                    레퍼런스 {portfolioRefs.length}개
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setMessageSaved(false)}
                  className="text-xs text-muted/50 hover:text-muted transition-colors underline underline-offset-2 ml-1"
                >
                  수정
                </button>
              </div>

              <div className="h-px bg-white/5" />

              {/* 예산 범위 */}
              <SectionReveal delay={0}>
                <label htmlFor="budget" className={labelClass}>예산 범위</label>
                <CustomSelect
                  id="budget" name="budget" value={formData.budget}
                  options={budgetOptions} placeholder="선택해주세요"
                  onChange={(val) => setFormData((prev) => ({ ...prev, budget: val }))}
                />
              </SectionReveal>

              {/* 이메일 + 연락처 */}
              <SectionReveal delay={0.12} className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="email" className={labelClass}>이메일</label>
                  <input type="email" id="email" name="email"
                    value={formData.email} onChange={handleChange}
                    onFocus={() => setFocusedField("email")} onBlur={() => setFocusedField(null)}
                    placeholder="example@email.com" className={inputClass("email")}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className={labelClass}>
                    연락처 <span className="text-accent normal-case tracking-normal">*</span>
                  </label>
                  <input type="tel" id="phone" name="phone" required
                    value={formData.phone} onChange={handleChange}
                    onFocus={() => setFocusedField("phone")} onBlur={() => setFocusedField(null)}
                    placeholder="010-1234-5678" className={inputClass("phone")}
                  />
                </div>
              </SectionReveal>

              {/* 제출 버튼 */}
              <motion.button
                layout
                type="button"
                onClick={() => setReferralModalOpen(true)}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-accent hover:bg-accent-hover text-white font-medium rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 text-[15px] tracking-wide"
              >
                문의 보내기
              </motion.button>
            </motion.div>
          )}

        </AnimatePresence>
      </motion.div>

      {modalOpen && (
        <PortfolioReferenceModal
          selected={portfolioRefs}
          onConfirm={(items) => setPortfolioRefs(items)}
          onClose={() => setModalOpen(false)}
        />
      )}

      {linkModalOpen && (
        <ReferenceLinkModal
          initial={formData.references}
          onConfirm={(links) => setFormData((prev) => ({ ...prev, references: links }))}
          onClose={() => setLinkModalOpen(false)}
        />
      )}

      <AnimatePresence>
        {referralModalOpen && (
          <ReferralModal
            onSubmit={handleSubmit}
            onClose={() => setReferralModalOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

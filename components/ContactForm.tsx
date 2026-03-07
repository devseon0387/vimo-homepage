"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { PortfolioItem } from "@/data/portfolio";
import { supabase } from "@/lib/supabase";
import CustomSelect from "./CustomSelect";
import PortfolioReferenceModal from "./PortfolioReferenceModal";
import ReferenceLinkModal from "./ReferenceLinkModal";

interface FormData {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  budget: string;
  references: [string, string, string];
  message: string;
  referralSource: string;
}

const initialFormData: FormData = {
  name: "",
  email: "",
  phone: "",
  projectType: "",
  budget: "",
  references: ["", "", ""],
  message: "",
  referralSource: "",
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

const referralOptions = [
  { value: "지인 소개", emoji: "🤝", label: "지인 소개" },
  { value: "네이버 블로그", emoji: "📝", label: "네이버 블로그" },
  { value: "인스타그램", emoji: "📸", label: "인스타그램" },
  { value: "유튜브", emoji: "🎬", label: "유튜브" },
];

const MAX_PORTFOLIO = 3;
const TOTAL_STEPS = 4;

function formatPhone(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 7) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 7)}-${digits.slice(7)}`;
}

export default function ContactForm({ onStepChange }: { onStepChange?: (step: number) => void }) {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [portfolioRefs, setPortfolioRefs] = useState<PortfolioItem[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [linkModalOpen, setLinkModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const goToStep = (n: number) => {
    setStep(n);
    setErrors({});
    onStepChange?.(n);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === "phone") {
      setFormData((prev) => ({ ...prev, phone: formatPhone(value) }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateStep0 = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = "이름을 입력해주세요";
    if (!formData.projectType) errs.projectType = "프로젝트 유형을 선택해주세요";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = () => {
    const errs: Record<string, string> = {};
    if (!formData.message.trim()) errs.message = "프로젝트 내용을 입력해주세요";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep3 = () => {
    const errs: Record<string, string> = {};
    if (!formData.phone.trim()) {
      errs.phone = "연락처를 입력해주세요";
    } else {
      const digits = formData.phone.replace(/\D/g, "");
      if (digits.length < 10 || digits.length > 11) {
        errs.phone = "유효한 연락처를 입력해주세요 (10~11자리)";
      }
    }
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(formData.email)) {
      errs.email = "올바른 이메일 형식이 아닙니다";
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateStep3()) return;
    setIsSubmitting(true);
    const filledRefs = formData.references.filter(Boolean);
    const portfolioRefArr =
      portfolioRefs.length > 0
        ? portfolioRefs.map((p) => `[${p.category}] ${p.title} (${p.client})`)
        : [];

    const { error } = await supabase.from("inquiries").insert({
      name: formData.name,
      email: formData.email || null,
      phone: formData.phone,
      project_type: formData.projectType,
      budget: formData.budget || null,
      referral_source: formData.referralSource || null,
      portfolio_references: portfolioRefArr,
      references_links: filledRefs,
      message: formData.message,
    });

    if (error) {
      setIsSubmitting(false);
      setErrors({ submit: "전송에 실패했습니다. 다시 시도해주세요." });
      return;
    }
    setIsSubmitting(false);
    goToStep(4);
  };

  const inputClass = (name: string) =>
    `w-full border rounded-lg px-4 py-3 text-[#1a1a1a] placeholder:text-[#999] focus:outline-none transition-all duration-200 text-base bg-white ${
      errors[name]
        ? "border-red-500/60"
        : focusedField === name
        ? "border-accent/60"
        : "border-[#ddd] hover:border-[#bbb]"
    }`;

  const labelClass = "block text-xs font-medium text-[#555] uppercase tracking-wider mb-2";
  const filledRefCount = formData.references.filter(Boolean).length;
  const progressPct = step >= TOTAL_STEPS ? 100 : (step / TOTAL_STEPS) * 100;

  return (
    <>
    <motion.div layout transition={{ layout: { type: "spring", stiffness: 260, damping: 30 } }} className="relative">
      {/* Progress bar */}
      {step < 4 && (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-[#888] tabular-nums">{step + 1} / {TOTAL_STEPS}</span>
            {step > 0 && (
              <button
                type="button"
                onClick={() => goToStep(step - 1)}
                className="text-xs text-[#999] hover:text-[#555] transition-colors flex items-center gap-1"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                이전
              </button>
            )}
          </div>
          <div className="h-0.5 bg-black/5 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-accent rounded-full"
              initial={false}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>
        </div>
      )}

      <AnimatePresence mode="popLayout">

        {/* ── STEP 0: 기본 정보 ── */}
        {step === 0 && (
          <motion.div
            key="step0"
            layout
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94], layout: { type: "spring", stiffness: 260, damping: 30 }, exit: { duration: 0.15 } }}
            className="flex flex-col gap-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className={labelClass}>
                  이름 <span className="text-accent normal-case tracking-normal">*</span>
                </label>
                <input
                  type="text" id="name" name="name"
                  value={formData.name} onChange={handleChange}
                  onFocus={() => setFocusedField("name")} onBlur={() => setFocusedField(null)}
                  placeholder="홍길동" className={inputClass("name")}
                />
                {errors.name && (
                  <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                    className="mt-1.5 text-xs text-red-400">{errors.name}</motion.p>
                )}
              </div>
              <div>
                <label htmlFor="projectType" className={labelClass}>
                  프로젝트 유형 <span className="text-accent normal-case tracking-normal">*</span>
                </label>
                <CustomSelect
                  id="projectType" name="projectType" value={formData.projectType}
                  options={projectTypeOptions} placeholder="선택해주세요" required
                  onChange={(val) => {
                    setFormData((prev) => ({ ...prev, projectType: val }));
                    if (errors.projectType) setErrors((prev) => ({ ...prev, projectType: "" }));
                  }}
                />
                {errors.projectType && (
                  <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                    className="mt-1.5 text-xs text-red-400">{errors.projectType}</motion.p>
                )}
              </div>
            </div>

            <motion.button
              type="button"
              onClick={() => { if (validateStep0()) goToStep(1); }}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3.5 rounded-lg text-base font-medium flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white transition-all duration-300 hover:shadow-lg hover:shadow-accent/20"
            >
              다음
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </motion.div>
        )}

        {/* ── STEP 1: 레퍼런스 (선택사항) ── */}
        {step === 1 && (
          <motion.div
            key="step1"
            layout
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94], layout: { type: "spring", stiffness: 260, damping: 30 }, exit: { duration: 0.15 } }}
            className="flex flex-col gap-4"
          >
            {/* 포트폴리오 레퍼런스 */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className={labelClass + " mb-0"}>
                  포트폴리오 레퍼런스
                </label>
                <span className="text-xs text-[#888]">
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
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={item.thumbnail} alt={item.title} className="w-6 h-6 rounded object-cover shrink-0" />
                        <div className="min-w-0">
                          <p className="text-[12px] font-medium leading-tight line-clamp-1 text-[#1a1a1a]">{item.title}</p>
                          <p className="text-[10px] text-[#888] leading-tight">{item.category}</p>
                        </div>
                        <button type="button"
                          onClick={() => setPortfolioRefs((prev) => prev.filter((p) => p.id !== item.id))}
                          className="ml-1 text-[#aaa] hover:text-accent transition-colors shrink-0"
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
                    ? "border-[#ddd] text-[#ccc] cursor-not-allowed"
                    : "border-[#ccc] text-[#888] hover:border-accent/40 hover:text-accent hover:bg-accent/5"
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
              <div className="flex items-center justify-between mb-2">
                <label className={labelClass + " mb-0"}>외부 레퍼런스 링크</label>
              </div>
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
                        <span className="text-[11px] text-accent font-semibold shrink-0">링크 {i + 1}</span>
                      </motion.div>
                    ) : null)}
                  </motion.div>
                )}
              </AnimatePresence>
              <button type="button" onClick={() => setLinkModalOpen(true)}
                className="w-full flex items-center justify-center gap-2 border border-dashed rounded-lg py-3 text-sm transition-all duration-200 border-[#ccc] text-[#888] hover:border-accent/40 hover:text-accent hover:bg-accent/5"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
                링크 붙여넣기
                {filledRefCount > 0 && (
                  <span className="ml-1 bg-accent/20 text-accent text-[11px] px-1.5 py-0.5 rounded-full">{filledRefCount}/3</span>
                )}
              </button>
            </div>

            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => goToStep(2)}
                className="flex-1 py-3 rounded-lg text-sm text-[#888] hover:text-[#333] hover:bg-black/5 transition-colors border border-[#ddd]"
              >
                건너뛰기
              </button>
              <motion.button
                type="button"
                onClick={() => goToStep(2)}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="flex-[2] py-3.5 rounded-lg text-base font-medium flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white transition-all duration-300 hover:shadow-lg hover:shadow-accent/20"
              >
                다음
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.button>
            </div>
          </motion.div>
        )}

        {/* ── STEP 2: 프로젝트 내용 + 예산 ── */}
        {step === 2 && (
          <motion.div
            key="step2"
            layout
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94], layout: { type: "spring", stiffness: 260, damping: 30 }, exit: { duration: 0.15 } }}
            className="flex flex-col gap-5"
          >
            <div>
              <label htmlFor="message" className={labelClass}>
                프로젝트 내용 <span className="text-accent normal-case tracking-normal">*</span>
              </label>
              <textarea
                id="message" name="message" rows={6}
                value={formData.message} onChange={handleChange}
                onFocus={() => setFocusedField("message")} onBlur={() => setFocusedField(null)}
                placeholder="어떤 영상을 원하시나요? 목적, 분위기, 기간 등 자유롭게 알려주세요."
                className={inputClass("message") + " resize-none"}
              />
              {errors.message && (
                <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                  className="mt-1.5 text-xs text-red-400">{errors.message}</motion.p>
              )}
            </div>

            <div>
              <label htmlFor="budget" className={labelClass}>
                예산 범위
                <span className="ml-2 text-muted/40 normal-case tracking-normal font-normal">선택사항</span>
              </label>
              <CustomSelect
                id="budget" name="budget" value={formData.budget}
                options={budgetOptions} placeholder="선택해주세요"
                onChange={(val) => setFormData((prev) => ({ ...prev, budget: val }))}
              />
            </div>

            <motion.button
              type="button"
              onClick={() => { if (validateStep2()) goToStep(3); }}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3.5 rounded-lg text-base font-medium flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white transition-all duration-300 hover:shadow-lg hover:shadow-accent/20"
            >
              다음
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </motion.div>
        )}

        {/* ── STEP 3: 연락처 + 유입경로 + 제출 ── */}
        {step === 3 && (
          <motion.div
            key="step3"
            layout
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94], layout: { type: "spring", stiffness: 260, damping: 30 }, exit: { duration: 0.15 } }}
            className="flex flex-col gap-5"
          >
            {/* 이메일 + 연락처 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="email" className={labelClass}>
                  이메일
                  <span className="ml-2 text-muted/40 normal-case tracking-normal font-normal">선택사항</span>
                </label>
                <input type="email" id="email" name="email"
                  value={formData.email} onChange={handleChange}
                  onFocus={() => setFocusedField("email")} onBlur={() => setFocusedField(null)}
                  placeholder="example@email.com" className={inputClass("email")}
                />
                {errors.email && (
                  <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                    className="mt-1.5 text-xs text-red-400">{errors.email}</motion.p>
                )}
              </div>
              <div>
                <label htmlFor="phone" className={labelClass}>
                  연락처 <span className="text-accent normal-case tracking-normal">*</span>
                </label>
                <input type="tel" id="phone" name="phone"
                  value={formData.phone} onChange={handleChange}
                  onFocus={() => setFocusedField("phone")} onBlur={() => setFocusedField(null)}
                  placeholder="010-1234-5678" className={inputClass("phone")}
                />
                {errors.phone && (
                  <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                    className="mt-1.5 text-xs text-red-400">{errors.phone}</motion.p>
                )}
              </div>
            </div>

            {/* 유입경로 */}
            <div>
              <label className={labelClass}>
                어디서 알고 오셨나요?
                <span className="ml-2 text-muted/40 normal-case tracking-normal font-normal">선택사항</span>
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {referralOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setFormData((prev) => ({
                      ...prev,
                      referralSource: prev.referralSource === opt.value ? "" : opt.value,
                    }))}
                    className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border text-sm transition-all duration-200 ${
                      formData.referralSource === opt.value
                        ? "bg-accent/10 border-accent/50 text-accent"
                        : "bg-white border-[#ddd] text-[#666] hover:border-[#bbb] hover:text-[#333]"
                    }`}
                  >
                    <span className="text-base">{opt.emoji}</span>
                    <span className="font-medium">{opt.label}</span>
                    <AnimatePresence>
                      {formData.referralSource === opt.value && (
                        <motion.div
                          initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                          transition={{ type: "spring", stiffness: 500, damping: 28 }}
                          className="ml-auto w-4 h-4 rounded-full bg-accent flex items-center justify-center shrink-0"
                        >
                          <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                ))}
              </div>
            </div>

            {/* 에러 메시지 */}
            {errors.submit && (
              <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                className="text-sm text-red-400 text-center">{errors.submit}</motion.p>
            )}

            {/* 제출 */}
            <motion.button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              whileHover={{ scale: isSubmitting ? 1 : 1.01 }}
              whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
              className="w-full py-4 bg-accent hover:bg-accent-hover text-white font-medium rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 text-base flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="inline-block w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                  />
                  전송 중...
                </>
              ) : (
                <>
                  문의 보내기
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </>
              )}
            </motion.button>
          </motion.div>
        )}

        {/* ── STEP 4: 성공 ── */}
        {step === 4 && (
          <motion.div
            key="step4"
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94], layout: { type: "spring", stiffness: 260, damping: 30 } }}
            className="py-8 flex flex-col items-center text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 400, damping: 22, delay: 0.1 }}
              className="w-20 h-20 rounded-full bg-accent/15 flex items-center justify-center mb-6"
            >
              <svg className="w-10 h-10 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <motion.path
                  strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
                  d="M5 13l4 4L19 7"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
                />
              </svg>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              <h2 className="text-xl font-bold mb-2 text-[#1a1a1a]">문의해 주셔서 감사해요! 🎉</h2>
              <p className="text-[#888] text-sm leading-relaxed">
                내용을 꼼꼼히 확인하고<br />빠르게 연락 드릴게요
              </p>
              <button
                type="button"
                onClick={() => {
                  setFormData(initialFormData);
                  setPortfolioRefs([]);
                  goToStep(0);
                }}
                className="mt-6 text-sm text-accent hover:underline transition-colors"
              >
                새 문의 작성하기
              </button>
            </motion.div>
          </motion.div>
        )}

      </AnimatePresence>
    </motion.div>

    <AnimatePresence>
      {modalOpen && (
        <PortfolioReferenceModal
          selected={portfolioRefs}
          onConfirm={(items) => setPortfolioRefs(items)}
          onClose={() => setModalOpen(false)}
        />
      )}
    </AnimatePresence>

    <AnimatePresence>
      {linkModalOpen && (
        <ReferenceLinkModal
          initial={formData.references}
          onConfirm={(links) => setFormData((prev) => ({ ...prev, references: links }))}
          onClose={() => setLinkModalOpen(false)}
        />
      )}
    </AnimatePresence>
    </>
  );
}

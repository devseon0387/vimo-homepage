"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

interface Props {
  onSubmit: (source: string) => Promise<void>;
  onClose: () => void;
}

const options = [
  { value: "지인 소개", emoji: "🤝", label: "지인 소개" },
  { value: "네이버 블로그", emoji: "📝", label: "네이버 블로그" },
  { value: "인스타그램", emoji: "📸", label: "인스타그램" },
  { value: "유튜브", emoji: "🎬", label: "유튜브" },
];

export default function ReferralModal({ onSubmit, onClose }: Props) {
  const [selected, setSelected] = useState("");
  const [phase, setPhase] = useState<"question" | "loading" | "success">("question");
  const router = useRouter();

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  useEffect(() => {
    if (phase === "success") {
      const t = setTimeout(() => router.push("/"), 3200);
      return () => clearTimeout(t);
    }
  }, [phase, router]);

  const handleConfirm = async () => {
    setPhase("loading");
    try {
      await onSubmit(selected);
      setPhase("success");
    } catch {
      setPhase("question");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ backdropFilter: "blur(0px)" }}
        animate={{ backdropFilter: "blur(10px)" }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 bg-black/70"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 16 }}
        transition={{ type: "spring", stiffness: 360, damping: 28 }}
        className="relative bg-surface border border-white/10 rounded-3xl w-full max-w-sm shadow-2xl shadow-black/60 overflow-hidden"
      >
        <AnimatePresence mode="wait">

          {/* ── 질문 단계 ── */}
          {phase === "question" && (
            <motion.div key="question"
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.35 }}
              className="p-7"
            >
              <div className="text-center mb-6">
                <div className="text-3xl mb-3">🙌</div>
                <h2 className="text-[17px] font-bold mb-1.5">마지막 질문이에요!</h2>
                <p className="text-muted text-sm leading-snug">
                  비디오모먼트를 어떻게 알고 오셨어요?<br />
                  <span className="text-xs opacity-60">더 좋은 서비스를 위해 참고할게요</span>
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 mb-6">
                {options.map((opt) => (
                  <motion.button
                    key={opt.value}
                    type="button"
                    onClick={() => setSelected(opt.value)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className={`flex flex-col items-center gap-2 py-4 px-3 rounded-2xl border transition-all duration-200 ${
                      selected === opt.value
                        ? "bg-accent/10 border-accent/50 text-accent"
                        : "bg-white/[0.03] border-white/10 text-muted hover:border-white/25 hover:text-foreground"
                    }`}
                  >
                    <span className="text-2xl">{opt.emoji}</span>
                    <span className="text-[13px] font-medium">{opt.label}</span>
                    {selected === opt.value && (
                      <motion.div
                        layoutId="check"
                        className="w-4 h-4 rounded-full bg-accent flex items-center justify-center"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 500, damping: 28 }}
                      >
                        <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      </motion.div>
                    )}
                  </motion.button>
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-3 rounded-xl text-sm text-muted hover:text-foreground hover:bg-white/5 transition-colors border border-white/10"
                >
                  취소
                </button>
                <motion.button
                  type="button"
                  disabled={!selected}
                  onClick={handleConfirm}
                  whileHover={{ scale: selected ? 1.02 : 1 }}
                  whileTap={{ scale: selected ? 0.97 : 1 }}
                  className={`flex-[2] py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    selected
                      ? "bg-accent hover:bg-accent-hover text-white hover:shadow-lg hover:shadow-accent/25"
                      : "bg-white/5 text-muted/40 cursor-not-allowed"
                  }`}
                >
                  문의 보내기
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* ── 전송 중 ── */}
          {phase === "loading" && (
            <motion.div key="loading"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="py-16 flex flex-col items-center gap-4"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="w-10 h-10 border-2 border-white/15 border-t-accent rounded-full"
              />
              <p className="text-muted text-sm">전송하고 있어요...</p>
            </motion.div>
          )}

          {/* ── 성공 단계 ── */}
          {phase === "success" && (
            <motion.div key="success"
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }} transition={{ duration: 0.4 }}
              className="py-12 px-7 flex flex-col items-center text-center"
            >
              {/* 체크 아이콘 */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 400, damping: 22, delay: 0.1 }}
                className="w-20 h-20 rounded-full bg-accent/15 flex items-center justify-center mb-6"
              >
                <svg
                  className="w-10 h-10 text-accent"
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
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
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.4 }}
              >
                <h2 className="text-xl font-bold mb-2">문의해 주셔서 감사해요! 🎉</h2>
                <p className="text-muted text-sm leading-relaxed">
                  내용을 꼼꼼히 확인하고<br />
                  빠르게 연락 드릴게요
                </p>
                <p className="text-muted/40 text-xs mt-4">잠시 후 메인 페이지로 이동합니다...</p>
              </motion.div>
            </motion.div>
          )}

        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

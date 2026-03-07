"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  initial: [string, string, string];
  onConfirm: (links: [string, string, string]) => void;
  onClose: () => void;
}

const MAX = 3;

export default function ReferenceLinkModal({ initial, onConfirm, onClose }: Props) {
  const [links, setLinks] = useState<[string, string, string]>([...initial] as [string, string, string]);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const firstRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    setTimeout(() => firstRef.current?.focus(), 100);
    return () => { document.body.style.overflow = ""; };
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const filledCount = links.filter(Boolean).length;

  const handleChange = (i: number, value: string) => {
    setLinks((prev) => {
      const next = [...prev] as [string, string, string];
      next[i] = value;
      return next;
    });
  };

  const handleClear = (i: number) => {
    setLinks((prev) => {
      const next = [...prev] as [string, string, string];
      next[i] = "";
      return next;
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <motion.div
        initial={{ backdropFilter: "blur(0px)" }}
        animate={{ backdropFilter: "blur(8px)" }}
        exit={{ backdropFilter: "blur(0px)" }}
        transition={{ duration: 0.25 }}
        className="absolute inset-0 bg-black/65"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 16 }}
        transition={{ type: "spring", stiffness: 380, damping: 30 }}
        data-cursor-light
        className="relative bg-[#f5f5f5] border border-black/5 rounded-2xl w-full max-w-md shadow-2xl shadow-black/20 text-[#1a1a1a]"
      >
        {/* Header */}
        <div className="flex items-start justify-between px-6 pt-6 pb-5">
          <div>
            <h2 className="font-semibold text-[17px] text-[#1a1a1a]">레퍼런스 링크 추가</h2>
            <p className="text-[#888] text-xs mt-1">
              참고할 링크를 붙여넣어 주세요&nbsp;
              <span className={`font-medium ${filledCount >= MAX ? "text-accent" : "text-[#888]"}`}>
                ({filledCount}/{MAX})
              </span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-black/5 text-[#aaa] hover:text-[#333] transition-colors -mt-1"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Inputs */}
        <div className="px-6 pb-6 flex flex-col gap-3">
          {([0, 1, 2] as const).map((i) => (
            <div key={i} className="relative">
              {/* 링크 아이콘 */}
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg
                  className={`w-4 h-4 transition-colors duration-200 ${
                    focusedIndex === i || links[i] ? "text-accent" : "text-[#bbb]"
                  }`}
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                  />
                </svg>
              </div>

              <input
                ref={i === 0 ? firstRef : undefined}
                type="url"
                value={links[i]}
                onChange={(e) => handleChange(i, e.target.value)}
                onFocus={() => setFocusedIndex(i)}
                onBlur={() => setFocusedIndex(null)}
                placeholder={i === 0 ? "https://youtube.com/watch?v=..." : "https://..."}
                className={`w-full bg-white border rounded-xl pl-10 pr-10 py-3 text-[#1a1a1a] placeholder:text-[#999] focus:outline-none transition-all duration-200 text-[14px] ${
                  focusedIndex === i
                    ? "border-accent/60 bg-white"
                    : links[i]
                    ? "border-[#ccc]"
                    : "border-[#ddd] hover:border-[#bbb]"
                }`}
              />

              <AnimatePresence>
                {links[i] && (
                  <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    type="button"
                    onClick={() => handleClear(i)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#bbb] hover:text-[#666] transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-black/5 flex items-center justify-between gap-3">
          <AnimatePresence mode="wait">
            {filledCount === 0 ? (
              <motion.p key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="text-[#888] text-xs">입력된 링크가 없습니다</motion.p>
            ) : (
              <motion.p key="filled" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="text-xs text-accent">{filledCount}개 링크 입력됨</motion.p>
            )}
          </AnimatePresence>
          <div className="flex gap-2">
            <button type="button" onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm text-[#888] hover:text-[#333] hover:bg-black/5 transition-colors">
              취소
            </button>
            <button type="button"
              onClick={() => { onConfirm(links); onClose(); }}
              className="px-5 py-2 rounded-lg text-sm bg-accent hover:bg-accent-hover text-white font-medium transition-all duration-200 hover:shadow-md hover:shadow-accent/25"
            >
              확인
              {filledCount > 0 && (
                <span className="ml-1.5 bg-white/20 text-[11px] px-1.5 py-0.5 rounded-full">{filledCount}</span>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

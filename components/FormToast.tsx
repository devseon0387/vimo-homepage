"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";

interface Props {
  message: string;
  emoji: string;
  onDismiss: () => void;
}

export default function FormToast({ message, emoji, onDismiss }: Props) {
  useEffect(() => {
    const t = setTimeout(onDismiss, 5000);
    return () => clearTimeout(t);
  }, [message, onDismiss]);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20, scale: 0.94 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: -12, scale: 0.96 }}
      transition={{ type: "spring", stiffness: 380, damping: 30 }}
      className="fixed bottom-6 sm:bottom-10 left-4 right-4 sm:left-8 sm:right-auto z-[60] w-auto sm:w-[300px] bg-[#1c1c1e] border border-white/10 rounded-2xl shadow-2xl shadow-black/50 overflow-hidden"
    >
      {/* 액센트 라인 */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
        className="h-0.5 bg-accent origin-left"
      />

      <div className="px-5 py-4">
        <div className="flex items-start gap-3.5">
          {/* 이모지 */}
          <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0 text-xl mt-0.5">
            {emoji}
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-[15px] font-medium text-foreground leading-snug">{message}</p>
            {/* 진행 바 */}
            <div className="mt-3 h-0.5 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: "100%" }}
                animate={{ width: "0%" }}
                transition={{ duration: 5, ease: "linear" }}
                className="h-full bg-accent/40 rounded-full"
              />
            </div>
          </div>

          <button
            onClick={onDismiss}
            className="shrink-0 text-muted/40 hover:text-muted transition-colors mt-0.5"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </motion.div>
  );
}

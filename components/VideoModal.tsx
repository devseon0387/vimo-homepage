"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PortfolioItem, getYoutubeEmbedUrl } from "@/data/portfolio";

interface VideoModalProps {
  item: PortfolioItem | null;
  items?: PortfolioItem[];
  onClose: () => void;
  onNavigate?: (item: PortfolioItem) => void;
}

export default function VideoModal({ item, items, onClose, onNavigate }: VideoModalProps) {
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const currentIndex = item && items ? items.findIndex((i) => i.id === item.id) : -1;
  const hasPrev = currentIndex > 0;
  const hasNext = items ? currentIndex < items.length - 1 : false;

  const goPrev = useCallback(() => {
    if (hasPrev && items && onNavigate) onNavigate(items[currentIndex - 1]);
  }, [hasPrev, items, currentIndex, onNavigate]);

  const goNext = useCallback(() => {
    if (hasNext && items && onNavigate) onNavigate(items[currentIndex + 1]);
  }, [hasNext, items, currentIndex, onNavigate]);

  useEffect(() => {
    setIframeLoaded(false);
  }, [item]);

  useEffect(() => {
    if (item) {
      document.body.style.overflow = "hidden";
      setTimeout(() => closeRef.current?.focus(), 100);
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [item]);

  // Keyboard: Esc, Left, Right
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose, goPrev, goNext]);

  // Focus trap
  useEffect(() => {
    if (!item || !modalRef.current) return;
    const modal = modalRef.current;
    const focusable = modal.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    const trap = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last.focus(); }
      } else {
        if (document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    modal.addEventListener("keydown", trap);
    return () => modal.removeEventListener("keydown", trap);
  }, [item]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          ref={modalRef}
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-[min(100%-2rem,56rem)] bg-surface rounded-2xl overflow-hidden shadow-2xl shadow-black/50"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <motion.button
              ref={closeRef}
              whileHover={{ scale: 1.1 }}
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-black/50 hover:bg-accent text-white transition-colors"
              aria-label="닫기"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </motion.button>

            {/* Prev / Next buttons */}
            {onNavigate && items && items.length > 1 && (
              <>
                {hasPrev && (
                  <button
                    onClick={goPrev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-black/50 hover:bg-accent text-white transition-colors"
                    aria-label="이전 영상"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                )}
                {hasNext && (
                  <button
                    onClick={goNext}
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-black/50 hover:bg-accent text-white transition-colors"
                    aria-label="다음 영상"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                )}
              </>
            )}

            {/* Video */}
            <div className="aspect-video relative bg-black">
              {!iframeLoaded && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-8 h-8 border-2 border-white/20 border-t-accent rounded-full"
                  />
                </div>
              )}
              <iframe
                src={getYoutubeEmbedUrl(item.youtube_url)}
                title={item.title}
                className={`w-full h-full transition-opacity duration-300 ${iframeLoaded ? "opacity-100" : "opacity-0"}`}
                allow="picture-in-picture; fullscreen"
                allowFullScreen
                onLoad={() => setIframeLoaded(true)}
              />
            </div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="p-6"
            >
              <span className="text-accent text-xs font-semibold uppercase tracking-wider px-2 py-0.5 bg-accent/10 rounded-full">
                {item.category}
              </span>
              <h3 className="text-xl font-bold mt-2">{item.title}</h3>
              <p className="text-muted text-sm mt-1">클라이언트: {item.client}</p>
              {item.description && <p className="text-muted text-sm mt-2">{item.description}</p>}
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

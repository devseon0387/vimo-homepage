"use client";

import {
  useState,
  useEffect,
  useCallback,
  useRef,
  Children,
} from "react";
import { motion, AnimatePresence } from "framer-motion";

// Apple 스타일 cubic-bezier
const EASE = [0.76, 0, 0.24, 1] as const;
// 섹션 전환 후 입력 잠금 시간 (ms)
const LOCK_MS = 950;

interface FullPageScrollProps {
  children: React.ReactNode;
  labels?: string[];
}

export default function FullPageScroll({ children, labels }: FullPageScrollProps) {
  const slides = Children.toArray(children);
  const total = slides.length;
  const [current, setCurrent] = useState(0);
  const [dir, setDir] = useState(1); // 1 = 아래로, -1 = 위로
  const locked = useRef(false);
  const touchY = useRef(0);

  const go = useCallback(
    (next: number) => {
      if (locked.current || next < 0 || next >= total) return;
      setDir(next > current ? 1 : -1);
      setCurrent(next);
      locked.current = true;
      setTimeout(() => {
        locked.current = false;
      }, LOCK_MS);
    },
    [current, total]
  );

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (e.deltaY > 10) go(current + 1);
      else if (e.deltaY < -10) go(current - 1);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "PageDown") go(current + 1);
      if (e.key === "ArrowUp" || e.key === "PageUp") go(current - 1);
    };

    const onTouchStart = (e: TouchEvent) => {
      touchY.current = e.touches[0].clientY;
    };

    const onTouchEnd = (e: TouchEvent) => {
      const delta = touchY.current - e.changedTouches[0].clientY;
      if (Math.abs(delta) > 40) go(current + (delta > 0 ? 1 : -1));
    };

    // 기존 스크롤 막기
    document.body.style.overflow = "hidden";

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [go, current]);

  const variants = {
    enter: (d: number) => ({ y: d > 0 ? "100%" : "-100%" }),
    center: { y: "0%" },
    exit: (d: number) => ({ y: d > 0 ? "-100%" : "100%" }),
  };

  return (
    <>
      {/* 슬라이드 컨테이너 */}
      <div className="fixed inset-0">
        <AnimatePresence custom={dir} initial={false} mode="sync">
          <motion.div
            key={current}
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.85, ease: EASE }}
            className="absolute inset-0 will-change-transform"
          >
            {slides[current]}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 섹션 dot 인디케이터 — z-[60]으로 Navbar(z-50) 위에 표시 */}
      <nav className="fixed right-3 sm:right-4 lg:right-6 top-1/2 -translate-y-1/2 z-[60] flex flex-col items-center gap-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => go(i)}
            className="group relative flex items-center gap-3"
            aria-label={labels?.[i] ?? `섹션 ${i + 1}`}
          >
            {/* hover 시 레이블 */}
            {labels?.[i] && (
              <span className="absolute right-5 text-xs text-white/60 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none select-none">
                {labels[i]}
              </span>
            )}
            {/* 현재 섹션: 세로로 긴 pill / 나머지: 작은 원 */}
            <span
              className={`block rounded-full transition-all duration-500 ${
                i === current
                  ? "w-[3px] h-6 bg-white"
                  : "w-[3px] h-[6px] bg-white/35 group-hover:bg-white/70"
              }`}
            />
          </button>
        ))}
      </nav>

      {/* 마지막 섹션이 아닐 때: 아래 방향 힌트 화살표 */}
      <AnimatePresence>
        {current < total - 1 && (
          <motion.button
            key="arrow"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ duration: 0.4 }}
            onClick={() => go(current + 1)}
            className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-[60] text-white/30 hover:text-white/80 transition-colors"
            aria-label="다음 섹션"
          >
            <motion.svg
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 9l-7 7-7-7"
              />
            </motion.svg>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}

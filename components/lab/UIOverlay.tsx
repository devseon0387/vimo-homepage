"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export function UIOverlay() {
  const [scrollProgress, setScrollProgress] = useState(0);

  // ScrollControls의 내부 스크롤러를 폴링해서 진행도 추출
  useEffect(() => {
    let raf = 0;
    let scroller: HTMLElement | null = null;

    const findScroller = (): HTMLElement | null => {
      const candidates = Array.from(document.querySelectorAll("div"));
      for (const d of candidates) {
        const s = getComputedStyle(d);
        if (
          (s.overflowY === "auto" || s.overflowY === "scroll") &&
          d.scrollHeight > 1000
        ) {
          return d;
        }
      }
      return null;
    };

    const tick = () => {
      if (!scroller || !scroller.isConnected) {
        scroller = findScroller();
      }
      if (scroller) {
        const max = scroller.scrollHeight - scroller.clientHeight;
        const p = max > 0 ? scroller.scrollTop / max : 0;
        setScrollProgress(p);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // SCROLL DOWN: 0~15% 구간에서 페이드아웃
  const scrollDownOpacity = Math.max(0, 1 - scrollProgress / 0.15);

  return (
    <>
      {/* 좌상단: 비모 워드마크 (M 마크 + VIDEOMOMENT) */}
      <div className="fixed top-6 left-6 z-30 flex items-center gap-2.5">
        <Image
          src="/logo.png"
          alt="비디오모먼트"
          width={24}
          height={19}
          priority
          className="h-4 sm:h-5 w-auto"
        />
        <span className="text-white/85 text-[11px] sm:text-xs tracking-[0.28em] font-mono">
          VIDEOMOMENT
        </span>
      </div>

      {/* 우상단: 알약 네비 */}
      <nav className="fixed top-6 right-6 z-30">
        <div className="relative flex items-center gap-1 px-1 py-1 rounded-full border border-white/15 bg-white/[0.02] backdrop-blur-sm">
          <a
            href="#"
            className="px-5 py-2 text-[11px] tracking-[0.25em] uppercase text-white/70 hover:text-white transition-colors font-mono"
          >
            Work
          </a>
          <span className="w-6 h-px bg-white/15" />
          <a
            href="#"
            className="px-5 py-2 text-[11px] tracking-[0.25em] uppercase text-white/70 hover:text-white transition-colors font-mono"
          >
            Contact
          </a>
        </div>
      </nav>

      {/* SCROLL DOWN — 스크롤 진행에 따라 부드럽게 페이드아웃 */}
      <div
        className="fixed top-[20%] left-1/2 -translate-x-1/2 z-20 pointer-events-none transition-opacity duration-500"
        style={{ opacity: scrollDownOpacity }}
      >
        <div className="flex flex-col items-center gap-3 text-white/70 font-mono">
          <span className="text-[10px] tracking-[0.4em] uppercase">
            Scroll Down
          </span>
          <span className="block w-px h-7 bg-white/35" />
        </div>
      </div>
    </>
  );
}

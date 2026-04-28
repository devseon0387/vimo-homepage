"use client";

import { useEffect, useState } from "react";

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

const TOP_DIVIDER_VH = 28; // 분할선 위치 (헤더 아래)
const HORIZON_VH = 78;     // 호라이즌 라인 (스튜디오 무대 끝)

/**
 * 명확한 분할선 + 스튜디오 공간감을 만드는 구조적 요소들 (A+C).
 *   - 28vh 분할선: 중성 흰색 가는 선 (잡음 없음)
 *   - 75vh부터 플로어 그라데이션: 바닥 암시
 *   - 78vh 호라이즌 라인: 스튜디오 무대 끝
 *   - 헤드라인 + 본문: 하단 섹션 내부에 위치
 */
export function SectionText() {
  const [scrollProgress, setScrollProgress] = useState(0);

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
      if (!scroller || !scroller.isConnected) scroller = findScroller();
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

  // 분할선/호라이즌/플로어: 60~80% 등장
  const dividerProgress = easeInOutCubic(
    clamp01((scrollProgress - 0.6) / 0.2)
  );
  // 호라이즌: 약간 늦게 (70~88%)
  const horizonProgress = easeInOutCubic(
    clamp01((scrollProgress - 0.7) / 0.18)
  );
  // 플로어 그라데이션: 65~85%
  const floorProgress = easeInOutCubic(
    clamp01((scrollProgress - 0.65) / 0.2)
  );

  // 헤드라인 라인 1: 72% → 86%
  const l1 = easeOut(clamp01((scrollProgress - 0.72) / 0.14));
  // 헤드라인 라인 2: 78% → 92%
  const l2 = easeOut(clamp01((scrollProgress - 0.78) / 0.14));
  // 본문: 86% → 100%
  const body = easeOut(clamp01((scrollProgress - 0.86) / 0.14));

  return (
    <>
      {/* 플로어 그라데이션 (스튜디오 바닥 암시) */}
      <div
        className="fixed left-0 right-0 z-15 pointer-events-none"
        style={{
          top: `75vh`,
          bottom: 0,
          background: `linear-gradient(180deg,
            rgba(0,0,0,0) 0%,
            rgba(8,4,2,0.35) 30%,
            rgba(10,5,3,0.55) 65%,
            rgba(4,2,1,0.75) 100%
          )`,
          opacity: floorProgress,
        }}
      />

      {/* 호라이즌 라인 (스튜디오 무대 edge) */}
      <div
        className="fixed left-0 right-0 z-16 pointer-events-none"
        style={{
          top: `${HORIZON_VH}vh`,
          height: "1px",
          background:
            "linear-gradient(to right, transparent 0%, rgba(255,255,255,0.1) 25%, rgba(255,255,255,0.16) 50%, rgba(255,255,255,0.1) 75%, transparent 100%)",
          opacity: horizonProgress,
        }}
      />

      {/* 상단 가로 분할선 (헤더와 메인 콘텐츠 분할) */}
      <div
        className="fixed left-0 right-0 z-25 pointer-events-none"
        style={{
          top: `${TOP_DIVIDER_VH}vh`,
          height: "1px",
          background:
            "linear-gradient(to right, transparent 0%, rgba(255,255,255,0.18) 18%, rgba(255,255,255,0.3) 50%, rgba(255,255,255,0.18) 82%, transparent 100%)",
          opacity: dividerProgress,
          transform: `translateY(${(1 - dividerProgress) * -8}px)`,
        }}
      />

      {/* 분할선 좌측 끝 마커 (작은 캡 — 영화 슬레이트 느낌) */}
      <div
        className="fixed z-25 pointer-events-none"
        style={{
          top: `${TOP_DIVIDER_VH}vh`,
          left: "5vw",
          width: "8px",
          height: "1px",
          background: "rgba(248,64,0,0.95)",
          transform: `translateY(-0.5px) translateX(${(1 - dividerProgress) * -20}px)`,
          opacity: dividerProgress,
        }}
      />

      {/* 헤드라인 + 본문 — 하단 섹션 내부 */}
      <div
        className="fixed z-30 pointer-events-none"
        style={{
          top: "58%",
          transform: "translateY(-50%)",
          left: "clamp(20px, 5vw, 84px)",
        }}
      >
        <div
          className="font-black leading-[0.98] tracking-[-0.025em]"
          style={{
            fontFamily:
              "'Pretendard', 'Apple SD Gothic Neo', system-ui, sans-serif",
            fontSize: "clamp(2rem, 5vw, 5.2rem)",
            maxWidth: "60vw",
          }}
        >
          <div
            className="text-white whitespace-nowrap"
            style={{
              opacity: l1,
              transform: `translateY(${(1 - l1) * 32}px)`,
            }}
          >
            영상 제작의 모든 순간
          </div>
          <div
            className="whitespace-nowrap"
            style={{
              opacity: l2,
              transform: `translateY(${(1 - l2) * 32}px)`,
              color: "#F84000",
              marginTop: "0.05em",
            }}
          >
            비디오모먼트
          </div>
        </div>

        <div
          className="mt-7 sm:mt-9 text-white/55 text-[11px] sm:text-xs tracking-[0.18em] uppercase font-mono leading-relaxed max-w-[300px]"
          style={{
            opacity: body,
            transform: `translateY(${(1 - body) * 20}px)`,
          }}
        >
          <div>광고 · 뮤직비디오 · 다큐멘터리</div>
          <div className="mt-1.5">기업홍보까지, 시네마틱 영상 프로덕션</div>
        </div>
      </div>
    </>
  );
}

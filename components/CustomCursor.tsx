"use client";

import { useEffect, useRef, useState } from "react";

const LERP_RING   = 0.1;
const LERP_DOT    = 0.1;
const DOT_DEFAULT = 13;
const DOT_HOVER   = 32;
const RING_SIZE   = 50;   // 링 크기

export default function CustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isTouch, setIsTouch] = useState(true); // SSR에서는 숨김

  useEffect(() => {
    setIsTouch(window.matchMedia("(pointer: coarse)").matches);
  }, []);

  useEffect(() => {
    if (isTouch) return;

    const dot  = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    document.body.classList.add("custom-cursor");

    let mouseX = -200, mouseY = -200;
    let ringX  = -200, ringY  = -200;
    let rafId: number;
    let hovering = false;
    let inLight  = false;
    let dotCurrent = DOT_DEFAULT;
    let dotTarget  = DOT_DEFAULT;

    const ACCENT = "#f94000";
    const WHITE  = "white";
    const WHITE_RING = "rgba(255, 255, 255, 0.75)";
    const ACCENT_RING = "rgba(249, 64, 0, 0.75)";

    const setColor = (light: boolean) => {
      dot.style.backgroundColor = light ? ACCENT : WHITE;
      ring.style.borderColor    = light ? ACCENT_RING : WHITE_RING;
    };

    const setDot = (size: number) => {
      dot.style.width      = `${size}px`;
      dot.style.height     = `${size}px`;
      dot.style.marginLeft = `-${size / 2}px`;
      dot.style.marginTop  = `-${size / 2}px`;
    };

    const applyDefault = () => {
      dotTarget          = DOT_DEFAULT;
      ring.style.opacity = "0.5";
    };
    const applyHover = () => {
      dotTarget          = DOT_HOVER;
      ring.style.opacity = "0";
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;

      const nowLight = !!(e.target as HTMLElement).closest("[data-cursor-light]");
      if (nowLight !== inLight) {
        inLight = nowLight;
        setColor(inLight);
      }

      startRaf();
    };

    const onMouseOver = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest(
        'a, button, input, textarea, select, [role="button"], [data-cursor="hover"]'
      );
      if (el) {
        if (!hovering) { hovering = true; applyHover(); }
        // 주황 배경 버튼 위에서는 흰색 커서로 복귀
        if (inLight && el.classList.contains("text-white")) {
          setColor(false);
        }
      }
    };
    const onMouseOut = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest(
        'a, button, input, textarea, select, [role="button"], [data-cursor="hover"]'
      );
      if (el) {
        if (hovering) { hovering = false; applyDefault(); }
        // 버튼에서 벗어나면 라이트 영역이면 다시 주황색으로
        if (inLight) setColor(true);
      }
    };

    // 클릭 시 dot이 링 안쪽까지 압력감으로 성장
    const onMouseDown = () => {
      dotTarget          = RING_SIZE - 6;
      ring.style.opacity = hovering ? "0.5" : "0.6";
    };
    const onMouseUp = () => {
      hovering ? applyHover() : applyDefault();
    };

    const onDocLeave = () => {
      dot.style.opacity  = "0";
      ring.style.opacity = "0";
    };
    const onDocEnter = () => {
      dot.style.opacity  = "1";
      if (!hovering) ring.style.opacity = "0.5";
    };

    // RAF 루프 — dot 크기 lerp + ring 위치 lerp
    let rafActive = true;
    const loop = () => {
      const dotDelta = Math.abs(dotTarget - dotCurrent);
      const ringDeltaX = Math.abs(mouseX - ringX);
      const ringDeltaY = Math.abs(mouseY - ringY);

      if (dotDelta < 0.5 && ringDeltaX < 0.5 && ringDeltaY < 0.5) {
        rafActive = false;
        return;
      }

      dotCurrent += (dotTarget - dotCurrent) * LERP_DOT;
      setDot(dotCurrent);

      ringX += (mouseX - ringX) * LERP_RING;
      ringY += (mouseY - ringY) * LERP_RING;
      ring.style.transform = `translate(${ringX}px, ${ringY}px)`;

      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    const startRaf = () => {
      if (!rafActive) {
        rafActive = true;
        rafId = requestAnimationFrame(loop);
      }
    };

    window.addEventListener("mousemove",    onMouseMove, { passive: true });
    window.addEventListener("mouseover",    onMouseOver, { passive: true });
    window.addEventListener("mouseout",     onMouseOut,  { passive: true });
    window.addEventListener("mousedown",    onMouseDown, { passive: true });
    window.addEventListener("mouseup",      onMouseUp,   { passive: true });
    document.addEventListener("mouseleave", onDocLeave,  { passive: true });
    document.addEventListener("mouseenter", onDocEnter,  { passive: true });

    return () => {
      document.body.classList.remove("custom-cursor");
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove",    onMouseMove);
      window.removeEventListener("mouseover",    onMouseOver);
      window.removeEventListener("mouseout",     onMouseOut);
      window.removeEventListener("mousedown",    onMouseDown);
      window.removeEventListener("mouseup",      onMouseUp);
      document.removeEventListener("mouseleave", onDocLeave);
      document.removeEventListener("mouseenter", onDocEnter);
    };
  }, [isTouch]);

  if (isTouch) return null;

  return (
    <>
      {/* 점 — RAF로 크기 보간, CSS transition 없음 */}
      <div
        ref={dotRef}
        style={{
          position:        "fixed",
          top:             0,
          left:            0,
          width:           DOT_DEFAULT,
          height:          DOT_DEFAULT,
          marginLeft:      -(DOT_DEFAULT / 2),
          marginTop:       -(DOT_DEFAULT / 2),
          borderRadius:    "50%",
          backgroundColor: "white",
          pointerEvents:   "none",
          zIndex:          99999,
          transition:      "opacity 0.25s ease, background-color 0.2s ease",
          willChange:      "transform, width, height",
        }}
      />

      {/* 링 — lerp 위치 추적, opacity만 CSS transition */}
      <div
        ref={ringRef}
        style={{
          position:     "fixed",
          top:          0,
          left:         0,
          width:        RING_SIZE,
          height:       RING_SIZE,
          marginLeft:   -(RING_SIZE / 2),
          marginTop:    -(RING_SIZE / 2),
          borderRadius: "50%",
          border:       "1.5px solid rgba(255, 255, 255, 0.75)",
          pointerEvents:"none",
          zIndex:       99998,
          opacity:      0.5,
          transition:   "opacity 0.2s ease, border-color 0.2s ease",
          willChange:   "transform",
        }}
      />
    </>
  );
}

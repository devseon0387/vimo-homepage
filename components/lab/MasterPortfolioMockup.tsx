'use client'

/**
 * 마스터 포트폴리오 목업 — Lusion *of_the_oak* 스타일.
 *
 * 인터랙션:
 *  - Lenis lerp 가로 스크롤
 *  - 슬라이드 간 패럴랙스 (배경/전경 다른 속도)
 *  - 텍스트 letter-by-letter reveal (첫 등장)
 *  - 영상 placeholder scale·opacity 스크롤 연동
 *  - 숫자 카운터 (in-view 발화)
 *  - 호버 마이크로 인터랙션
 *  - 상단 marquee 디테일
 */
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useSpring,
  useInView,
} from "framer-motion";
import Lenis from "lenis";

const TOTAL_SLIDES = 4;

/** SSR 안전한 viewport 너비 — mount 후 측정 + resize 추적 */
function useViewportWidth(): number {
  const [vw, setVw] = useState(1440); // SSR 기본값 — desktop 톤
  useEffect(() => {
    const update = () => setVw(window.innerWidth);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return vw;
}

export function MasterPortfolioMockup(): React.JSX.Element {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const scrollX = useMotionValue(0); // 가로 스크롤 위치 (px)
  const limitX = useMotionValue(1); // 총 스크롤 가능 범위 (px)
  const [progress, setProgress] = useState(0);
  const vw = useViewportWidth();

  useEffect(() => {
    if (!wrapperRef.current || !trackRef.current) return;

    const lenis = new Lenis({
      wrapper: wrapperRef.current,
      content: trackRef.current,
      orientation: "horizontal",
      gestureOrientation: "both",
      smoothWheel: true,
      syncTouch: true,
      lerp: 0.08,
      duration: 1.2,
    });

    lenisRef.current = lenis;

    let rafId = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    const onScroll = ({ scroll, limit }: { scroll: number; limit: number }) => {
      scrollX.set(scroll);
      limitX.set(Math.max(1, limit));
      if (limit > 0) setProgress(scroll / limit);
    };
    lenis.on("scroll", onScroll);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [scrollX, limitX]);

  const goToSlide = (idx: number) => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    lenis.scrollTo(idx * window.innerWidth, { duration: 1.4 });
  };

  const activeIdx = Math.min(
    TOTAL_SLIDES - 1,
    Math.max(0, Math.round(progress * (TOTAL_SLIDES - 1)))
  );

  return (
    <main className="h-screen w-screen overflow-hidden bg-black text-white relative">
      {/* === 상단 marquee — atmospheric 텍스트 스트립 === */}
      <Marquee />

      {/* === 상단 고정 네비 === */}
      <header className="fixed top-10 left-0 right-0 z-30 px-6 py-4 flex items-center justify-between pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[var(--color-accent)] font-bold text-lg pointer-events-auto tracking-tight"
        >
          VIDEOMOMENT
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex items-center gap-2 pointer-events-auto"
        >
          <NavButton>← BACK</NavButton>
          <NavButton primary>LET&apos;S TALK</NavButton>
          <NavButton>MENU</NavButton>
        </motion.div>
      </header>

      {/* === Lenis 래퍼 === */}
      <div
        ref={wrapperRef}
        className="h-full w-full overflow-hidden"
        style={{ scrollbarWidth: "none" }}
      >
        <div
          ref={trackRef}
          className="flex h-full"
          style={{ width: `${TOTAL_SLIDES * 100}vw` }}
        >
          <Slide1 scrollX={scrollX} vw={vw} />
          <Slide2 scrollX={scrollX} vw={vw} />
          <Slide3 scrollX={scrollX} vw={vw} />
          <Slide4 scrollX={scrollX} vw={vw} />
        </div>
      </div>

      {/* === 하단 인디케이터 === */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3 px-5 py-3 rounded-full bg-black/50 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-2">
          {Array.from({ length: TOTAL_SLIDES }).map((_, i) => (
            <button
              key={i}
              onClick={() => goToSlide(i)}
              className={`h-1 rounded-full transition-all duration-500 ${
                activeIdx === i
                  ? "bg-[var(--color-accent)] w-8"
                  : "bg-white/30 hover:bg-white/50 w-4"
              }`}
              aria-label={`슬라이드 ${i + 1}`}
            />
          ))}
        </div>
        <div className="ml-2 w-32 h-[2px] rounded-full bg-white/10 overflow-hidden">
          <motion.div
            className="h-full bg-[var(--color-accent)] origin-left"
            style={{
              scaleX: useTransform(scrollX, (v) => v / Math.max(1, limitX.get())),
            }}
          />
        </div>
        <div className="ml-1 text-[10px] font-mono text-white/50 tracking-wider tabular-nums">
          {(progress * 100).toFixed(0).padStart(2, "0")}%
        </div>
      </div>

      <div className="fixed bottom-8 left-8 z-30 text-[10px] font-mono text-white/40 tracking-wider">
        SCROLL · 휠로 가로 이동
      </div>
      <div className="fixed bottom-8 right-8 z-30 text-[10px] font-mono text-white/40 tracking-wider">
        {progress > 0.95 ? "END" : "NEXT →"}
      </div>
    </main>
  );
}

/* ───────────────────────── 슬라이드 1: 인트로 ───────────────────────── */
function Slide1({
  scrollX,
  vw,
}: {
  scrollX: ReturnType<typeof useMotionValue<number>>;
  vw: number;
}): React.JSX.Element {
  // 패럴랙스 — 텍스트가 영상보다 *천천히* 움직임 (스크롤 시 텍스트가 살짝 뒤로 처지는 효과)
  const textX = useTransform(scrollX, (v) => -v * 0.15);
  const videoScale = useTransform(scrollX, [0, vw], [1, 0.95]);
  const videoOpacity = useTransform(scrollX, [0, vw], [1, 0.6]);

  return (
    <Slide>
      <div className="grid grid-cols-12 gap-8 h-full px-16 py-24">
        <motion.div
          style={{ x: textX }}
          className="col-span-4 flex flex-col justify-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-[var(--color-accent)] text-[11px] tracking-[0.2em] mb-6"
          >
            MASTER PORTFOLIO
          </motion.div>

          {/* letter-by-letter reveal */}
          <h1 className="font-bold text-7xl mb-6 tracking-tight leading-[0.95]">
            <RevealText text="프로젝트" delay={0.4} />
            <br />
            <RevealText text="이름" delay={0.55} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-white/60 text-[13px] leading-relaxed mb-8 max-w-md"
          >
            이 자리에 프로젝트 한 줄 설명이 들어갑니다. 무엇을 만들었고, 왜 만들었고,
            어떤 결과를 만들었는지의 200~300자 정도 introduction.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.95 }}
            className="grid grid-cols-2 gap-4 mb-8 text-[11px]"
          >
            <div>
              <div className="text-[var(--color-accent)] mb-2 tracking-[0.15em]">SERVICES</div>
              <ul className="space-y-1 text-white/70">
                <li>Concept</li>
                <li>Web Design</li>
                <li>Web Development</li>
                <li>3D Design</li>
                <li>WebGL</li>
                <li>Animation</li>
              </ul>
            </div>
            <div>
              <div className="text-[var(--color-accent)] mb-2 tracking-[0.15em]">LINKS</div>
              <ul className="space-y-1 text-white/70">
                <li>Live Site</li>
                <li>Awwwards SOTD</li>
                <li>Product Hunt</li>
                <li>GitHub</li>
              </ul>
            </div>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            whileHover={{ scale: 1.04, x: 4 }}
            whileTap={{ scale: 0.96 }}
            className="self-start px-6 py-3 rounded-full bg-white text-black text-[12px] font-bold transition"
          >
            LAUNCH PROJECT →
          </motion.button>
        </motion.div>

        <motion.div
          style={{ scale: videoScale, opacity: videoOpacity }}
          className="col-span-8 flex items-center"
        >
          <VideoPlaceholder
            label="메인 시그니처 영상"
            description="프로젝트의 메인 비주얼 (예: 제품 회전·인트로 모션 5~8초 루프)"
            aspectRatio="16/10"
            accent
          />
        </motion.div>
      </div>
    </Slide>
  );
}

/* ───────────────────────── 슬라이드 2: 큰 타이포 ───────────────────────── */
function Slide2({
  scrollX,
  vw,
}: {
  scrollX: ReturnType<typeof useMotionValue<number>>;
  vw: number;
}): React.JSX.Element {
  const w = vw;
  const slideProgress = useTransform(
    scrollX,
    [w * 0.5, w * 1, w * 1.5],
    [0, 0.5, 1]
  );

  // 텍스트 X — 슬라이드 들어올 때 살짝 뒤에서 등장
  const textX = useTransform(slideProgress, [0, 0.5, 1], [80, 0, -80]);
  const videoX = useTransform(slideProgress, [0, 0.5, 1], [-40, 0, 40]); // 반대 방향 패럴랙스

  return (
    <Slide>
      <div className="h-full flex items-center justify-center px-16 py-24 relative">
        <div className="grid grid-cols-12 gap-12 w-full">
          <motion.div style={{ x: textX }} className="col-span-7 flex items-center">
            <h2 className="font-black text-[180px] leading-[0.85] tracking-[-0.04em]">
              <RevealText text="ISN'T" delay={0} />
              <br />
              <RevealText text="JUST" delay={0.15} />
              <br />
              <span className="text-[var(--color-accent)]">
                <RevealText text="A WEBSITE" delay={0.3} />.
              </span>
            </h2>
          </motion.div>

          <motion.div
            style={{ x: videoX }}
            className="col-span-5 flex flex-col justify-center gap-6"
          >
            <VideoPlaceholder
              label="컨셉 영상"
              description="프로젝트의 핵심 컨셉을 보여주는 짧은 클립 (인물·환경·디테일)"
              aspectRatio="3/4"
            />
            <p className="text-white/60 text-[13px] leading-relaxed max-w-sm">
              큰 타이포 + 옆에 영상으로 *컨셉 강조*. Lusion 케이스 스터디의 특징적
              슬라이드 패턴.
            </p>
          </motion.div>
        </div>
      </div>
    </Slide>
  );
}

/* ───────────────────────── 슬라이드 3: 풀스크린 ───────────────────────── */
function Slide3({
  scrollX,
  vw,
}: {
  scrollX: ReturnType<typeof useMotionValue<number>>;
  vw: number;
}): React.JSX.Element {
  const w = vw;
  const slideProgress = useTransform(
    scrollX,
    [w * 1.5, w * 2, w * 2.5],
    [0, 0.5, 1]
  );

  // 풀스크린 영상 줌 인 → 줌 아웃 (들어올 때 1.05 → 정중앙 1.0 → 나갈 때 0.95)
  const videoScale = useTransform(slideProgress, [0, 0.5, 1], [1.05, 1.0, 0.95]);
  const captionY = useTransform(slideProgress, [0, 0.5, 1], [40, 0, -40]);
  const captionOpacity = useTransform(slideProgress, [0.2, 0.5, 0.8], [0, 1, 0]);

  return (
    <Slide>
      <div className="h-full w-full relative overflow-hidden">
        <motion.div style={{ scale: videoScale }} className="absolute inset-0">
          <VideoPlaceholder
            label="풀스크린 메인 영상"
            description="제품·결과물의 가장 임팩트 있는 모션 (예: 코스터 회전 같은 시그니처)"
            aspectRatio="full"
            fullBleed
            accent
          />
        </motion.div>

        <motion.div
          style={{ y: captionY, opacity: captionOpacity }}
          className="absolute bottom-12 left-16 z-10"
        >
          <div className="text-[var(--color-accent)] text-[11px] tracking-[0.2em] mb-2">
            03 — DEEP DIVE
          </div>
          <div className="text-white text-[24px] font-bold max-w-2xl">
            풀스크린 영상으로 디테일을 보여줍니다
          </div>
        </motion.div>
      </div>
    </Slide>
  );
}

/* ───────────────────────── 슬라이드 4: 결과 + 카운터 ───────────────────────── */
function Slide4({
  scrollX,
  vw,
}: {
  scrollX: ReturnType<typeof useMotionValue<number>>;
  vw: number;
}): React.JSX.Element {
  const w = vw;
  const slideProgress = useTransform(scrollX, [w * 2.5, w * 3], [0, 1]);
  const sidebarX = useTransform(slideProgress, [0, 1], [-30, 0]);
  const videoScale = useTransform(slideProgress, [0, 1], [0.95, 1]);

  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { amount: 0.5, once: false });

  return (
    <Slide>
      <div ref={sectionRef} className="h-full grid grid-cols-12 gap-8 px-16 py-24">
        <motion.div
          style={{ x: sidebarX }}
          className="col-span-3 flex flex-col justify-between"
        >
          <div>
            <div className="text-[var(--color-accent)] text-[11px] tracking-[0.2em] mb-6">
              04 — RESULT
            </div>
            <h3 className="font-bold text-3xl mb-4 leading-tight">결과·임팩트</h3>
            <p className="text-white/60 text-[12px] leading-relaxed mb-8">
              프로젝트 결과·수상·임팩트·클라이언트 코멘트
            </p>
          </div>

          <div className="space-y-4 text-[11px]">
            <div className="border-l-2 border-[var(--color-accent)] pl-3">
              <div className="text-white/40 mb-1">VIEWS</div>
              <div className="font-bold text-3xl tabular-nums">
                <Counter to={2.3} suffix="M" decimals={1} active={inView} />
              </div>
            </div>
            <div className="border-l-2 border-[var(--color-accent)] pl-3">
              <div className="text-white/40 mb-1">CLIENTS</div>
              <div className="font-bold text-3xl tabular-nums">
                <Counter to={47} active={inView} />
              </div>
            </div>
            <div className="border-l-2 border-[var(--color-accent)] pl-3">
              <div className="text-white/40 mb-1">AWARDS</div>
              <div className="font-bold text-lg">SOTD · FWA · CSSDA</div>
            </div>
          </div>
        </motion.div>

        <motion.div style={{ scale: videoScale }} className="col-span-9 flex items-center">
          <VideoPlaceholder
            label="인터뷰 / 메이킹 영상"
            description="클라이언트·디렉터 인터뷰 또는 비하인드"
            aspectRatio="16/9"
          />
        </motion.div>
      </div>
    </Slide>
  );
}

/* ───────────────────────── 헬퍼 컴포넌트 ───────────────────────── */

function Slide({ children }: { children: React.ReactNode }): React.JSX.Element {
  return <section className="flex-shrink-0 w-screen h-full">{children}</section>;
}

/** 글자 단위로 fade·slide-up reveal */
function RevealText({
  text,
  delay = 0,
}: {
  text: string;
  delay?: number;
}): React.JSX.Element {
  return (
    <span className="inline-block">
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ opacity: 0, y: "0.6em" }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: delay + i * 0.04,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {ch === " " ? " " : ch}
        </motion.span>
      ))}
    </span>
  );
}

/** 0 → to까지 부드럽게 증가하는 카운터 */
function Counter({
  to,
  decimals = 0,
  suffix = "",
  active,
}: {
  to: number;
  decimals?: number;
  suffix?: string;
  active: boolean;
}): React.JSX.Element {
  const count = useMotionValue(0);
  const smooth = useSpring(count, { duration: 1.6, bounce: 0 });
  const display = useTransform(smooth, (v) => v.toFixed(decimals) + suffix);
  const [text, setText] = useState("0" + suffix);

  useEffect(() => {
    if (active) count.set(to);
    else count.set(0);
  }, [active, to, count]);

  useEffect(() => {
    return display.on("change", (v) => setText(v));
  }, [display]);

  return <>{text}</>;
}

/** 호버 마이크로 인터랙션이 있는 nav 버튼 */
function NavButton({
  children,
  primary = false,
}: {
  children: React.ReactNode;
  primary?: boolean;
}): React.JSX.Element {
  return (
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      className={
        primary
          ? "px-4 py-2 rounded-full bg-white text-black text-[12px] font-bold"
          : "px-4 py-2 rounded-full bg-white/10 backdrop-blur-md text-[12px] font-medium hover:bg-white/20 transition"
      }
    >
      {children}
    </motion.button>
  );
}

/** 상단 marquee 디테일 */
function Marquee(): React.JSX.Element {
  return (
    <div className="absolute top-0 left-0 right-0 z-20 overflow-hidden bg-[var(--color-accent)]/10 border-b border-white/5 h-7 flex items-center">
      <motion.div
        className="flex gap-12 text-[10px] font-mono tracking-[0.25em] text-white/40 whitespace-nowrap pl-4"
        animate={{ x: [0, -1000] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
      >
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i}>
            VIDEOMOMENT · MASTER PORTFOLIO 2026 · SCROLL TO EXPLORE · CASE STUDY · OF THE WEEK ·
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/** 영상/이미지 placeholder */
function VideoPlaceholder({
  label,
  description,
  aspectRatio = "16/9",
  fullBleed = false,
  accent = false,
}: {
  label: string;
  description: string;
  aspectRatio?: "16/9" | "16/10" | "3/4" | "1/1" | "full";
  fullBleed?: boolean;
  accent?: boolean;
}): React.JSX.Element {
  const aspect =
    aspectRatio === "full"
      ? ""
      : aspectRatio === "16/10"
      ? "aspect-[16/10]"
      : aspectRatio === "3/4"
      ? "aspect-[3/4]"
      : aspectRatio === "1/1"
      ? "aspect-square"
      : "aspect-video";

  const container = fullBleed ? "absolute inset-0" : `relative w-full ${aspect}`;

  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.4 }}
      className={`${container} overflow-hidden rounded-2xl ${
        accent
          ? "bg-gradient-to-br from-[var(--color-accent)]/30 via-zinc-900 to-black"
          : "bg-gradient-to-br from-zinc-800 via-zinc-900 to-black"
      } border border-white/5`}
    >
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(0deg, transparent 24%, rgba(255,255,255,0.05) 25%, rgba(255,255,255,0.05) 26%, transparent 27%, transparent 74%, rgba(255,255,255,0.05) 75%, rgba(255,255,255,0.05) 76%, transparent 77%, transparent), linear-gradient(90deg, transparent 24%, rgba(255,255,255,0.05) 25%, rgba(255,255,255,0.05) 26%, transparent 27%, transparent 74%, rgba(255,255,255,0.05) 75%, rgba(255,255,255,0.05) 76%, transparent 77%, transparent)",
          backgroundSize: "50px 50px",
        }}
      />

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
        {/* breathing 애니메이션 */}
        <motion.div
          animate={{ scale: [1, 1.06, 1] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          className="w-16 h-16 rounded-full bg-white/10 backdrop-blur flex items-center justify-center mb-4"
        >
          <svg className="w-7 h-7 text-white/70" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </motion.div>
        <div className="text-white/90 font-bold text-lg mb-2 tracking-tight">{label}</div>
        <div className="text-white/40 text-[12px] leading-relaxed max-w-md">{description}</div>
        <div className="mt-4 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[9px] font-mono tracking-wider text-white/40 uppercase">
          autoplay · loop · muted
        </div>
      </div>

      <div className="absolute top-3 right-3 px-2 py-1 rounded bg-black/60 backdrop-blur text-[9px] font-mono text-white/50">
        {aspectRatio === "full" ? "FULL" : aspectRatio}
      </div>
    </motion.div>
  );
}

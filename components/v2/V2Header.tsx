import Image from "next/image";

export function V2Header() {
  return (
    <header className="relative z-20 flex items-center justify-between px-6 sm:px-10 lg:px-12 pt-6 sm:pt-8">
      {/* Logo: 마크 + 워드마크 */}
      <div className="flex items-center gap-3">
        <Image
          src="/logo.png"
          alt="비디오모먼트 로고"
          width={36}
          height={29}
          priority
          className="h-7 sm:h-8 w-auto"
        />
        <div className="flex flex-col leading-none">
          <span className="text-[9px] sm:text-[10px] tracking-[0.3em] text-[#0a0a0a]/45 mb-0.5">
            STUDIO ─
          </span>
          <span className="text-sm sm:text-base font-black tracking-[0.16em]">
            VIDEOMOMENT
          </span>
        </div>
      </div>

      {/* Right cluster */}
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          className="px-4 sm:px-5 h-9 sm:h-10 rounded-full border border-[#0a0a0a]/20 text-[#0a0a0a]/60 text-xs sm:text-sm tracking-wide hover:border-[#0a0a0a]/40 hover:text-[#0a0a0a] transition-colors"
          aria-label="Get a quote"
        >
          ─
        </button>
        <button
          type="button"
          className="px-5 sm:px-6 h-9 sm:h-10 rounded-full bg-[#0a0a0a] text-white text-xs sm:text-sm font-medium tracking-wide hover:bg-[#1a1a1a] transition-colors"
        >
          LET&apos;S TALK
        </button>
        <button
          type="button"
          className="px-5 sm:px-6 h-9 sm:h-10 rounded-full border border-[#0a0a0a]/15 text-xs sm:text-sm tracking-wide hover:border-[#0a0a0a]/40 transition-colors"
        >
          MENU <span className="opacity-50 ml-0.5">·</span>·
        </button>
      </div>
    </header>
  );
}

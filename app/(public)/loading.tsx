export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border-2 border-white/10 border-t-[#e63946] rounded-full animate-spin" />
        <span className="text-[#999999] text-sm">로딩 중...</span>
      </div>
    </div>
  );
}

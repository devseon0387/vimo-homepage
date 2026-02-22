import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-[#0a0a0a] text-center">
      <h1 className="text-7xl sm:text-8xl font-bold text-[#e63946] mb-4">404</h1>
      <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
        페이지를 찾을 수 없습니다
      </h2>
      <p className="text-[#999999] text-base max-w-md mb-8 leading-relaxed">
        요청하신 페이지가 존재하지 않거나 이동되었을 수 있습니다.
      </p>
      <Link
        href="/"
        className="inline-block px-8 py-3.5 bg-[#e63946] hover:bg-[#c1121f] text-white font-medium rounded-full transition-colors duration-300"
      >
        홈으로 돌아가기
      </Link>
    </div>
  );
}

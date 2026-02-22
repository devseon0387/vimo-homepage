"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (process.env.NODE_ENV === "production") {
      // Sentry 등 에러 리포팅 서비스 연동 시 여기에 추가
      // e.g. Sentry.captureException(error);
    }
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-[#0a0a0a] text-center">
      <div className="w-16 h-16 rounded-full bg-[#e63946]/15 flex items-center justify-center mb-6">
        <svg
          className="w-8 h-8 text-[#e63946]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
          />
        </svg>
      </div>
      <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">
        문제가 발생했습니다
      </h2>
      <p className="text-[#999999] text-base max-w-md mb-8 leading-relaxed">
        일시적인 오류가 발생했습니다. 다시 시도해주세요.
      </p>
      <button
        onClick={reset}
        className="inline-block px-8 py-3.5 bg-[#e63946] hover:bg-[#c1121f] text-white font-medium rounded-full transition-colors duration-300"
      >
        다시 시도하기
      </button>
    </div>
  );
}

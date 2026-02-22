"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminNavbar() {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
  };

  return (
    <nav className="border-b border-white/10 bg-[#1a1a1a]">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/admin" className="text-xl font-bold">
          Video<span className="text-[#e63946]">Moment</span>
          <span className="ml-2 text-xs text-[#888888] font-normal">Admin</span>
        </Link>
        <div className="flex items-center gap-4">
          <a
            href="https://analytics.google.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#888888] hover:text-white transition-colors"
          >
            방문자 분석 ↗
          </a>
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#888888] hover:text-white transition-colors"
          >
            사이트 보기 ↗
          </Link>
          <button
            onClick={handleLogout}
            className="px-4 py-2 text-sm border border-white/20 hover:border-[#e63946] hover:text-[#e63946] rounded-lg transition-colors"
          >
            로그아웃
          </button>
        </div>
      </div>
    </nav>
  );
}

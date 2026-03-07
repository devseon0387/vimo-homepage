"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import Image from "next/image";
import type { PortfolioItem } from "@/data/portfolio";
import { getYoutubeThumbnail } from "@/data/portfolio";
import { supabase } from "@/lib/supabase";

interface Props {
  selected: PortfolioItem[];
  onConfirm: (items: PortfolioItem[]) => void;
  onClose: () => void;
}

const MAX = 3;

export default function PortfolioReferenceModal({ selected, onConfirm, onClose }: Props) {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [categories, setCategories] = useState<string[]>(["전체"]);
  const [localSelected, setLocalSelected] = useState<PortfolioItem[]>(selected);
  const [category, setCategory] = useState("전체");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let cancelled = false;
    supabase
      .from("portfolio_items")
      .select("*")
      .eq("is_published", true)
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: false })
      .then(({ data, error }) => {
        if (cancelled) return;
        if (error || !data) {
          setLoading(false);
          setFetchError(true);
          return;
        }
        const withThumbnails = data.map((item) => ({
          ...item,
          thumbnail: getYoutubeThumbnail(item.youtube_url),
        }));
        setItems(withThumbnails as PortfolioItem[]);
        const unique = [...new Set(data.map((item) => item.category as string))].sort();
        setCategories(["전체", ...unique]);
        setLoading(false);
        setTimeout(() => searchRef.current?.focus(), 100);
      });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") { onClose(); return; }
      // 포커스 트랩
      if (e.key === "Tab" && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) { e.preventDefault(); last.focus(); }
        } else {
          if (document.activeElement === last) { e.preventDefault(); first.focus(); }
        }
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const filtered = items.filter((item) => {
    const matchCat = category === "전체" || item.category === category;
    const q = query.trim().toLowerCase();
    const matchQuery = !q ||
      item.title.toLowerCase().includes(q) ||
      item.client.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  const toggle = (item: PortfolioItem) => {
    setLocalSelected((prev) => {
      const exists = prev.find((p) => p.id === item.id);
      if (exists) return prev.filter((p) => p.id !== item.id);
      if (prev.length >= MAX) return prev;
      return [...prev, item];
    });
  };

  const isSelected = (id: string) => localSelected.some((p) => p.id === id);
  const isFull = localSelected.length >= MAX;

  // grid key changes → triggers stagger re-animation
  const gridKey = `${category}-${query}`;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="레퍼런스 선택"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      {/* Backdrop */}
      <motion.div
        initial={{ backdropFilter: "blur(0px)" }}
        animate={{ backdropFilter: "blur(8px)" }}
        exit={{ backdropFilter: "blur(0px)" }}
        transition={{ duration: 0.25 }}
        className="absolute inset-0 bg-black/65"
      />

      {/* Panel */}
      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.95, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 16 }}
        transition={{
          layout: { type: "spring", stiffness: 280, damping: 28 },
          opacity: { duration: 0.2 },
          scale: { type: "spring", stiffness: 380, damping: 30 },
          y: { type: "spring", stiffness: 380, damping: 30 },
        }}
        ref={panelRef}
        data-cursor-light
        className="relative bg-[#f5f5f5] border border-black/5 rounded-2xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl shadow-black/20 text-[#1a1a1a]"
      >
        {/* Header */}
        <motion.div layout className="px-4 sm:px-6 pt-4 sm:pt-6 pb-4 shrink-0">
          <div className="flex items-start justify-between mb-5">
            <div>
              <h2 className="font-semibold text-[17px] text-[#1a1a1a]">레퍼런스 선택</h2>
              <p className="text-[#888] text-xs mt-1">
                마음에 드는 작업물을 골라주세요&nbsp;
                <span className={`font-medium ${localSelected.length >= MAX ? "text-accent" : "text-[#888]"}`}>
                  ({localSelected.length}/{MAX})
                </span>
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-black/5 text-[#aaa] hover:text-[#333] transition-colors -mt-1"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* 검색 */}
          <div className="relative mb-4">
            <svg
              className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#bbb] pointer-events-none"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              ref={searchRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="제목, 클라이언트 검색..."
              className="w-full bg-white border border-[#ddd] rounded-xl pl-10 pr-4 py-2.5 text-[14px] text-[#1a1a1a] placeholder:text-[#999] focus:outline-none focus:border-accent/50 focus:bg-white transition-all duration-200"
            />
            <AnimatePresence>
              {query && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  type="button"
                  onClick={() => setQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#bbb] hover:text-[#666] transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </motion.button>
              )}
            </AnimatePresence>
          </div>

          {/* Category Tabs */}
          <LayoutGroup>
            <div className="flex gap-1.5 overflow-x-auto scrollbar-hide">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`relative shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 ${
                    category === cat ? "text-white" : "text-[#888] hover:text-[#333]"
                  }`}
                >
                  {category === cat && (
                    <motion.span
                      layoutId="tab-pill"
                      className="absolute inset-0 bg-accent rounded-full"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              ))}
            </div>
          </LayoutGroup>
        </motion.div>

        {/* Divider */}
        <div className="h-px bg-black/5 mx-6" />

        {/* Grid */}
        <div className="overflow-y-auto px-4 sm:px-6 py-4 sm:py-5 flex-1 min-h-0">
          {loading ? (
            <div className="flex items-center justify-center h-40 gap-2 text-[#888] text-sm">
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="inline-block w-4 h-4 border-2 border-black/10 border-t-accent rounded-full"
              />
              불러오는 중...
            </div>
          ) : fetchError ? (
            <div className="flex flex-col items-center justify-center h-40 text-[#888] text-sm gap-3">
              <svg className="w-8 h-8 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
              </svg>
              <p>포트폴리오를 불러오지 못했습니다</p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="text-accent text-xs hover:underline"
              >
                다시 시도
              </button>
            </div>
          ) : filtered.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center h-40 text-[#888] text-sm gap-2"
            >
              <svg className="w-8 h-8 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <p>검색 결과가 없습니다</p>
            </motion.div>
          ) : (
            <motion.div
              key={gridKey}
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3"
            >
              {filtered.map((item, i) => {
                const sel = isSelected(item.id);
                const disabled = isFull && !sel;
                return (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2 }}
                    type="button"
                    onClick={() => !disabled && toggle(item)}
                    className={`relative rounded-xl overflow-hidden text-left transition-all duration-200 ${
                      disabled ? "opacity-35 cursor-not-allowed" : "cursor-pointer"
                    } ${sel
                      ? "ring-2 ring-accent shadow-lg shadow-accent/20"
                      : "ring-1 ring-black/10 hover:ring-black/20"
                    }`}
                  >
                    {/* Thumbnail */}
                    <div className="aspect-video bg-white/5 relative overflow-hidden">
                      <Image
                        src={item.thumbnail || ""}
                        alt={item.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                        className={`object-cover transition-transform duration-300 ${
                          !disabled ? "group-hover:scale-105" : ""
                        }`}
                      />

                      {/* 선택 오버레이 */}
                      <AnimatePresence>
                        {sel && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.15 }}
                            className="absolute inset-0 bg-accent/25 flex items-center justify-center"
                          >
                            <motion.div
                              initial={{ scale: 0, rotate: -15 }}
                              animate={{ scale: 1, rotate: 0 }}
                              exit={{ scale: 0, rotate: 15 }}
                              transition={{ type: "spring", stiffness: 500, damping: 28 }}
                              className="w-8 h-8 rounded-full bg-accent flex items-center justify-center shadow-lg"
                            >
                              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                              </svg>
                            </motion.div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* 카테고리 뱃지 */}
                      <span className="absolute top-2 left-2 bg-black/55 backdrop-blur-sm text-white text-[10px] px-2 py-0.5 rounded-full">
                        {item.category}
                      </span>
                    </div>

                    {/* Info */}
                    <div className={`p-3 transition-colors duration-200 ${sel ? "bg-accent/10" : "bg-white"}`}>
                      <p className="text-[13px] font-medium leading-snug line-clamp-1 text-[#1a1a1a]">{item.title}</p>
                      <p className="text-[#888] text-[11px] mt-0.5 line-clamp-1">{item.client}</p>
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 sm:px-6 py-3 sm:py-4 border-t border-black/5 flex items-center justify-between gap-3 shrink-0">
          <AnimatePresence mode="wait">
            {localSelected.length === 0 ? (
              <motion.p
                key="empty"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.15 }}
                className="text-[#888] text-xs"
              >
                선택한 항목이 없습니다
              </motion.p>
            ) : (
              <motion.div
                key="selected"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.15 }}
                className="flex items-center gap-1.5 flex-wrap"
              >
                {localSelected.map((p) => (
                  <span key={p.id} className="text-xs bg-accent/15 text-accent px-2 py-0.5 rounded-full">
                    {p.title}
                  </span>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex gap-2 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm text-[#888] hover:text-[#333] hover:bg-black/5 transition-colors"
            >
              취소
            </button>
            <button
              type="button"
              onClick={() => { onConfirm(localSelected); onClose(); }}
              className="px-5 py-2 rounded-lg text-sm bg-accent hover:bg-accent-hover text-white font-medium transition-all duration-200 hover:shadow-md hover:shadow-accent/25"
            >
              확인
              {localSelected.length > 0 && (
                <span className="ml-1.5 bg-white/20 text-[11px] px-1.5 py-0.5 rounded-full">
                  {localSelected.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

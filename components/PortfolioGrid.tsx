"use client";

import { useState, useCallback } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { PortfolioItem } from "@/data/portfolio";
import CategoryFilter from "./CategoryFilter";
import PortfolioCard from "./PortfolioCard";
import VideoModal from "./VideoModal";

interface PortfolioGridProps {
  items: PortfolioItem[];
  categories?: string[];
  showFilter?: boolean;
}

export default function PortfolioGrid({
  items,
  categories: catsProp,
  showFilter = true,
}: PortfolioGridProps) {
  // categories prop이 없으면 아이템에서 추출
  const categories = catsProp ?? ["전체", ...Array.from(new Set(items.map(i => i.category).filter(Boolean)))];

  const router = useRouter();
  const searchParams = useSearchParams();
  const paramCategory = searchParams.get("category");
  const initialCategory = paramCategory && categories.includes(paramCategory) ? paramCategory : "전체";

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

  const handleCategorySelect = useCallback((category: string) => {
    setSelectedCategory(category);
    const params = new URLSearchParams(searchParams.toString());
    if (category === "전체") {
      params.delete("category");
    } else {
      params.set("category", category);
    }
    const qs = params.toString();
    router.replace(qs ? `?${qs}` : window.location.pathname, { scroll: false });
  }, [router, searchParams]);

  const filteredItems =
    selectedCategory === "전체"
      ? items
      : items.filter((item) => item.category === selectedCategory);

  return (
    <>
      {showFilter && (
        <div className="mb-10">
          <CategoryFilter
            categories={categories}
            selected={selectedCategory}
            onSelect={handleCategorySelect}
          />
        </div>
      )}

      {filteredItems.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-20 text-center"
        >
          <svg className="w-12 h-12 text-muted/30 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
              d="M15.75 10.5l4.72-4.72a.75.75 0 011.28.53v11.38a.75.75 0 01-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 002.25-2.25v-9a2.25 2.25 0 00-2.25-2.25h-9A2.25 2.25 0 002.25 7.5v9a2.25 2.25 0 002.25 2.25z" />
          </svg>
          <p className="text-muted text-sm">해당 카테고리에 작품이 없습니다</p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredItems.map((item, index) => (
            <PortfolioCard
              key={`${selectedCategory}-${item.id}`}
              item={item}
              onSelect={setSelectedItem}
              index={index}
            />
          ))}
        </div>
      )}

      <VideoModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </>
  );
}

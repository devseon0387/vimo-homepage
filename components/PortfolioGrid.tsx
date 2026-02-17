"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PortfolioItem, Category, categories } from "@/data/portfolio";
import CategoryFilter from "./CategoryFilter";
import PortfolioCard from "./PortfolioCard";
import VideoModal from "./VideoModal";

interface PortfolioGridProps {
  items: PortfolioItem[];
  showFilter?: boolean;
}

export default function PortfolioGrid({
  items,
  showFilter = true,
}: PortfolioGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<Category>("전체");
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);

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
            onSelect={setSelectedCategory}
          />
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item, index) => (
          <PortfolioCard
            key={`${selectedCategory}-${item.id}`}
            item={item}
            onSelect={setSelectedItem}
            index={index}
          />
        ))}
      </div>

      <VideoModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </>
  );
}

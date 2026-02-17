"use client";

import { motion } from "framer-motion";
import { Category } from "@/data/portfolio";

interface CategoryFilterProps {
  categories: Category[];
  selected: Category;
  onSelect: (category: Category) => void;
}

export default function CategoryFilter({
  categories,
  selected,
  onSelect,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-3 justify-center">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelect(category)}
          className={`relative px-6 py-2.5 rounded-full text-sm font-medium transition-colors ${
            selected === category
              ? "text-white"
              : "bg-surface-light text-muted hover:text-foreground"
          }`}
        >
          {selected === category && (
            <motion.div
              layoutId="category-bg"
              className="absolute inset-0 bg-accent rounded-full"
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
          <span className="relative z-10">{category}</span>
        </button>
      ))}
    </div>
  );
}

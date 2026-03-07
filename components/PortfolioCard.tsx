"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { PortfolioItem, getYoutubeThumbnail } from "@/data/portfolio";

interface PortfolioCardProps {
  item: PortfolioItem;
  onSelect: (item: PortfolioItem) => void;
  index?: number;
}

export default function PortfolioCard({
  item,
  onSelect,
  index = 0,
}: PortfolioCardProps) {
  const [imgSrc, setImgSrc] = useState(getYoutubeThumbnail(item.youtube_url));

  return (
    <motion.button
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, delay: index * 0.04, ease: "easeOut" }}
      whileHover={{ y: -6 }}
      onClick={() => onSelect(item)}
      className="group relative overflow-hidden rounded-xl bg-surface cursor-pointer text-left w-full"
    >
      {/* Glow effect on hover */}
      <div className="absolute -inset-0.5 bg-gradient-to-b from-accent/20 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-md" />

      <div className="relative bg-surface rounded-xl overflow-hidden">
        {/* Thumbnail */}
        <div className="relative aspect-video overflow-hidden">
          <Image
            src={imgSrc}
            alt={item.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-[1.06]"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            onError={() => setImgSrc(getYoutubeThumbnail(item.youtube_url, "hq"))}
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Play icon overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
            <motion.div
              initial={false}
              whileHover={{ scale: 1.1 }}
              className="w-16 h-16 rounded-full bg-accent/90 backdrop-blur-sm flex items-center justify-center shadow-lg shadow-accent/30"
            >
              <svg
                className="w-7 h-7 text-white ml-1"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </motion.div>
          </div>
        </div>

        {/* Info */}
        <div className="p-5">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-accent text-xs font-semibold uppercase tracking-wider px-2 py-0.5 bg-accent/10 rounded-full">
              {item.category}
            </span>
          </div>
          <h3 className="text-foreground font-semibold text-lg group-hover:text-accent transition-colors duration-300">
            {item.title}
          </h3>
          <p className="text-muted text-sm mt-1">{item.client}</p>
        </div>
      </div>
    </motion.button>
  );
}

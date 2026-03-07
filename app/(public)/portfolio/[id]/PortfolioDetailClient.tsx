"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { PortfolioItem } from "@/data/portfolio";

interface Props {
  item: PortfolioItem;
  embedUrl: string;
  thumbnail: string;
}

export default function PortfolioDetailClient({ item, embedUrl, thumbnail }: Props) {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-28 lg:pb-24 px-4">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Video */}
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-black mb-8">
            {!playing ? (
              <button
                onClick={() => setPlaying(true)}
                className="relative w-full h-full group"
                aria-label="영상 재생"
              >
                {thumbnail && (
                  <Image
                    src={thumbnail}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 896px) 100vw, 896px"
                    priority
                  />
                )}
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-accent/90 backdrop-blur-sm flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <svg className="w-7 h-7 sm:w-8 sm:h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </button>
            ) : (
              <iframe
                src={`${embedUrl}?autoplay=1`}
                title={item.title}
                className="w-full h-full"
                allow="autoplay; picture-in-picture; fullscreen"
                allowFullScreen
              />
            )}
          </div>

          {/* Info */}
          <div className="flex items-center gap-3 mb-4">
            <span className="text-accent text-xs font-semibold uppercase tracking-wider px-3 py-1 bg-accent/10 rounded-full">
              {item.category}
            </span>
            {item.completed_at && (
              <span className="text-muted text-xs">
                {new Date(item.completed_at).getFullYear()}
              </span>
            )}
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold mb-2">{item.title}</h1>
          <p className="text-muted text-base mb-6">클라이언트: {item.client}</p>

          {item.description && (
            <p className="text-muted/80 text-sm leading-relaxed mb-8">{item.description}</p>
          )}

          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            포트폴리오 목록으로
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import TextReveal from "./animations/TextReveal";

export default function PortfolioPageHeader() {
  return (
    <div className="text-center mb-16">
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="inline-block text-accent text-sm font-semibold uppercase tracking-widest mb-4"
      >
        Our Works
      </motion.span>

      <TextReveal>
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
          포트<span className="text-accent">폴리오</span>
        </h1>
      </TextReveal>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="text-muted max-w-lg mx-auto text-base sm:text-lg"
      >
        비디오모먼트가 만들어 온 다양한 영상 작품들을 카테고리별로
        확인해보세요.
      </motion.p>
    </div>
  );
}

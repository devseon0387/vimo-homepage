"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function ClientsSection() {
  return (
    <section className="bg-[#0a0a0a] py-16 sm:py-20 px-4 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="text-center text-[#888888] text-sm font-medium uppercase tracking-widest mb-10"
        >
          Trusted by leading brands
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <Image
            src="/clients.png"
            alt="Samsung, KBS, POSCO, Sandbox, Kakao, Hyundai, LG Display 등 파트너사 로고"
            width={1920}
            height={500}
            className="w-full h-auto"
            priority
          />
        </motion.div>
      </div>
    </section>
  );
}

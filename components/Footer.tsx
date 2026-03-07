"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import MotionWrapper from "./animations/MotionWrapper";
import { staggerContainer, staggerItem } from "./animations/MotionWrapper";

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {/* Company Info */}
          <motion.div variants={staggerItem}>
            <div className="flex items-center gap-2 mb-4">
              <Image
                src="/logo-vm.png"
                alt="VideoMoment"
                width={120}
                height={40}
                className="h-7 w-auto"
              />
              <Image
                src="/logo-text.png"
                alt="VIDEOMOMENT"
                width={960}
                height={111}
                className="h-4 w-auto"
              />
            </div>
            <p className="text-muted/80 text-sm leading-relaxed">
              영상 제작의 모든 순간, 비디오모먼트.
              <br />
              비디오모먼트는 브랜드의 이야기를
              <br />
              영상으로 만듭니다.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={staggerItem}>
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider">
              바로가기
            </h4>
            <ul className="flex flex-col gap-2">
              {[
                { href: "/", label: "홈" },
                { href: "/portfolio", label: "포트폴리오" },
                { href: "/privacy", label: "개인정보처리방침" },
                { href: "/contact", label: "문의하기" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted text-sm hover:text-accent transition-colors duration-300 inline-flex items-center gap-1 group"
                  >
                    <span className="w-0 group-hover:w-3 h-px bg-accent transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact & SNS */}
          <motion.div variants={staggerItem}>
            <h4 className="text-sm font-semibold mb-4 uppercase tracking-wider">
              연락처
            </h4>
            <ul className="flex flex-col gap-2 text-muted text-sm">
              <li>서울특별시 강남구 테헤란로 123</li>
              <li>Tel: 02-1234-5678</li>
              <li>Email: hello@videomoment.kr</li>
            </ul>
            <div className="flex gap-4 mt-4">
              {[
                {
                  href: "https://youtube.com",
                  label: "YouTube",
                  path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
                },
                {
                  href: "https://instagram.com",
                  label: "Instagram",
                  path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z",
                },
                {
                  href: "https://vimeo.com",
                  label: "Vimeo",
                  path: "M23.977 6.416c-.105 2.338-1.739 5.543-4.894 9.609-3.268 4.247-6.026 6.37-8.29 6.37-1.409 0-2.578-1.294-3.553-3.881L5.322 11.4C4.603 8.816 3.834 7.522 3.01 7.522c-.179 0-.806.378-1.881 1.132L0 7.197a315.065 315.065 0 0 0 3.501-3.123C5.08 2.701 6.266 1.984 7.055 1.91c1.867-.18 3.016 1.1 3.447 3.838.465 2.953.789 4.789.971 5.507.539 2.45 1.131 3.674 1.776 3.674.502 0 1.256-.796 2.265-2.385 1.004-1.589 1.54-2.797 1.612-3.628.144-1.371-.395-2.061-1.614-2.061-.574 0-1.167.121-1.777.391 1.186-3.868 3.434-5.757 6.762-5.637 2.473.06 3.628 1.664 3.493 4.797l-.013.01z",
                },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted hover:text-accent transition-colors"
                  aria-label={social.label}
                  whileHover={{ scale: 1.2, y: -2 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d={social.path} />
                  </svg>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <MotionWrapper delay={0.3}>
          <div className="border-t border-white/5 mt-8 pt-8 text-center">
            <p className="text-muted/70 text-xs">
              &copy; {new Date().getFullYear()} VideoMoment. All rights
              reserved.
            </p>
          </div>
        </MotionWrapper>
      </div>
    </footer>
  );
}

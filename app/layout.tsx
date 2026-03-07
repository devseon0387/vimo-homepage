import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ViewTransitions } from "next-view-transitions";
import JsonLd from "@/components/JsonLd";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://videomoment.kr";

export const metadata: Metadata = {
  title: {
    default: "VideoMoment | 영상 제작의 모든 순간, 비디오모먼트",
    template: "%s | VideoMoment",
  },
  description:
    "비디오모먼트는 기업홍보, 정보성 콘텐츠, 예능형 콘텐츠, 모션그래픽까지 기획부터 완성까지 함께하는 영상 제작 프로덕션입니다.",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "VideoMoment",
    title: "VideoMoment | 영상 제작의 모든 순간, 비디오모먼트",
    description:
      "기업홍보, 정보성 콘텐츠, 예능형 콘텐츠, 모션그래픽까지 — 기획부터 완성까지 함께합니다.",
    url: SITE_URL,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "VideoMoment - 영상 프로덕션",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "VideoMoment | 영상 제작의 모든 순간, 비디오모먼트",
    description:
      "기업홍보, 정보성 콘텐츠, 예능형 콘텐츠, 모션그래픽까지 — 기획부터 완성까지 함께합니다.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ViewTransitions>
      <html lang="ko">
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
          <GoogleAnalytics />
          <JsonLd />
          {children}
        </body>
      </html>
    </ViewTransitions>
  );
}

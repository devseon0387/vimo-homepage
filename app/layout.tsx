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
    default: "VideoMoment | 순간을 영상으로, 감동을 현실로",
    template: "%s | VideoMoment",
  },
  description:
    "비디오모먼트는 브랜드의 이야기를 시네마틱 영상으로 만들어 잊을 수 없는 순간을 선사합니다. 광고, 뮤직비디오, 기업홍보 영상 제작.",
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "VideoMoment",
    title: "VideoMoment | 순간을 영상으로, 감동을 현실로",
    description:
      "광고, 뮤직비디오, 기업홍보 영상까지 — 클라이언트의 이야기를 시네마틱 영상으로 담아냅니다.",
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
    title: "VideoMoment | 순간을 영상으로, 감동을 현실로",
    description:
      "광고, 뮤직비디오, 기업홍보 영상까지 — 클라이언트의 이야기를 시네마틱 영상으로 담아냅니다.",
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

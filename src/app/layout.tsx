import type { Metadata } from "next";
import localFont from "next/font/local";
import { ScrollToTop } from "@/components/scroll-to-top";
import { profile } from "@/content/profile";
import "./globals.css";

// 사용 글자만 서브셋한 파일 — 카피 수정 후 `node scripts/subset-font.mjs` 재실행 필수
const pretendard = localFont({
  src: "../fonts/PretendardSubset.woff2",
  display: "swap",
  weight: "45 920",
  variable: "--font-pretendard",
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: "성진혁 | Product Engineer · Backend Developer",
    template: "%s",
  },
  description:
    "사용자 문제에서 출발해 화면부터 서버까지 직접 만들고, 동시성 · 정합성 · 조회 성능을 측정해 검증하는 개발자 성진혁의 포트폴리오",
  openGraph: {
    title: "성진혁 | Product Engineer · Backend Developer",
    description:
      "FinMate · My ETA · Concert Booking · Realtime Chat의 제품 스토리와 엔지니어링 과제 해결을 근거와 함께 정리한 포트폴리오",
    type: "website",
    locale: "ko_KR",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className={pretendard.variable}>
      <body className="font-sans antialiased">
        <ScrollToTop />
        {children}
      </body>
    </html>
  );
}

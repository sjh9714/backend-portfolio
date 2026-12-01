"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Next.js App Router에서 sticky 헤더가 있을 때 페이지 전환 시
 * 첫 일반 요소(<main>)로 오프셋 스크롤되는 문제를 막고,
 * 해시(#work 등)가 없는 모든 라우트 이동에서 정확히 최상단(y = 0)으로 이동한다.
 */
export function ScrollToTop() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}

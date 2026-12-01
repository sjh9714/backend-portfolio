import { Photo } from "@/components/photo";
import type { DemoScreen } from "@/content/types";

interface DeviceFrameProps {
  screen: DemoScreen;
  /** 주소창에 표시할 짧은 라벨 (데스크톱 브라우저 목업 전용) */
  urlLabel?: string;
  /** 사이즈 축소 변형 (홈 카드 2장 배치 등) */
  compact?: boolean;
  priority?: boolean;
}

/**
 * 실제 앱 화면을 깔끔한 모바일 베젤 또는 미니멀 브라우저 창에 담아 보여 준다.
 */
export function DeviceFrame({
  screen,
  urlLabel,
  compact = false,
  priority = false,
}: DeviceFrameProps) {
  const isMobile = screen.height > screen.width;

  if (isMobile) {
    return (
      <div
        className={`relative mx-auto overflow-hidden border-[5px] border-[#191F28] bg-[#191F28] shadow-[0_24px_54px_-22px_rgba(25,31,40,0.34)] ${
          compact ? "w-[170px] rounded-[1.75rem] sm:w-[196px]" : "w-[248px] rounded-[2.25rem] sm:w-[268px]"
        }`}
      >
        {/* 상단 다이나믹 아일랜드 느낌의 미세한 노치 바 */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-2 z-10 h-1.5 w-14 -translate-x-1/2 rounded-full bg-[#191F28]/80"
        />
        <div className="overflow-hidden rounded-[1.45rem] bg-white">
          <Photo
            base={screen.base}
            alt={screen.alt}
            width={screen.width}
            height={screen.height}
            priority={priority}
            sizes={compact ? "200px" : "270px"}
            className="block h-auto w-full"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[#D8DDE3] bg-white shadow-[0_24px_56px_-26px_rgba(25,31,40,0.22)]">
      {/* 미니멀 브라우저 상단 바 */}
      <div
        aria-hidden="true"
        className="flex items-center gap-2 border-b border-[var(--color-line)] bg-[#F7F8FA] px-4 py-2.5"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-[#E5E8EB]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#E5E8EB]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#E5E8EB]" />
        {urlLabel && (
          <span className="ml-2 rounded-md border border-[var(--color-line)] bg-white px-2.5 py-0.5 font-mono text-[11px] text-[var(--color-muted)]">
            {urlLabel}
          </span>
        )}
      </div>
      <Photo
        base={screen.base}
        alt={screen.alt}
        width={screen.width}
        height={screen.height}
        priority={priority}
        sizes={compact ? "(min-width: 1024px) 520px, 95vw" : "(min-width: 1024px) 640px, 95vw"}
        className="block h-auto w-full"
      />
    </div>
  );
}

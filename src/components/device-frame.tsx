import { Photo } from "@/components/photo";
import type { DemoScreen } from "@/content/types";

interface DeviceFrameProps {
  screen: DemoScreen;
  /** 주소창 라벨 (하위 호환용, 불필요한 가짜 브라우저 크롬은 표시하지 않음) */
  urlLabel?: string;
  /** 사이즈 축소 변형 (홈 2장 배치 등) */
  compact?: boolean;
  priority?: boolean;
}

/**
 * 실제 앱·웹 화면을 과한 장식 없이 절제된 프레임에 담아 보여 준다.
 */
export function DeviceFrame({
  screen,
  compact = false,
  priority = false,
}: DeviceFrameProps) {
  const isMobile = screen.height > screen.width;

  if (isMobile) {
    return (
      <div
        className={`relative mx-auto overflow-hidden border-[4px] border-[#1A1D21] bg-[#1A1D21] shadow-[0_14px_34px_rgba(15,23,42,0.12)] ${
          compact ? "w-[174px] rounded-[1.65rem] sm:w-[202px]" : "w-[248px] rounded-[2.15rem] sm:w-[268px]"
        }`}
      >
        <div className="overflow-hidden rounded-[1.4rem] bg-white">
          <Photo
            base={screen.base}
            alt={screen.alt}
            width={screen.width}
            height={screen.height}
            priority={priority}
            sizes={compact ? "210px" : "270px"}
            className="block h-auto w-full"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-black/10 bg-white shadow-[0_14px_34px_rgba(15,23,42,0.08)]">
      <Photo
        base={screen.base}
        alt={screen.alt}
        width={screen.width}
        height={screen.height}
        priority={priority}
        sizes={compact ? "(min-width: 1024px) 580px, 95vw" : "(min-width: 1024px) 720px, 95vw"}
        className="block h-auto w-full"
      />
    </div>
  );
}

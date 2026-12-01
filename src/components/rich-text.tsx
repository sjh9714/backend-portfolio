import { Fragment } from "react";

/**
 * 문자열 내 `**강조**` 구간만 검정 볼드로 렌더링하는 경량 인라인 텍스트 헬퍼.
 * 외부 마크다운 파서 없이 스캔 가독성을 높인다.
 */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, idx) => {
        if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
          return (
            <strong key={idx} className="font-semibold text-[var(--color-fg)]">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return <Fragment key={idx}>{part}</Fragment>;
      })}
    </>
  );
}

# backend-portfolio

Product Engineer · Backend Developer 포트폴리오 사이트 소스입니다. 배포된 화면은 [sjh9714.vercel.app](https://sjh9714.vercel.app)에서 확인할 수 있습니다.

Next.js 정적 내보내기(`output: "export"`)로 빌드해 Vercel에 배포합니다. **핵심 프로젝트 4개**(FinMate · My ETA · Concert Booking · Realtime Chat), 홈 `오픈소스 · 공개 도구` 섹션(PR 90+ · 도구 3종), 프로젝트별 `@2x` 도메인 · 상태 설계 다이어그램, 문제 해결 사례 6개, Read.cv 스타일 이력서(`/resume` · A4 PDF 자동 생성)를 포함합니다.

## 실행

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # out/ 정적 내보내기
```

## 구조

```text
src/content/              화면에 나가는 모든 글과 수치 (프로젝트 · 사례 · 이력서 · 프로필)
src/components/           화면 부품 (히어로 · 쇼케이스 · 인터랙티브 SVG 아키텍처 · 비교 다이어그램)
docs/facts/               화면 수치의 근거 대장 (프로젝트별 1개)
docs/writing.md           글 · 표기 규칙
scripts/                  글 · 수치 린트, 이미지 · PDF · 폰트 서브셋 생성
e2e/                      Playwright 스모크 · WCAG 2.1 AA 접근성 테스트
```

## 수치와 근거 검증

화면에 싣는 모든 수치가 원본 측정 기록과 어긋나지 않도록 프로젝트별 근거 대장(`docs/facts/*.md`)과 자동 검사(`npm run lint:writing`)를 둡니다.

| 검사 | 내용 |
|---|---|
| 문체 · 기호 | 층별 어미, em/en 대시 금지, 가운뎃점 띄어쓰기 |
| 표기 · 구조 | 쉼표 개수, 화살표 앞뒤 공백, 네 자리 숫자 콤마, `N VU` 띄어쓰기 |
| 근거 대조 | 화면의 모든 단위가 붙은 수치가 해당 프로젝트의 근거 대장에 존재하는지 확인 |
| 금지 수치 | 대장이 「싣지 않는 수치」로 폐기한 값이 소스 · 렌더 화면에 남아 있지 않은지 차단 |
| 출처 링크 | 측정 수치의 근거 링크는 브랜치가 아닌 커밋 SHA로 고정 |
| PDF 정합성 | `public/resume-sung-jinhyuk.pdf`가 현재 이력서 콘텐츠와 일치하는지 SHA-256 대조 |

## 검증

```bash
npm run lint          # ESLint
npm run lint:writing  # 글 · 수치 · PDF 해시 검사
npm run typecheck     # TypeScript strict
npm run build         # 13개 정적 페이지 생성
npx playwright test   # e2e 26개 (WCAG 2.1 AA 접근성 포함)
```

GitHub Actions CI가 위 전체 검사와 모바일 Lighthouse 게이트(성능 90 이상 · 접근성 100)를 실행합니다.

## 콘텐츠 수정 절차

1. `src/content/`의 해당 파일을 수정합니다.
2. 수치를 추가하거나 변경하면 `docs/facts/` 대장에도 근거를 함께 기록합니다.
3. 이력서를 수정하면 `node scripts/resume-pdf.mjs`로 PDF와 `.sha256`을 재생성합니다.
4. 새로 사용한 한글이 있으면 `node scripts/subset-font.mjs`로 Pretendard 서브셋 폰트를 갱신합니다.

## 보조 스크립트

| 스크립트 | 하는 일 |
|---|---|
| `capture-screens.mjs` | 각 프로젝트 화면을 캡처 |
| `make-card-images.mjs` | 캡처를 쇼케이스 카드 이미지로 합성 |
| `make-placeholders.mjs` | 이미지 디코드 전 저해상도 블러 자리표시 생성 |
| `subset-font.mjs` | 실제 사용 글자만 남긴 Pretendard 서브셋 생성 |
| `resume-pdf.mjs` | `/resume`을 A4 PDF로 출력하고 출처 해시 기록 |

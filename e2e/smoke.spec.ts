import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";

/** 포트폴리오에 노출되는 4개 프로젝트 (노출 순서대로). */
const PROJECTS = ["FinMate", "My ETA", "Concert Booking", "Realtime Chat"];

test("홈 — 한글 히어로와 풀폭 프로젝트 쇼케이스 4개가 렌더링된다", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1 })).toContainText("성진혁");
  for (const name of PROJECTS) {
    await expect(page.getByRole("heading", { name, level: 3 })).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test("쇼케이스 — 프로젝트 4개가 실제 디바이스 목업 이미지와 함께 상세로 연결된다", async ({ page }) => {
  await page.goto("/");
  const links = page.locator('#work a[href^="/projects/"]');
  await expect(links).toHaveCount(4);

  const img = links.first().locator("img").first();
  await img.scrollIntoViewIfNeeded();
  await expect(img).toHaveAttribute("src", /\/screens\/.+\.webp$/);
  await expect
    .poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth))
    .toBeGreaterThan(0);

  await links.filter({ hasText: "FinMate" }).click();
  await expect(page).toHaveURL(/\/projects\/finmate/);
});

test("상세 — 프로젝트 헤더가 기간 · 역할 · 참여 인력을 밝힌다", async ({ page }) => {
  await page.goto("/projects/concert-booking");
  await expect(page.getByRole("heading", { name: "Concert Booking", level: 1 })).toBeVisible();
  for (const label of ["기간", "역할", "참여 인력"]) {
    await expect(page.getByText(label, { exact: true })).toBeVisible();
  }
  await expect(page.getByText("Java 21", { exact: true })).toBeVisible();
  await expect(page.getByText(/측정 · 협업 기준/)).toBeVisible();
});

test("상세 — 프로젝트 소개(서비스 · 제품 쇼케이스)가 문제 해결보다 먼저 나온다", async ({ page }) => {
  await page.goto("/projects/finmate");

  const service = page.locator('section[aria-label="서비스"]');
  await expect(service).toBeVisible();
  await expect(service).toContainText("78%");

  const top = (sel: string) =>
    page.locator(sel).evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
  expect(await top('section[aria-label="서비스"]')).toBeLessThan(
    await top('section[aria-label="문제 해결"]'),
  );
});

test("상세 — 제품 쇼케이스 탭 전환과 인터랙티브 다이어그램 토글이 동작한다", async ({ page }) => {
  await page.goto("/projects/finmate");

  // FinMate 5개 탭 중 '기록' 클릭 시 AI 그림일기 화면으로 전환
  await page.getByRole("tab", { name: /기록/ }).click();
  await expect(page.locator('section[aria-label="서비스"]')).toContainText("AI 그림일기");

  // 인터랙티브 React 다이어그램이 렌더링되고 대안 탭 클릭 시 상세가 바뀐다
  const diagram = page.locator('[data-case-diagram="peer-rollup"]');
  await expect(diagram).toBeVisible();
  await diagram.getByRole("tab", { name: /커버링 인덱스/ }).click();
  await expect(diagram).toContainText("25.5MB");
});

test("모든 프로젝트는 화면을 보여주거나 없는 이유를 말한다", async ({ page }) => {
  for (const slug of ["finmate", "eta", "concert-booking", "realtime-chat"]) {
    await page.goto(`/projects/${slug}`);
    const service = page.locator('section[aria-label="서비스"]');
    const shots = await service.locator("img").count();
    if (shots === 0) {
      await expect(service, `${slug}: 화면도 없고 이유도 없다`).toContainText(
        /화면이 없습니다|싣지 않았습니다/,
      );
    }
  }
});

test("제외된 프로젝트는 사이트맵과 라우트에서 완전히 빠진다", async ({ request }) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).not.toContain("ai-usage-billing-gateway");

  const res = await request.get("/projects/ai-usage-billing-gateway");
  expect(res.status()).toBe(404);
});

test("구현 기능 — 문제 해결 외에 서비스 구현 기능도 함께 적는다", async ({ page }) => {
  for (const slug of ["finmate", "eta", "concert-booking", "realtime-chat"]) {
    await page.goto(`/projects/${slug}`);
    const features = page.locator('section[aria-label="구현 기능"] > ul > li');
    expect(await features.count()).toBeGreaterThanOrEqual(3);
  }
});

test("문제 해결 — 제목 → 인터랙티브 도식 → 원인 → 과정 → 결과 순서가 지켜진다", async ({ page }) => {
  await page.goto("/projects/concert-booking");
  const order = await page.evaluate(() => {
    const section = document.querySelector("#seat-contention");
    if (!section) return null;
    const top = (el: Element | null) =>
      el ? el.getBoundingClientRect().top + window.scrollY : Number.NaN;
    const labelled = (text: string) =>
      [...section.querySelectorAll("p")].find((p) => p.textContent?.trim() === text) ?? null;
    return {
      title: top(section.querySelector("h3")),
      figure: top(section.querySelector("[data-case-diagram]")),
      cause: top(labelled("문제 원인")),
      approach: top(labelled("해결 과정")),
      result: top(labelled("결과")),
    };
  });
  expect(order).not.toBeNull();
  const o = order!;
  expect(Object.values(o).some(Number.isNaN)).toBe(false);
  expect(o.title).toBeLessThan(o.figure);
  expect(o.figure).toBeLessThan(o.cause);
  expect(o.cause).toBeLessThan(o.approach);
  expect(o.approach).toBeLessThan(o.result);
});

test("모든 문제 해결 항목에 웹 네이티브 다이어그램 컴포넌트가 붙어 있다", async ({ page }) => {
  for (const slug of ["finmate", "eta", "concert-booking", "realtime-chat"]) {
    await page.goto(`/projects/${slug}`);
    const sections = page.locator('section[aria-label="문제 해결"] section[id]');
    const count = await sections.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i += 1) {
      await expect(sections.nth(i).locator("[data-case-diagram]")).toBeVisible();
    }
  }
});

function bannedNumbers() {
  const out: { token: string; why: string; from: string }[] = [];
  for (const f of readdirSync("docs/facts").filter((x) => x.endsWith(".md"))) {
    const block = readFileSync(join("docs/facts", f), "utf8").match(
      /\n## 싣지 않는 수치\n([\s\S]*?)(?=\n## |$)/,
    )?.[1];
    if (!block) continue;
    for (const [, token, why] of block.matchAll(/^- `([^`]+)` — (.+)$/gm)) {
      if (token && why) out.push({ token: token.trim(), why: why.trim(), from: f });
    }
  }
  return out;
}

test("금지 수치가 어느 화면에도 렌더되지 않는다", async ({ page }) => {
  const bans = bannedNumbers();
  expect(bans.length, "docs/facts에서 「싣지 않는 수치」를 하나도 읽지 못했다").toBeGreaterThan(0);

  for (const route of [
    "/",
    "/resume",
    ...["finmate", "eta", "concert-booking", "realtime-chat"].map(
      (s) => `/projects/${s}`,
    ),
  ]) {
    await page.goto(route);
    const body = await page.locator("body").innerText();
    for (const b of bans) {
      const rx = new RegExp(
        `(?<![\\d.,])${b.token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s*")}(?![\\d])`,
      );
      expect(rx.test(body), `${route}: "${b.token}" — ${b.why} (${b.from})`).toBe(false);
    }
  }
});

test("concert-booking — 2026-11-30 재측정 수치를 싣고 예전 수치를 싣지 않는다", async ({ page }) => {
  await page.goto("/projects/concert-booking");
  const body = await page.locator("body").innerText();

  expect(body).toContain("577");
  expect(body).toContain("1,476ms");
  expect(body).toContain("346ms");
  expect(body).not.toContain("106ms");
  expect(body).not.toContain("594/594");
});

test("realtime-chat — 재측정 수치를 싣고 비교 범위를 함께 적는다", async ({ page }) => {
  await page.goto("/projects/realtime-chat");
  const body = await page.locator("body").innerText();

  expect(body).toContain("1,806");
  expect(body).toContain("10,000행");
  expect(body).not.toContain("101회");
  expect(body).toContain("비교할 수 없습니다");
});

test("finmate — 2026-10-02 대안 비교 수치를 싣고 폐기된 2026-08-07 수치를 싣지 않는다", async ({
  page,
}) => {
  await page.goto("/projects/finmate");
  const body = await page.locator("body").innerText();

  expect(body).toContain("68.3ms");
  expect(body).toContain("3.5ms");
  expect(body).toContain("1.67MB");
  expect(body).not.toContain("32.5ms");
  expect(body).not.toContain("0.72ms");
});

test("이력서 — PDF 링크가 유효하다", async ({ page, request }) => {
  await page.goto("/resume");
  await expect(page.getByRole("heading", { name: "성진혁" })).toBeVisible();
  const res = await request.get("/resume-sung-jinhyuk.pdf");
  expect(res.status()).toBe(200);
});

test("홈 — 오픈소스 PR 90+와 공개 도구 3종 섹션이 렌더링된다", async ({ page }) => {
  await page.goto("/");
  const section = page.locator("#open-source");
  await expect(section).toBeVisible();
  for (const label of ["github/spec-kit", "nvm-sh/nvm", "psf/black", "mergewarden", "dsh-win32", "krea2-wildcards"]) {
    await expect(section).toContainText(label);
  }
});

test("상세 — 4개 프로젝트 모두 도메인 · 상태 설계 다이어그램이 정상 로드된다", async ({ page }) => {
  for (const slug of ["finmate", "eta", "concert-booking", "realtime-chat"]) {
    await page.goto(`/projects/${slug}`);
    const archSection = page.locator('section[aria-label="전체 구조"]');
    const imgs = archSection.locator('img[src^="/diagrams/domain/"]');
    const count = await imgs.count();
    expect(count, `${slug}: 도메인 다이어그램 누락`).toBeGreaterThanOrEqual(1);
    for (let i = 0; i < count; i++) {
      const img = imgs.nth(i);
      await img.scrollIntoViewIfNeeded();
      await expect
        .poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth))
        .toBeGreaterThan(0);
    }
  }
});

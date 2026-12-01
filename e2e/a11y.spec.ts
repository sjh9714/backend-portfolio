import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PAGES = [
  { path: "/", name: "홈" },
  { path: "/projects/finmate", name: "상세 · FinMate" },
  { path: "/projects/eta", name: "상세 · My ETA" },
  { path: "/projects/concert-booking", name: "상세 · Concert Booking" },
  { path: "/projects/realtime-chat", name: "상세 · Realtime Chat" },
  { path: "/resume", name: "이력서" },
];

for (const { path, name } of PAGES) {
  test(`접근성 — ${name}`, async ({ page }) => {
    await page.goto(path);
    const { violations } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();

    const summary = violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(", ")}`);
    expect(summary, summary.join("\n")).toEqual([]);
  });
}

test("키보드 — 프로젝트 쇼케이스 카드에 포커스 후 엔터로 열린다", async ({ page }) => {
  await page.goto("/");
  const card = page.locator('#work a[href="/projects/finmate"]');
  await card.focus();
  await expect(card).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/projects\/finmate/);
});

test("reduced-motion — 모션 축소 환경에서도 모든 콘텐츠가 즉시 보인다", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await page.goto("/projects/concert-booking");
  await expect(page.getByText("문제 원인").first()).toBeVisible();
  await ctx.close();
});

test("사진에 의미 있는 대체 텍스트가 있다", async ({ page }) => {
  for (const path of ["/projects/finmate", "/projects/concert-booking"]) {
    await page.goto(path);
    const imgs = page.locator("main img");
    const count = await imgs.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i += 1) {
      const alt = await imgs.nth(i).getAttribute("alt");
      expect(alt?.length ?? 0).toBeGreaterThan(10);
    }
  }
});

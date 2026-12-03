import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";

const ROOT = process.cwd();
const SRC_DIR = path.join(ROOT, "src/content/diagrams");
const OUT_DIR = path.join(ROOT, "public/diagrams/domain");

await mkdir(OUT_DIR, { recursive: true });
const entries = (await readdir(SRC_DIR)).filter((f) => f.endsWith(".mmd")).sort();

const sources = await Promise.all(
  entries.map(async (file) => ({
    name: file.replace(/\.mmd$/, ""),
    code: (await readFile(path.join(SRC_DIR, file), "utf8")).trim(),
  })),
);

const browser = await chromium.launch({ headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.setContent(
    `<!doctype html><html><head><meta charset="utf-8"><script src="https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.min.js"></script><style>body{margin:0;background:#fff;font-family:-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Segoe UI",sans-serif;}</style></head><body><div id="host"></div></body></html>`,
    { waitUntil: "networkidle" },
  );

  const rendered = await page.evaluate(async (items) => {
    window.mermaid.initialize({
      startOnLoad: false,
      theme: "neutral",
      htmlLabels: false,
      securityLevel: "loose",
      fontFamily: '-apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Segoe UI", sans-serif',
      themeVariables: {
        background: "#ffffff",
        primaryColor: "#ffffff",
        primaryBorderColor: "#0a0b0d",
        primaryTextColor: "#0a0b0d",
        secondaryColor: "#f6f8fa",
        tertiaryColor: "#f6f8fa",
        lineColor: "#4b5563",
        textColor: "#0a0b0d",
        noteBkgColor: "#f6f8fa",
        noteTextColor: "#0a0b0d",
        noteBorderColor: "#d0d7de",
        fontSize: "13px",
      },
      sequence: {
        useMaxWidth: false,
        actorMargin: 44,
        boxMargin: 10,
        noteMargin: 12,
        messageMargin: 34,
        mirrorActors: false,
      },
      er: { useMaxWidth: false },
      state: { useMaxWidth: false },
      flowchart: { useMaxWidth: false, htmlLabels: false },
    });

    const host = document.getElementById("host");
    const out = [];
    for (const item of items) {
      const id = `diagram_${item.name.replace(/[^a-z0-9]/gi, "_")}`;
      const { svg } = await window.mermaid.render(id, item.code);
      host.innerHTML = svg;
      const el = host.querySelector("svg");
      const vb = el.getAttribute("viewBox");
      let width = 960;
      let height = 520;
      if (vb) {
        const parts = vb.split(/\s+/).map(Number);
        if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
          width = Math.ceil(parts[2]);
          height = Math.ceil(parts[3]);
        }
      }
      el.setAttribute("width", String(width));
      el.setAttribute("height", String(height));
      el.style.maxWidth = "";
      el.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      out.push({ name: item.name, width, height, svg: el.outerHTML });
    }
    return out;
  }, sources);

  for (const item of rendered) {
    const outPath = path.join(OUT_DIR, `${item.name}.svg`);
    await writeFile(outPath, `${item.svg}\n`, "utf8");
    console.log(`${item.name}.svg -> ${item.width}x${item.height}`);
  }
} finally {
  await browser.close();
}

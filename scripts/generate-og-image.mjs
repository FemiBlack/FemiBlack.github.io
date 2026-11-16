import fs from "node:fs";
import { chromium } from "playwright";
import { SITE_DESCRIPTION, SITE_URL } from "../src/consts.ts";

async function main() {
  console.log("🎨 Generating Open Graph image (1200x630)...");
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });

  const domain = new URL(SITE_URL).hostname;

  const html = `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      width: 1200px;
      height: 630px;
      background-color: #100f12;
      color: #f4f3ef;
      font-family: "DM Sans", -apple-system, BlinkMacSystemFont, sans-serif;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 72px 80px;
      position: relative;
    }
    .frame {
      position: absolute;
      inset: 24px;
      border: 1px solid #26252a;
      border-radius: 16px;
      pointer-events: none;
    }
    .header {
      display: flex;
      align-items: center;
      gap: 14px;
    }
    .logo-box {
      width: 44px;
      height: 44px;
      background: #18171b;
      border: 1px solid #26252a;
      border-radius: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .domain {
      font-family: "JetBrains Mono", monospace;
      font-size: 16px;
      color: #95938d;
      letter-spacing: -0.01em;
    }
    .main {
      max-width: 960px;
    }
    h1 {
      font-size: 54px;
      font-weight: 700;
      letter-spacing: -0.03em;
      line-height: 1.15;
      color: #f4f3ef;
      margin-bottom: 20px;
    }
    h1 .accent {
      color: #f59e0b;
    }
    p {
      font-size: 24px;
      line-height: 1.5;
      color: #dbdad6;
      font-weight: 400;
      letter-spacing: -0.01em;
      max-width: 860px;
    }
    .footer {
      display: flex;
      align-items: center;
      gap: 24px;
      font-size: 15px;
      color: #95938d;
      font-family: "DM Sans", sans-serif;
    }
    .footer span {
      display: inline-flex;
      align-items: center;
      gap: 24px;
    }
    .footer span:not(:last-child)::after {
      content: "•";
      color: #3f3e43;
    }
  </style>
</head>
<body>
  <div class="frame"></div>
  <div class="header">
    <div class="logo-box">
      <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
        <path d="M12 24V11C12 9.34315 13.3431 8 15 8H19V11H15.5C15.2239 11 15 11.2239 15 11.5V14H19V17H15V24H12Z" fill="#DAD9D5"/>
        <circle cx="21" cy="22" r="2.5" fill="#f59e0b" />
      </svg>
    </div>
    <span class="domain">${domain}</span>
  </div>

  <div class="main">
    <h1>Hey, I'm <span class="accent">femiblack</span>.</h1>
    <p>${SITE_DESCRIPTION}</p>
  </div>

  <div class="footer">
    <span>Projects</span>
    <span>Reading &amp; Music</span>
    <span>Writing</span>
  </div>
</body>
</html>`;

  await page.setContent(html, { waitUntil: "networkidle" });
  fs.mkdirSync("public", { recursive: true });
  await page.screenshot({ path: "public/og-image.png", type: "png" });
  if (fs.existsSync("dist")) {
    fs.copyFileSync("public/og-image.png", "dist/og-image.png");
  }
  await browser.close();
  console.log("✅ [og-image] Generated public/og-image.png (1200x630)");
}

main().catch((err) => {
  console.error("❌ [og-image] Error:", err);
  process.exit(1);
});

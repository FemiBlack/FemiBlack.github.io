import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { preview } from "astro";
import { chromium } from "playwright";

const RESUME_SOURCE_FILES = [
  "src/pages/resume.astro",
  "src/data/resume.ts",
  "src/data/projects.ts",
  "src/consts.ts",
];
const HASH_FILE = ".resume-hash";
const PUBLIC_PDF = "public/resume.pdf";
const DIST_PDF = "dist/resume.pdf";

function calculateHash() {
  const hash = crypto.createHash("sha256");
  for (const file of RESUME_SOURCE_FILES) {
    if (fs.existsSync(file)) {
      hash.update(fs.readFileSync(file));
    }
  }
  return hash.digest("hex");
}

async function main() {
  const force = process.argv.includes("--force");
  const currentHash = calculateHash();
  const lastHash = fs.existsSync(HASH_FILE)
    ? fs.readFileSync(HASH_FILE, "utf-8").trim()
    : null;

  const pdfExists = fs.existsSync(PUBLIC_PDF);

  if (!force && pdfExists && currentHash === lastHash) {
    console.log("ℹ️  [resume-pdf] Content unchanged. Skipping PDF generation.");
    if (fs.existsSync("dist") && !fs.existsSync(DIST_PDF)) {
      fs.copyFileSync(PUBLIC_PDF, DIST_PDF);
      console.log(`📋 Copied cached resume to ${DIST_PDF}`);
    }
    return;
  }

  console.log("📄 [resume-pdf] Resume updated or PDF missing. Generating ATS-compliant PDF...");

  // Start Astro's built-in preview server from the dist folder
  const server = await preview({ root: "." });
  const host = server.host || "localhost";
  const port = server.port;
  const resumeUrl = `http://${host}:${port}/resume`;

  try {
    const browser = await chromium.launch();
    const page = await browser.newPage();

    // Navigate and emulate print
    await page.goto(resumeUrl, { waitUntil: "networkidle" });
    await page.emulateMedia({ media: "print" });

    // Generate standard ATS-friendly A4 PDF with clean margins
    const pdfBuffer = await page.pdf({
      format: "A4",
      printBackground: true,
      margin: {
        top: "12mm",
        bottom: "12mm",
        left: "14mm",
        right: "14mm",
      },
    });

    fs.mkdirSync("public", { recursive: true });
    fs.writeFileSync(PUBLIC_PDF, pdfBuffer);

    if (fs.existsSync("dist")) {
      fs.mkdirSync("dist", { recursive: true });
      fs.writeFileSync(DIST_PDF, pdfBuffer);
    }

    fs.writeFileSync(HASH_FILE, currentHash, "utf-8");
    await browser.close();

    console.log(`✅ [resume-pdf] Successfully generated:`);
    console.log(`   - ${PUBLIC_PDF}`);
    if (fs.existsSync("dist")) console.log(`   - ${DIST_PDF}`);
  } finally {
    await server.stop();
  }
}

main().catch((err) => {
  console.error("❌ [resume-pdf] Error:", err);
  process.exit(1);
});


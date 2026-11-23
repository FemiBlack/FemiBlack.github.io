#!/usr/bin/env node

import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";
import MarkdownIt from "markdown-it";

const mdParser = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
});

const APPLICATIONS_DIR = path.resolve("applications");

// Read default resume data
async function getDefaultResume() {
  // Read src/data/resume.ts dynamically or load standard defaults
  const resumeTsPath = path.resolve("src/data/resume.ts");
  if (!fs.existsSync(resumeTsPath)) {
    throw new Error("Could not find src/data/resume.ts");
  }

  // We can load defaults from JSON or import from ts via simple module or evaluate
  // To avoid ts-node dependency, read consts and build clean object
  return {
    name: "Femi Black",
    title: "Software Developer",
    location: "Port Harcourt, Nigeria",
    email: "tadefemi02@gmail.com",
    githubUrl: "https://github.com/FemiBlack",
    linkedinUrl: "https://www.linkedin.com/in/tope-adefemi-323a96201/",
    summary:
      "Full-stack developer with 5 years of experience building commercial web platforms and cross-platform apps. At MRSoft, I develop across frontend (Angular) and backend (Node.js) on eBoyBoy while stepping into lead roles when delivery needs it. I also co-founded Zero and One, a software agency building web and mobile products for clients. Outside work, I build in Rust, React Native, and Vue, mostly tools I want to use myself.",
    skills: [
      {
        category: "Languages",
        skills: [
          "Rust",
          "TypeScript",
          "JavaScript",
          "Python",
          "PHP",
          "SQL",
          "HTML",
          "CSS",
        ],
      },
      {
        category: "Front End & Mobile",
        skills: [
          "Angular",
          "Vue 3 (Pinia)",
          "React Native (Expo)",
          "Nuxt",
          "Tauri v2",
          "Astro",
          "Tailwind CSS",
        ],
      },
      {
        category: "Back End",
        skills: ["Python (Flask)", "Node.js", "REST APIs"],
      },
      {
        category: "Databases & Tools",
        skills: ["SQLite", "MySQL", "Git", "Docker", "Linux / Unix"],
      },
    ],
    experience: [
      {
        role: "Software Developer",
        companyOrContext: "MRSoft",
        period: "October 2021 - Present",
        highlights: [
          {
            id: "eboyboy-lead",
            tags: [
              "frontend",
              "angular",
              "backend",
              "nodejs",
              "fullstack",
              "commercial",
              "lead",
            ],
            description:
              "Lead frontend (Angular) and backend (Node.js) development on eBoyBoy, MRSoft’s flagship e-commerce and on-demand services platform, and take charge of both teams when delivery needs it.",
          },
          {
            id: "eboyboy-features",
            tags: ["frontend", "angular", "ui", "ecommerce", "workflows"],
            description:
              "Built the platform's booking flow, merchant product catalogs, checkout pipeline and admin dashboards, currently serving over a thousand registered users.",
          },
          {
            id: "eboyboy-data",
            tags: [
              "backend",
              "database",
              "mysql",
              "performance",
              "architecture",
            ],
            description:
              "Designed relational data models supporting complex multi-table transaction states, catalog hierarchies, and user booking flows.",
          },
          {
            id: "mrsoft-client-portals",
            tags: ["client", "enterprise", "fullstack", "web"],
            description:
              "Delivered institutional management platforms for educational institutions, including the Enterprise Schools Portal (ESP) and Learning Information System (LIS), owning modules from requirements through deployment.",
          },
        ],
      },
      {
        role: "Co-founder & Full-Stack Developer",
        companyOrContext: "Zero and One Solutions",
        period: "August 2024 - Present (alongside full-time role)",
        highlights: [
          {
            id: "agency-founding",
            tags: ["agency", "leadership", "collaboration", "client"],
            description:
              "Co-founded a registered software agency with three partners, working in a team of developers, a product manager and a designer on client web and mobile projects.",
          },
          {
            id: "aretehub-redesign",
            tags: ["frontend", "ui", "design", "web", "performance"],
            description:
              "Redesigned and developed the Arete Hub landing page (aretehub.org), reworking the visual hierarchy, responsive layout, and typography to streamline user journeys and conversion flows.",
          },
          {
            id: "agency-fullstack",
            tags: ["fullstack", "client", "web", "mobile"],
            description:
              "Work across frontend and backend as a full-stack developer on client builds, taking features from design handoff and architecture through to production deployment.",
          },
        ],
      },
      {
        role: "Freelance Software Developer",
        companyOrContext: "Self-employed",
        period: "2022 - Present (alongside full-time role)",
        highlights: [
          {
            id: "gamblepause-mobile",
            tags: ["mobile", "react-native", "expo", "typescript", "offline"],
            description:
              "Built GamblePause, a cross-platform mobile app for gambling harm reduction and self-exclusion tracking, with React Native, Expo, and TypeScript, featuring offline-first caching.",
          },
          {
            id: "horatio-desktop",
            tags: [
              "desktop",
              "rust",
              "tauri",
              "tools",
              "crawlers",
              "cross-platform",
            ],
            description:
              "Engineered automated URL redirect-checker workers to detect gambling domain chains using Node.js and Turso (libSQL), and currently developing the cross-platform desktop application in Tauri.",
          },
          {
            id: "community-bots",
            tags: [
              "backend",
              "bots",
              "python",
              "typescript",
              "realtime",
              "automation",
            ],
            description:
              "Built Telegram and Discord bots for online communities, including moderation tools, data aggregators and interactive games.",
          },
          {
            id: "freelance-web",
            tags: ["frontend", "web", "client"],
            description:
              "Delivered web applications and landing pages for clients since 2022, working from requirements through to hand-off.",
          },
        ],
      },
    ],
    projects: [
      {
        id: "eboyboy",
        title: "eBoyBoy - Service and e-commerce Platform",
        tags: [
          "commercial",
          "angular",
          "nodejs",
          "mysql",
          "fullstack",
          "ecommerce",
        ],
        description:
          "MRSoft’s commercial platform for service booking, product sales and payments. My role: lead developer across the Angular frontend and Node.js/MySQL backend.",
        links: [{ label: "Live Site ↗", url: "https://eboyboy.com" }],
      },
      {
        id: "urbanchef",
        title: "UrbanChef — Recipe community app",
        tags: ["mobile", "react-native", "expo", "typescript", "ai", "offline"],
        description:
          "React Native, Expo and TypeScript, with offline caching and AI-assisted features.",
        links: [{ label: "Demo ↗", url: "https://urbanchef.femiblack.com" }],
      },
      {
        id: "horatio",
        title: "Horatio — Writing and reading app for desktop and mobile",
        tags: [
          "desktop",
          "mobile",
          "rust",
          "tauri",
          "vue",
          "sqlite",
          "cross-platform",
        ],
        description:
          "One codebase in Rust, Tauri v2 and Vue 3, with embedded SQLite that keeps cold starts under 300ms.",
        links: [
          {
            label: "Case Study →",
            url: "https://femiblack.com/blog/building-a-crossplatform-rust-app",
          },
        ],
      },
      {
        id: "doa",
        title: "Dead or Alive — Multiplayer guessing game",
        tags: ["web", "nuxt", "typescript", "realtime", "colyseus"],
        description:
          "Turn-based real-time game built with TypeScript, Nuxt and Colyseus, with server-synced game state.",
        links: [{ label: "Demo ↗", url: "https://doa.femiblack.com" }],
      },
    ],
    education: [
      {
        degree: "BSc Computer Science",
        institution: "Landmark University, Omu-Aran",
        period: "2016 — 2020",
      },
    ],
  };
}

function renderResumeHtml(data) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${data.name} - Resume</title>
  <style>
    @page {
      size: A4;
      margin: 12mm 14mm;
    }
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      font-size: 8.75pt;
      line-height: 1.42;
      color: #111827;
      background: #fff;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .wrapper {
      max-width: 100%;
      margin: 0 auto;
    }
    header {
      border-bottom: 1.5px solid #111827;
      padding-bottom: 6px;
      margin-bottom: 9px;
    }
    h1 {
      font-size: 20pt;
      font-weight: 800;
      letter-spacing: -0.02em;
      line-height: 1.1;
      margin-bottom: 3px;
    }
    .title {
      font-size: 9.5pt;
      font-weight: 600;
      color: #374151;
      margin-bottom: 4px;
    }
    .contact-links {
      font-size: 8.5pt;
      color: #4b5563;
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .contact-links a {
      color: inherit;
      text-decoration: none;
    }
    .contact-links a:hover {
      text-decoration: underline;
    }
    .sep {
      color: #9ca3af;
    }
    section {
      margin-bottom: 8px;
      break-inside: avoid;
      page-break-inside: avoid;
    }
    h2 {
      font-size: 9.5pt;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      border-bottom: 1px solid #111827;
      padding-bottom: 2px;
      margin-top: 10px;
      margin-bottom: 6px;
      color: #111827;
    }
    p, li, span {
      font-size: 8.75pt;
      line-height: 1.42;
    }
    .summary {
      color: #1f2937;
      margin-bottom: 6px;
    }
    ul.skills-list {
      list-style: none;
    }
    ul.skills-list li {
      margin-bottom: 2.5px;
    }
    .skill-cat {
      font-weight: 700;
      color: #111827;
      margin-right: 4px;
    }
    .skill-val {
      color: #374151;
    }
    .exp-item {
      margin-bottom: 7px;
    }
    .exp-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 1px;
    }
    .exp-role {
      font-size: 9.25pt;
      font-weight: 700;
      color: #111827;
    }
    .exp-period {
      font-size: 8.5pt;
      color: #4b5563;
      font-weight: 500;
    }
    .exp-context {
      font-size: 8.5pt;
      color: #4b5563;
      font-weight: 600;
      margin-bottom: 3px;
    }
    ul.bullet-list {
      padding-left: 14px;
      margin-top: 3px;
      margin-bottom: 4px;
    }
    ul.bullet-list li {
      margin-bottom: 2.5px;
      color: #1f2937;
    }
    .hl-label {
      font-weight: 600;
      color: #111827;
    }
    .proj-item {
      margin-bottom: 5px;
    }
    .proj-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
    }
    .proj-title {
      font-size: 9.25pt;
      font-weight: 700;
      color: #111827;
    }
    .proj-desc {
      color: #374151;
      margin-top: 1px;
    }
    .edu-item {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
    }
    .edu-degree {
      font-size: 9.25pt;
      font-weight: 700;
      color: #111827;
    }
    .edu-school {
      font-size: 8.75pt;
      color: #374151;
      margin-left: 4px;
    }
    .edu-period {
      font-size: 8.5pt;
      color: #4b5563;
      font-weight: 500;
    }
  </style>
</head>
<body>
  <div class="wrapper">
    <header>
      <h1>${data.name}</h1>
      <div class="title">${data.title}</div>
      <div class="contact-links">
        <a href="mailto:${data.email}">${data.email}</a>
        <span class="sep">·</span>
        <a href="${data.githubUrl}">${data.githubUrl.replace(/^https?:\/\//, "")}</a>
        <span class="sep">·</span>
        <a href="${data.linkedinUrl}">${data.linkedinUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</a>
        <span class="sep">·</span>
        <span>${data.location}</span>
      </div>
    </header>

    <section>
      <p class="summary">${data.summary}</p>
    </section>

    <section>
      <h2>Skills</h2>
      <ul class="skills-list">
        ${data.skills
          .map(
            (s) =>
              `<li><span class="skill-cat">${s.category}:</span><span class="skill-val">${s.skills.join(
                ", ",
              )}</span></li>`,
          )
          .join("\n        ")}
      </ul>
    </section>

    <section>
      <h2>Experience</h2>
      ${data.experience
        .map(
          (exp) => `
      <div class="exp-item">
        <div class="exp-header">
          <span class="exp-role">${exp.role}</span>
          <span class="exp-period">${exp.period}</span>
        </div>
        <div class="exp-context">${exp.companyOrContext}</div>
        <ul class="bullet-list">
          ${exp.highlights
            .map(
              (hl) =>
                `<li>${hl.label ? `<span class="hl-label">${hl.label}: </span>` : ""}${hl.description}</li>`,
            )
            .join("\n          ")}
        </ul>
      </div>`,
        )
        .join("")}
    </section>

    <section>
      <h2>Projects</h2>
      ${data.projects
        .map(
          (p) => `
      <div class="proj-item">
        <div class="proj-header">
          <span class="proj-title">${p.title}</span>
        </div>
        <p class="proj-desc">${p.description}</p>
      </div>`,
        )
        .join("")}
    </section>

    <section>
      <h2>Education</h2>
      ${data.education
        .map(
          (edu) => `
      <div class="edu-item">
        <div>
          <span class="edu-degree">${edu.degree}</span>
          <span class="edu-school">— ${edu.institution}</span>
        </div>
        <span class="edu-period">${edu.period}</span>
      </div>`,
        )
        .join("")}
    </section>
  </div>
</body>
</html>`;
}

function renderCoverLetterHtml(meta, bodyHtml) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Cover Letter - ${meta.applicantName || "Femi Black"}</title>
  <style>
    @page {
      size: A4;
      margin: 18mm 18mm;
    }
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
      font-size: 9.5pt;
      line-height: 1.55;
      color: #1f2937;
      background: #fff;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .wrapper {
      max-width: 100%;
      margin: 0 auto;
    }
    header {
      border-bottom: 1.5px solid #111827;
      padding-bottom: 8px;
      margin-bottom: 20px;
    }
    h1 {
      font-size: 18pt;
      font-weight: 800;
      color: #111827;
      letter-spacing: -0.02em;
      margin-bottom: 2px;
    }
    .meta-contact {
      font-size: 8.5pt;
      color: #4b5563;
      display: flex;
      gap: 8px;
    }
    .meta-contact a {
      color: inherit;
      text-decoration: none;
    }
    .recipient-block {
      margin-bottom: 24px;
      font-size: 9.5pt;
      color: #374151;
    }
    .date {
      color: #6b7280;
      margin-bottom: 14px;
      font-size: 9pt;
    }
    .recipient-name {
      font-weight: 700;
      color: #111827;
    }
    .company {
      font-weight: 600;
      color: #1f2937;
    }
    .role-subject {
      margin-top: 14px;
      font-weight: 700;
      color: #111827;
      font-size: 10pt;
    }
    .content p {
      margin-bottom: 14px;
      text-align: justify;
    }
    .content ul {
      margin: 10px 0 16px 20px;
    }
    .content li {
      margin-bottom: 6px;
    }
    .sign-off {
      margin-top: 24px;
    }
    .signature-name {
      font-weight: 700;
      color: #111827;
      margin-top: 12px;
    }
  </style>
</head>
<body>
  <div class="wrapper">
    <header>
      <h1>${meta.applicantName || "Femi Black"}</h1>
      <div class="meta-contact">
        <span>${meta.applicantEmail || "tadefemi02@gmail.com"}</span>
        <span>·</span>
        <span>${meta.applicantLocation || "Port Harcourt, Nigeria"}</span>
        <span>·</span>
        <span>github.com/FemiBlack</span>
      </div>
    </header>

    <div class="recipient-block">
      <div class="date">${meta.date || new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</div>
      <div class="recipient-name">${meta.hiringManager || "Hiring Team"}</div>
      <div class="company">${meta.company || "Target Company"}</div>
      ${meta.role ? `<div class="role-subject">Re: Application for ${meta.role}</div>` : ""}
    </div>

    <div class="content">
      ${bodyHtml}
    </div>

    <div class="sign-off">
      <p>Sincerely,</p>
      <div class="signature-name">${meta.applicantName || "Femi Black"}</div>
    </div>
  </div>
</body>
</html>`;
}

// Markdown to HTML helper using full markdown-it engine
function markdownToHtml(md) {
  // Strip frontmatter
  let text = md.replace(/^---[\s\S]*?---\s*/, "");
  return mdParser.render(text);
}

function parseFrontmatter(content) {
  const match = content.match(/^---\s*([\s\S]*?)\s*---/);
  if (!match) return {};
  const lines = match[1].split("\n");
  const meta = {};
  for (const line of lines) {
    const idx = line.indexOf(":");
    if (idx !== -1) {
      const key = line.slice(0, idx).trim();
      const val = line
        .slice(idx + 1)
        .trim()
        .replace(/^['"]|['"]$/g, "");
      meta[key] = val;
    }
  }
  return meta;
}

async function renderPdf(htmlPath, pdfPath) {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.goto(`file://${path.resolve(htmlPath)}`, {
      waitUntil: "networkidle",
    });
    await page.emulateMedia({ media: "print" });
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
    fs.writeFileSync(pdfPath, pdfBuffer);
  } finally {
    await browser.close();
  }
}

async function initCompany(slug) {
  const companyDir = path.join(APPLICATIONS_DIR, slug);
  if (fs.existsSync(companyDir)) {
    console.log(`⚠️  Application folder already exists: applications/${slug}`);
    return;
  }

  fs.mkdirSync(companyDir, { recursive: true });

  // 1. job.md
  fs.writeFileSync(
    path.join(companyDir, "job.md"),
    `# Job Details: ${slug}

- **Company**: 
- **Role**: 
- **URL**: 
- **Location / Remote**: 
- **Key Requirements**:
  - 
  - 
- **Notes / Values**:
  - 
`,
  );

  // 2. resume-override.json
  const defaultResume = await getDefaultResume();
  fs.writeFileSync(
    path.join(companyDir, "resume-override.json"),
    JSON.stringify(
      {
        title: defaultResume.title,
        summary: defaultResume.summary,
        // Any tailored skill or experience tweaks go here. Empty object inherits default.
      },
      null,
      2,
    ),
  );

  // 3. cover-letter.md
  fs.writeFileSync(
    path.join(companyDir, "cover-letter.md"),
    `---
company: "${slug.charAt(0).toUpperCase() + slug.slice(1)}"
role: "Software Developer"
hiringManager: "Hiring Team"
applicantName: "Femi Black"
applicantEmail: "tadefemi02@gmail.com"
applicantLocation: "Port Harcourt, Nigeria"
---

Dear Hiring Team,

I am writing to express my strong enthusiasm for the role at [Company]. As a developer with practical experience building offline-first systems, cross-platform applications (Rust, Tauri, Vue, React Native/Expo), and robust web services, I enjoy tackling engineering problems where speed, reliability, and code clarity are paramount.

[Tailored paragraph connecting your specific projects—like the Rust/Tauri reader, UrbanChef Expo app, or self-hosted homelab—to the company's core challenges].

Thank you for your time and consideration. I would welcome the opportunity to discuss how my hands-on background and self-directed drive can support your team.
`,
  );

  // 4. screening-qna.md
  fs.writeFileSync(
    path.join(companyDir, "screening-qna.md"),
    `# Screening & Essay Questions: ${slug}

### Prompt 1:
**Answer:**

---

### Prompt 2:
**Answer:**
`,
  );

  console.log(
    `✅ Successfully initialized application workspace: applications/${slug}`,
  );
  console.log(`   - applications/${slug}/job.md`);
  console.log(`   - applications/${slug}/resume-override.json`);
  console.log(`   - applications/${slug}/cover-letter.md`);
  console.log(`   - applications/${slug}/screening-qna.md`);
}

function applyResumeOverrides(defaultResume, overrides) {
  if (!overrides) return defaultResume;

  let experience = overrides.experience || defaultResume.experience;
  let projects = overrides.projects || defaultResume.projects;

  // Filter or prioritize highlights by tags
  if (overrides.filterTags && overrides.filterTags.length > 0) {
    const targetTags = new Set(
      overrides.filterTags.map((t) => t.toLowerCase()),
    );
    experience = experience.map((exp) => {
      const sorted = [...exp.highlights].sort((a, b) => {
        const aScore = (a.tags || []).filter((t) =>
          targetTags.has(t.toLowerCase()),
        ).length;
        const bScore = (b.tags || []).filter((t) =>
          targetTags.has(t.toLowerCase()),
        ).length;
        return bScore - aScore;
      });

      const max = overrides.maxHighlightsPerRole;
      return {
        ...exp,
        highlights: max ? sorted.slice(0, max) : sorted,
      };
    });
  }

  // Filter and order projects by IDs if provided, or prioritize by tags
  if (overrides.projectIds && overrides.projectIds.length > 0) {
    const idMap = new Map(
      overrides.projectIds.map((id, index) => [id.toLowerCase(), index]),
    );
    projects = [...projects]
      .filter((p) => p.id && idMap.has(p.id.toLowerCase()))
      .sort((a, b) => {
        const aIdx = idMap.get(a.id.toLowerCase()) ?? 999;
        const bIdx = idMap.get(b.id.toLowerCase()) ?? 999;
        return aIdx - bIdx;
      });
  } else if (overrides.filterTags && overrides.filterTags.length > 0) {
    const targetTags = new Set(
      overrides.filterTags.map((t) => t.toLowerCase()),
    );
    projects = [...projects].sort((a, b) => {
      const aScore = (a.tags || []).filter((t) =>
        targetTags.has(t.toLowerCase()),
      ).length;
      const bScore = (b.tags || []).filter((t) =>
        targetTags.has(t.toLowerCase()),
      ).length;
      return bScore - aScore;
    });
  }

  return {
    ...defaultResume,
    ...overrides,
    skills: overrides.skills || defaultResume.skills,
    experience,
    projects,
    education: overrides.education || defaultResume.education,
  };
}

async function buildCompany(slug) {
  const companyDir = path.join(APPLICATIONS_DIR, slug);
  if (!fs.existsSync(companyDir)) {
    console.error(
      `❌ Error: Application folder does not exist: applications/${slug}`,
    );
    process.exit(1);
  }

  console.log(`🚀 Building custom application bundle for: ${slug}...`);

  // 1. Build tailored resume
  const defaultResume = await getDefaultResume();
  const overridePath = path.join(companyDir, "resume-override.json");
  let resumeData = { ...defaultResume };
  if (fs.existsSync(overridePath)) {
    try {
      const overrides = JSON.parse(fs.readFileSync(overridePath, "utf-8"));
      resumeData = applyResumeOverrides(defaultResume, overrides);
    } catch (e) {
      console.warn(
        `⚠️ Warning: Failed to parse resume-override.json, using defaults:`,
        e.message,
      );
    }
  }

  const resumeHtml = renderResumeHtml(resumeData);
  const resumeHtmlPath = path.join(companyDir, "resume.html");
  const resumePdfPath = path.join(companyDir, `Femi_Black_Resume_${slug}.pdf`);
  fs.writeFileSync(resumeHtmlPath, resumeHtml);
  await renderPdf(resumeHtmlPath, resumePdfPath);
  console.log(`   ✅ Resume PDF: ${resumePdfPath}`);

  // 2. Build cover letter if present
  const clPath = path.join(companyDir, "cover-letter.md");
  if (fs.existsSync(clPath)) {
    const rawCl = fs.readFileSync(clPath, "utf-8");
    const meta = parseFrontmatter(rawCl);
    const bodyHtml = markdownToHtml(rawCl);
    const clHtml = renderCoverLetterHtml(meta, bodyHtml);
    const clHtmlPath = path.join(companyDir, "cover-letter.html");
    const clPdfPath = path.join(
      companyDir,
      `Femi_Black_Cover_Letter_${slug}.pdf`,
    );
    fs.writeFileSync(clHtmlPath, clHtml);
    await renderPdf(clHtmlPath, clPdfPath);
    console.log(`   ✅ Cover Letter PDF: ${clPdfPath}`);
  }

  console.log(`✨ Completed build for ${slug}!`);
}

function listApplications() {
  if (!fs.existsSync(APPLICATIONS_DIR)) {
    console.log("No applications found in applications/");
    return;
  }
  const entries = fs.readdirSync(APPLICATIONS_DIR, { withFileTypes: true });
  const companies = entries.filter((e) => e.isDirectory()).map((e) => e.name);
  if (companies.length === 0) {
    console.log("No applications found in applications/");
    return;
  }
  console.log(`📁 Found ${companies.length} application(s):`);
  for (const c of companies) {
    const cDir = path.join(APPLICATIONS_DIR, c);
    const hasResume = fs.existsSync(
      path.join(cDir, `Femi_Black_Resume_${c}.pdf`),
    );
    const hasCoverLetter = fs.existsSync(
      path.join(cDir, `Femi_Black_Cover_Letter_${c}.pdf`),
    );
    console.log(
      `   • ${c} [Resume: ${hasResume ? "✓" : "pending"} | Cover Letter: ${hasCoverLetter ? "✓" : "pending"}]`,
    );
  }
}

async function main() {
  const args = process.argv.slice(2);
  const command = args[0];
  const target = args[1];

  if (command === "new" || command === "--new") {
    if (!target) {
      console.error(
        "Usage: node scripts/generate-application.mjs new <company-name>",
      );
      process.exit(1);
    }
    await initCompany(target);
  } else if (command === "build" || command === "--build") {
    if (!target) {
      console.error(
        "Usage: node scripts/generate-application.mjs build <company-name>",
      );
      process.exit(1);
    }
    await buildCompany(target);
  } else if (command === "list" || command === "--list") {
    listApplications();
  } else {
    console.log(`
Career Launchpad CLI:
  node scripts/generate-application.mjs new <company>    - Initialize workspace for a company
  node scripts/generate-application.mjs build <company>  - Generate custom Resume & Cover Letter PDFs
  node scripts/generate-application.mjs list             - List tracked applications
`);
  }
}

main().catch((err) => {
  console.error("❌ Error:", err);
  process.exit(1);
});

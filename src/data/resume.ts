import { AUTHOR_NAME, AUTHOR_EMAIL, GITHUB_URL, LINKEDIN_URL } from "../consts";
import { projects as allProjects, type Project } from "./projects";

export interface ResumeHighlight {
  id?: string;
  label?: string;
  description: string;
  tags?: string[];
}

export interface ResumeExperience {
  role: string;
  companyOrContext: string;
  period: string;
  highlights: ResumeHighlight[];
}

export interface ResumeProjectLink {
  label: string;
  url: string;
  external?: boolean;
}

export interface ResumeProjectItem {
  id?: string;
  title: string;
  description: string;
  tags?: string[];
  links?: ResumeProjectLink[];
}

export interface ResumeEducation {
  degree: string;
  institution: string;
  period: string;
}

export interface ResumeSkillCategory {
  category: string;
  skills: string[];
}

export interface ResumeData {
  name: string;
  title: string;
  location: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  summary: string;
  skills: ResumeSkillCategory[];
  experience: ResumeExperience[];
  projects: ResumeProjectItem[];
  education: ResumeEducation[];
}

export const defaultResumeData: ResumeData = {
  name: AUTHOR_NAME,
  title: "Software Developer",
  location: "Port Harcourt, Nigeria",
  email: AUTHOR_EMAIL,
  githubUrl: GITHUB_URL,
  linkedinUrl: LINKEDIN_URL,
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
      links: [
        {
          label: "Live Site ↗",
          url: "https://eboyboy.com",
          external: true,
        },
      ],
    },
    {
      id: "urbanchef",
      title: "UrbanChef — Recipe community app",
      tags: ["mobile", "react-native", "expo", "typescript", "ai", "offline"],
      description:
        "React Native, Expo and TypeScript, with offline caching and AI-assisted features.",
      links: [
        {
          label: "Demo ↗",
          url: "https://urbanchef.femiblack.com",
          external: true,
        },
      ],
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
          url: "/blog/building-a-crossplatform-rust-app",
        },
      ],
    },
    {
      id: "doa",
      title: "Dead or Alive — Multiplayer guessing game",
      tags: ["web", "nuxt", "typescript", "realtime", "colyseus"],
      description:
        "Turn-based real-time game built with TypeScript, Nuxt and Colyseus, with server-synced game state.",
      links: [
        {
          label: "Demo ↗",
          url: "https://doa.femiblack.com",
          external: true,
        },
      ],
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

export interface ResumeOverrides extends Partial<ResumeData> {
  filterTags?: string[];
  projectIds?: string[];
  maxHighlightsPerRole?: number;
}

/**
 * Returns a customized resume by merging specific overrides into the default resume,
 * with optional tag-based filtering for highlights and project selection.
 */
export function getResume(overrides?: ResumeOverrides): ResumeData {
  if (!overrides) return defaultResumeData;

  let experience = overrides.experience || defaultResumeData.experience;
  let projects = overrides.projects || defaultResumeData.projects;

  // Filter or prioritize highlights by tags
  if (overrides.filterTags && overrides.filterTags.length > 0) {
    const targetTags = new Set(
      overrides.filterTags.map((t) => t.toLowerCase()),
    );
    experience = experience.map((exp) => {
      // Sort highlights: those matching target tags rank highest
      const sorted = [...exp.highlights].sort((a, b) => {
        const aScore = (a.tags || []).filter((t) =>
          targetTags.has(t.toLowerCase()),
        ).length;
        const bScore = (b.tags || []).filter((t) =>
          targetTags.has(t.toLowerCase()),
        ).length;
        return bScore - aScore;
      });

      // Limit highlights if specified or default to top 3 matching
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
        const aIdx = idMap.get(a.id!.toLowerCase()) ?? 999;
        const bIdx = idMap.get(b.id!.toLowerCase()) ?? 999;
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
    ...defaultResumeData,
    ...overrides,
    skills: overrides.skills || defaultResumeData.skills,
    experience,
    projects,
    education: overrides.education || defaultResumeData.education,
  };
}

export interface Project {
  id: string;
  year?: string;
  title: string;
  type: string;
  description: string;
  tags: string[];
  repoUrl?: string;
  demoUrl?: string;
  articleUrl?: string;
  status: "Active" | "Shipped" | "Archive";
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: "doa",
    year: "2026",
    title: "Dead or Alive",
    type: "Web Application",
    description: "A turn-based mental guessing game.",
    tags: ["Typescript", "Nuxt", "Colyseus"],
    repoUrl: "https://github.com/FemiBlack/codex",
    demoUrl: "https://doa.femiblack.com",
    articleUrl: "/blog/building-a-crossplatform-rust-app",
    status: "Shipped",
    featured: true,
  },
  {
    id: "urbanchef",
    year: "2026",
    title: "UrbanChef",
    type: "Mobile App",
    description: "An AI-enhanced recipe community application.",
    tags: ["React Native", "TypeScript", "Expo", "AI"],
    demoUrl: "https://urbanchef.femiblack.com",
    // repoUrl: "https://github.com/FemiBlack/md2epub",
    // articleUrl: "/blog/building-a-crossplatform-rust-app",
    status: "Shipped",
    featured: true,
  },
  // {
  //   id: "tresor",
  //   year: "2024",
  //   title: "Tresor",
  //   type: "Desktop & Mobile App",
  //   description: "A writer companion app for writing novels.",
  //   tags: ["Rust", "Tauri", "Vue", "SQLite"],
  //   repoUrl: "https://github.com/FemiBlack/md2epub",
  //   articleUrl: "/blog/building-a-crossplatform-rust-app",
  //   status: "Shipped",
  //   featured: false,
  // },
  {
    id: "horatio",
    year: "2025",
    title: "Horatio",
    type: "Desktop & Mobile App",
    description: "A writer companion and reader app for long-form novels.",
    tags: ["Rust", "Tauri", "Vue", "SQLite"],
    repoUrl: "https://github.com/FemiBlack/md2epub",
    articleUrl: "/blog/building-a-crossplatform-rust-app",
    status: "Shipped",
    featured: true,
  },
  {
    id: "gamblepause",
    year: "2026",
    title: "GamblePause Mobile App",
    type: "Mobile Application",
    description: "A gambing self-help application.",
    tags: ["iOS", "Android"],
    demoUrl: "https://gamblepause.com",
    status: "Shipped",
    featured: true,
  },
  {
    id: "personal-website",
    year: "2024",
    title: "femiblack.blog",
    type: "Personal Site & Garden",
    description:
      "My personal digital study, writing archive, and reading log. Built with Astro, static content collections, and zero client JavaScript.",
    tags: ["Astro", "Tailwind CSS", "MDX"],
    repoUrl: "https://github.com/FemiBlack",
    demoUrl: "/",
    status: "Shipped",
    featured: true,
  },
  {
    id: "eboyboy",
    year: "2023",
    title: "eBoyBoy",
    type: "Web Application",
    description: "A service provision and ecommerce platform.",
    tags: ["NodeJS", "Angular"],
    demoUrl: "https://eboyboy.com",
    status: "Shipped",
    featured: true,
  },
  {
    id: "revolt",
    year: "2021",
    title: "Revolt",
    type: "Web Experiment",
    description:
      "An exploratory web interface exploring canvas created identity cards.",
    tags: ["JavaScript", "HTML/CSS"],
    repoUrl: "https://github.com/FemiBlack/revolt",
    status: "Archive",
    featured: false,
  },
];

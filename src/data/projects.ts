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
    id: "crossplatform-reader",
    year: "2024",
    title: "Cross-Platform Novel Reader",
    type: "Desktop & Mobile App",
    description:
      "A distraction-free, local-first reader application tailored for serial web novels. Built with Rust and Tauri v2 with a Vue front end and SQLite storage.",
    tags: ["Rust", "Tauri v2", "Vue 3", "SQLite"],
    repoUrl: "https://github.com/FemiBlack",
    articleUrl: "/blog/building-a-crossplatform-rust-app",
    status: "Shipped",
    featured: true,
  },
  {
    id: "service-life-db",
    year: "2021",
    title: "Service Life Database",
    type: "Web Application",
    description:
      "A Flask and Vue single-page application built to catalog, calculate, and analyze structural service life datasets and maintenance estimates.",
    tags: ["Python", "Flask", "Vue", "MySQL"],
    repoUrl: "https://github.com/FemiBlack/flask-vue-building-spa",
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
    id: "cbsvote",
    year: "2021",
    title: "College Week Voting",
    type: "Web Application",
    description:
      "A web-based voting application used for student elections during college week, handling student authentication and real-time ballot counts.",
    tags: ["JavaScript", "Python", "MySQL"],
    repoUrl: "https://github.com/FemiBlack/cbsvote",
    status: "Archive",
    featured: true,
  },
  {
    id: "revolt",
    year: "2021",
    title: "Revolt",
    type: "Web Experiment",
    description:
      "An exploratory web interface exploring reactive front-end layouts and event handling.",
    tags: ["JavaScript", "HTML/CSS"],
    repoUrl: "https://github.com/FemiBlack/revolt",
    status: "Archive",
    featured: false,
  },
];

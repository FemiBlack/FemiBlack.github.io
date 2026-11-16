export const SITE_TITLE = "femiblack";
export const SITE_DESCRIPTION = "Full-stack developer and hobby writer. Notes on code, novels, music, and whatever I'm exploring.";
export const SITE_URL = "https://femiblack.com";
export const SITE_IMAGE = "/og-image.png";
export const AUTHOR_NAME = "Femi Black";
export const AUTHOR_EMAIL = "tadefemi02@gmail.com";
export const GITHUB_URL = "https://github.com/FemiBlack";
export const TWITTER_URL = "https://twitter.com/femiblacknet";
export const LINKEDIN_URL = "https://www.linkedin.com/in/tope-adefemi-323a96201/";

export const GISCUS = {
  // Global default: set to true to enable comments on posts by default, or false to make comments opt-in.
  // Individual posts can override this with `comments: true` or `comments: false` in their frontmatter.
  enabledByDefault: true,

  // GitHub repository configured on https://giscus.app
  repo: (import.meta.env?.PUBLIC_GISCUS_REPO as string) || "",
  repoId: (import.meta.env?.PUBLIC_GISCUS_REPO_ID as string) || "",
  category: (import.meta.env?.PUBLIC_GISCUS_CATEGORY as string) || "Announcements",
  categoryId: (import.meta.env?.PUBLIC_GISCUS_CATEGORY_ID as string) || "",

  // Mapping between blog posts and GitHub discussions
  mapping: "pathname",
  strict: "0",
  reactionsEnabled: "1",
  emitMetadata: "0",
  inputPosition: "bottom",
  lang: "en",
  loading: "lazy",

  // Themes matching our light/dark mode
  theme: {
    light: "noborder_light",
    dark: "noborder_dark",
  },
};


// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import mdx from "@astrojs/mdx";
import sitemap, { ChangeFreqEnum } from "@astrojs/sitemap";
import { unified, rehypeHeadingIds } from "@astrojs/markdown-remark";
import rehypeMermaid from "rehype-mermaid";
import rehypeAutolinkHeadings from "rehype-autolink-headings";

const mermaidPlugin = [
  rehypeMermaid,
  {
    strategy: "img-svg",
    dark: true,
    mermaidConfig: {
      theme: "base",
      fontFamily: "system-ui, -apple-system, 'Segoe UI', sans-serif",
      themeVariables: {
        primaryColor: "#fdecc8",
        primaryBorderColor: "#b45309",
        primaryTextColor: "#1c1917",
        lineColor: "#78716c",
        clusterBkg: "#f5f5f4",
        clusterBorder: "#78716c",
        edgeLabelBackground: "#f5f5f4",
        secondaryColor: "#f5f5f4",
        tertiaryColor: "#f5f5f4",
      },
    },
  },
];

const autolinkPlugin = [
  rehypeAutolinkHeadings,
  {
    behavior: "append",
    properties: {
      className: ["heading-anchor"],
      ariaLabel: "Link to section",
    },
    content: {
      type: "element",
      tagName: "span",
      properties: { className: ["heading-anchor-icon"], ariaHidden: "true" },
      children: [
        {
          type: "element",
          tagName: "svg",
          properties: {
            viewBox: "0 0 24 24",
            width: "16",
            height: "16",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round",
          },
          children: [
            {
              type: "element",
              tagName: "path",
              properties: {
                d: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71",
              },
              children: [],
            },
            {
              type: "element",
              tagName: "path",
              properties: {
                d: "M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71",
              },
              children: [],
            },
          ],
        },
      ],
    },
  },
];

// https://astro.build/config
export default defineConfig({
  site: "https://femiblack.github.io",

  markdown: {
    shikiConfig: {
      themes: {
        light: "github-light",
        dark: "github-dark",
      },
    },
    syntaxHighlight: {
      excludeLangs: ["mermaid"],
    },
    processor: unified({
      // @ts-ignore
      rehypePlugins: [rehypeHeadingIds, autolinkPlugin, mermaidPlugin],
    }),
  },

  vite: {
    plugins: [tailwindcss()],
    server: {
      allowedHosts: [
        "creatures-ultra-million-marble.trycloudflare.com",
        "1338-102-90-124-255.ngrok-free.app",
      ],
    },
  },

  integrations: [
    mdx(),
    sitemap({
      serialize(item) {
        if (item.url.includes("/blog/")) {
          item.changefreq = ChangeFreqEnum.WEEKLY;
          item.priority = 0.8;
        } else {
          item.changefreq = ChangeFreqEnum.DAILY;
          item.priority = 0.9;
        }
        return item;
      },
    }),
  ],
});

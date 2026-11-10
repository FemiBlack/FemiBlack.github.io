import type { APIContext } from "astro";
import { getCollection } from "astro:content";
import { SITE_TITLE, SITE_DESCRIPTION, SITE_URL } from "../consts";
import rss from "@astrojs/rss";
import sanitizeHtml from "sanitize-html";
import MarkdownIt from "markdown-it";

const parser = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
});

/**
 * Pre-processes raw post body (handling .mdx and markdown files):
 * 1. Strips HTML/markdown comments: `<!-- ... -->`
 * 2. Strips MDX import and export statements: `import ... from ...`
 * 3. Converts custom MDX component tags (e.g. <BookCard>, <MusicCard>)
 *    into clean semantic blockquotes for RSS readers instead of raw broken JSX tags.
 */
function cleanContentForRss(rawBody: string = ""): string {
  let content = rawBody;

  // 1. Strip all HTML / markdown comments
  content = content.replace(/<!--[\s\S]*?-->/g, "");

  // 2. Strip MDX import / export statements
  content = content.replace(/^import\s+.*?from\s+['"].*?['"];?$/gm, "");
  content = content.replace(/^export\s+.*?;?$/gm, "");

  // 3. Convert custom MDX component calls (<BookCard>, <MusicCard>) into clean blockquotes for RSS readers
  content = content.replace(
    /<BookCard[^>]*?\btitle=["']([^"']+)["'][^>]*?\bauthor=["']([^"']+)["'][^>]*?>/gi,
    "\n> **Book: $1** (by $2)\n>"
  );
  content = content.replace(/<\/BookCard>/gi, "\n");

  content = content.replace(
    /<MusicCard[^>]*?\btitle=["']([^"']+)["'][^>]*?\bartist=["']([^"']+)["'][^>]*?>/gi,
    "\n> **Listening: $1** ($2)\n>"
  );
  content = content.replace(/<\/MusicCard>/gi, "\n");

  // 4. Strip any remaining non-code JSX tags (standalone custom components)
  content = content.replace(/^[ \t]*<[A-Z][a-zA-Z0-9]*[^>]*\/?>[ \t]*$/gm, "");
  content = content.replace(/^[ \t]*<\/[A-Z][a-zA-Z0-9]*>[ \t]*$/gm, "");

  return content.trim();
}

export async function GET(context: APIContext) {
  const posts = await getCollection("blog");

  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site || SITE_URL,
    items: posts
      .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf())
      .map((post) => {
        const cleanedBody = cleanContentForRss(post.body);
        const renderedHtml = parser.render(cleanedBody);
        const sanitizedHtml = sanitizeHtml(renderedHtml, {
          allowedTags: sanitizeHtml.defaults.allowedTags.concat([
            "img",
            "pre",
            "code",
            "blockquote",
            "figure",
            "figcaption",
          ]),
          allowedAttributes: {
            ...sanitizeHtml.defaults.allowedAttributes,
            img: ["src", "alt", "title", "width", "height", "loading"],
            code: ["class"],
            pre: ["class"],
          },
        });

        return {
          title: post.data.title,
          description: post.data.description,
          link: `/blog/${post.id}/`,
          pubDate: post.data.pubDate,
          categories: post.data.tags,
          content: sanitizedHtml,
        };
      }),
    customData: `<language>en-us</language>`,
  });
}

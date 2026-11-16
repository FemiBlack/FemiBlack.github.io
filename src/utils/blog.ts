import { getCollection, type CollectionEntry } from "astro:content";

export type BlogPost = CollectionEntry<"blog">;

export interface GetBlogPostsOptions {
  includeDrafts?: boolean;
}

/**
 * Retrieves blog posts sorted by publication date descending (newest first).
 * By default, filters out unpublished posts.
 */
export async function getBlogPosts(options: GetBlogPostsOptions = {}): Promise<BlogPost[]> {
  const { includeDrafts = false } = options;
  const posts = await getCollection("blog");

  return posts
    .filter((post) => (includeDrafts ? true : Boolean(post.data.isPublished)))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/**
 * Calculates post counts per tag from a list of posts.
 */
export function getTagCounts(posts: BlogPost[]): Record<string, number> {
  return posts.reduce<Record<string, number>>((acc, post) => {
    (post.data.tags || []).forEach((tag) => {
      acc[tag] = (acc[tag] || 0) + 1;
    });
    return acc;
  }, {});
}


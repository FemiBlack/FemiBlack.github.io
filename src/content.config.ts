import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

const imageAttributionSchema = z.union([
  z.string(),
  z.object({
    text: z.string().optional(),
    author: z.string().optional(),
    source: z.string().optional(),
    url: z.string().optional(),
    isAi: z.boolean().optional(),
  }),
]);

const blog = defineCollection({
  loader: glob({ base: "./src/content/blog", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    isPublished: z.boolean().optional(),
    heroImage: z
      .object({
        src: z.string(),
        alt: z.string().optional().default(""),
        caption: z.string().optional(),
        attribution: imageAttributionSchema.optional(),
        credit: imageAttributionSchema.optional(),
      })
      .optional(),
    tags: z.array(z.string()),
    comments: z.boolean().optional(),
  }),
});

const shelf = defineCollection({
  loader: glob({ base: "./src/content/shelf", pattern: "**/*.{md,mdx}" }),
  schema: z.object({
    title: z.string(),
    creator: z.string(), // author or artist
    type: z.enum(["book", "music"]),
    status: z.string().optional(), // e.g. "Reading", "Finished", "Listening", "On repeat"
    rating: z.string().optional(),
    link: z.string().optional(),
    linkLabel: z.string().optional(),
    date: z.coerce.date().optional(),
  }),
});

export const collections = { blog, shelf };

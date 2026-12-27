import { defineField, defineType } from "sanity";
import { seoField } from "@/sanity/schemaTypes/seo";

export const okcNewsPost = defineType({
  name: "okcNewsPost",
  title: "OKC News or Blog Post",
  type: "document",
  description:
    "Write a store update or journal story. Save a draft while you work, then Publish to add it to the website.",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      description: "This becomes the page URL. Click Generate after you enter the title.",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "author",
      title: "Author",
      type: "string",
      description: "Name shown on the story. Example: Rainier Arms OKC.",
      initialValue: "Rainier Arms OKC",
    }),
    defineField({
      name: "publishedAt",
      title: "Published date",
      type: "datetime",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "coverImage",
      title: "Cover image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "excerpt",
      title: "Excerpt",
      type: "text",
      rows: 3,
      description: "Short summary used on the blog listing and homepage.",
      validation: (rule) => rule.required().max(280),
    }),
    defineField({
      name: "body",
      title: "Story",
      type: "array",
      of: [
        { type: "block" },
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Alt text",
              type: "string",
            }),
          ],
        },
      ],
    }),
    seoField,
  ],
  preview: {
    select: {
      title: "title",
      author: "author",
      media: "coverImage",
      date: "publishedAt",
    },
    prepare({ title, author, media, date }) {
      const formatted = date ? new Date(date).toLocaleDateString("en-US") : "No date";
      return {
        title: title || "Untitled story",
        subtitle: `${formatted}${author ? ` · ${author}` : ""}`,
        media,
      };
    },
  },
});

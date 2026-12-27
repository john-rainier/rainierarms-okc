import { defineField, defineType } from "sanity";
import { seoField } from "@/sanity/schemaTypes/seo";

export const okcNewsPost = defineType({
  name: "okcNewsPost",
  title: "OKC News or Blog Post",
  type: "document",
  description:
    "Write a new store update or journal story. The current blog stories already appear on the live site. Save a draft while you work, then Publish to add this story to /blog/.",
  fields: [
    defineField({
      name: "title",
      title: "Story Title",
      type: "string",
      description: "The headline customers see on the Blog page and at the top of the story.",
      placeholder: "Why Performance-Driven Shooters Choose Double Stack 1911 Pistols",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Page Web Address",
      type: "slug",
      description:
        "This becomes the page URL, such as rainierarmsokc.com/your-story-name/. Click Generate after you enter the title. Use lowercase words with dashes.",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "author",
      title: "Author Name",
      type: "string",
      description: "Name shown on the story. Example: Rainier Arms OKC.",
      placeholder: "Rainier Arms OKC",
      initialValue: "Rainier Arms OKC",
    }),
    defineField({
      name: "publishedAt",
      title: "Published Date",
      type: "datetime",
      description: "The date shown on the story and used to sort the Blog page, newest first.",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "coverImage",
      title: "Cover Photo",
      type: "image",
      description: "The large photo at the top of the story and on the Blog listing card.",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Photo Description (for Google & Screen Readers)",
          type: "string",
          description: "Short description of the cover photo. Example: Staccato pistols on the OKC counter.",
          placeholder: "Staccato pistols displayed at Rainier Arms OKC",
        }),
      ],
    }),
    defineField({
      name: "excerpt",
      title: "Short Summary",
      type: "text",
      rows: 3,
      description:
        "One or two sentences used on the Blog listing and homepage story cards. Keep it under 280 characters.",
      placeholder: "A quick look at why double-stack 1911 pistols are showing up on more OKC counters.",
      validation: (rule) => rule.required().max(280),
    }),
    defineField({
      name: "body",
      title: "Full Story",
      type: "array",
      description: "The full article customers read after they open the story.",
      of: [
        { type: "block" },
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Photo Description (for Google & Screen Readers)",
              type: "string",
              description: "Short description of this photo inside the story.",
              placeholder: "Shooter holding a suppressed rifle at an OKC demo day",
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

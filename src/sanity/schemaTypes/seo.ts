import { defineField, defineType } from "sanity";

export const seo = defineType({
  name: "seo",
  title: "SEO",
  type: "object",
  description: "Optional search and social overrides. Leave blank to keep the current website metadata.",
  options: { collapsible: true, collapsed: false },
  fields: [
    defineField({
      name: "title",
      title: "SEO Title",
      type: "string",
      description: "Aim for 50–60 characters. Leave blank to keep the current page title.",
      validation: (rule) =>
        rule.max(60).warning("SEO titles usually work best at 50–60 characters."),
    }),
    defineField({
      name: "description",
      title: "Meta Description",
      type: "text",
      rows: 3,
      description: "Aim for 140–160 characters. Leave blank to keep the current page description.",
      validation: (rule) =>
        rule.max(160).warning("Meta descriptions usually work best at 140–160 characters."),
    }),
    defineField({
      name: "focusKeyword",
      title: "Focus Keyword",
      type: "string",
      description: "Optional. The main phrase this page should be known for, such as “Oklahoma City gun store”.",
    }),
    defineField({
      name: "ogImage",
      title: "Social Share Image (OG Image)",
      type: "image",
      description: "Optional image used when this page is shared. Leave blank to keep the current share image.",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          type: "string",
        }),
      ],
    }),
  ],
});

export const seoField = defineField({
  name: "seo",
  title: "SEO",
  type: "seo",
});

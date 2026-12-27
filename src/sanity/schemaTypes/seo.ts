import { defineField, defineType } from "sanity";

export const seo = defineType({
  name: "seo",
  title: "Google Search & Link Preview (Optional)",
  type: "object",
  description:
    "Leave blank to use the site's automatic default SEO. Fill these in only when you want to replace the Google title, search snippet, or share image for this page.",
  options: { collapsible: true, collapsed: true },
  fields: [
    defineField({
      name: "title",
      title: "Google Search Title",
      type: "string",
      description:
        "The blue headline people see in Google results and browser tabs. Leave blank to keep the automatic title. Ideal length is about 50–60 characters.",
      placeholder: "Oklahoma City Gun Store & Gunsmith | Rainier Arms OKC",
      validation: (rule) =>
        rule.max(60).warning("Google titles usually work best at 50–60 characters."),
    }),
    defineField({
      name: "description",
      title: "Google Search Description",
      type: "text",
      rows: 3,
      description:
        "The short paragraph under the Google title. Leave blank to keep the automatic description. Ideal length is about 140–160 characters.",
      placeholder:
        "Rainier Arms Oklahoma City is the flagship gun store and gunsmith at 3208 Cooke Way.",
      validation: (rule) =>
        rule.max(160).warning("Google descriptions usually work best at 140–160 characters."),
    }),
    defineField({
      name: "focusKeyword",
      title: "Main Search Phrase",
      type: "string",
      description:
        "Optional. The main phrase this page should be known for. Example: Oklahoma City gun store.",
      placeholder: "Oklahoma City gun store",
    }),
    defineField({
      name: "ogImage",
      title: "Link Preview Image",
      type: "image",
      description:
        "Optional picture shown when someone texts or shares this page on Facebook, iMessage, or Slack. Leave blank to keep the current share image.",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Photo Description (for Google & Screen Readers)",
          type: "string",
          description: "Short description of the share image. Example: Front of the Rainier Arms OKC building.",
          placeholder: "Front of the Rainier Arms OKC building with the store sign",
        }),
      ],
    }),
  ],
});

export const seoField = defineField({
  name: "seo",
  title: "Google Search & Link Preview (Optional)",
  type: "seo",
  description: "Leave blank to use the site's automatic default SEO.",
});

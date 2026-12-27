import { defineField, defineType } from "sanity";
import { seoField } from "@/sanity/schemaTypes/seo";

export const okcEvent = defineType({
  name: "okcEvent",
  title: "OKC Event or Special",
  type: "document",
  description:
    "Cars & Calibers dates, demo days, and in-store specials. Save a draft first, then Publish when customers should see it.",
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
      description: "Used internally. Click Generate after you enter the title.",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "dateTimeText",
      title: "Date and time",
      type: "string",
      description: "Write it the way customers should read it, such as “Saturday, April 18 · 10 AM – 4 PM CT”.",
    }),
    defineField({
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 4,
      description: "A short description for the events page and homepage.",
    }),
    defineField({
      name: "coverImage",
      title: "Cover or flyer image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          type: "string",
          description: "Describe the flyer or photo for accessibility.",
        }),
      ],
    }),
    defineField({
      name: "ctaLabel",
      title: "Button label",
      type: "string",
      description: "Optional. Example: “Get directions” or “See details”.",
    }),
    defineField({
      name: "ctaUrl",
      title: "Button URL",
      type: "url",
      description: "Optional. Full https:// link or a site path such as /contact/.",
      validation: (rule) =>
        rule.uri({
          allowRelative: true,
          scheme: ["http", "https"],
        }),
    }),
    defineField({
      name: "active",
      title: "Show on the website",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "featured",
      title: "Feature on the homepage",
      type: "boolean",
      description: "Featured events appear on the homepage as well as the Events page.",
      initialValue: false,
    }),
    seoField,
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "dateTimeText",
      media: "coverImage",
      active: "active",
    },
    prepare({ title, subtitle, media, active }) {
      return {
        title: title || "Untitled event",
        subtitle: `${active === false ? "Hidden" : "Active"}${subtitle ? ` · ${subtitle}` : ""}`,
        media,
      };
    },
  },
});

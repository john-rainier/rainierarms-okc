import { defineField, defineType } from "sanity";
import { seoField } from "@/sanity/schemaTypes/seo";

export const okcEvent = defineType({
  name: "okcEvent",
  title: "OKC Event or Special",
  type: "document",
  description:
    "Cars & Calibers dates, demo days, and in-store specials. These appear on the Events page. Save a draft first, then Publish when customers should see it.",
  fields: [
    defineField({
      name: "title",
      title: "Event Name",
      type: "string",
      description: "The event title customers see on the Events page and, if featured, on the homepage.",
      placeholder: "Cars & Calibers at Rainier Arms OKC",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "slug",
      title: "Short Web Name",
      type: "slug",
      description:
        "A short internal name made from the event title. Click Generate after you enter the event name. Customers do not type this.",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "dateTimeText",
      title: "Date and Time",
      type: "string",
      description:
        "Write the date and time the way customers should read it on the Events page. Example: Saturday, April 18 · 10 AM – 4 PM CT",
      placeholder: "Saturday, April 18 · 10 AM – 4 PM CT",
    }),
    defineField({
      name: "summary",
      title: "Short Event Summary",
      type: "text",
      rows: 4,
      description: "A short description shown on the Events page and, if featured, on the homepage.",
      placeholder: "Cars, food trucks, and manufacturer booths outside the OKC showroom.",
    }),
    defineField({
      name: "coverImage",
      title: "Event Photo or Flyer",
      type: "image",
      description: "Optional photo or flyer shown with this event on the Events page.",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Photo Description (for Google & Screen Readers)",
          type: "string",
          description: "Short description of the flyer or photo. Example: Cars lined up outside Rainier Arms OKC.",
          placeholder: "Cars and Calibers crowd outside the Rainier Arms OKC building",
        }),
      ],
    }),
    defineField({
      name: "ctaLabel",
      title: "Button Text",
      type: "string",
      description: "Optional button under the event summary. Example: Get directions or See details.",
      placeholder: "Get directions",
    }),
    defineField({
      name: "ctaUrl",
      title: "Button Link",
      type: "url",
      description:
        "Where the event button should go. Use a site path such as /contact/ or a full https:// link. The button only appears when both the button text and link are filled in.",
      placeholder: "/contact/",
      validation: (rule) =>
        rule.uri({
          allowRelative: true,
          scheme: ["http", "https"],
        }),
    }),
    defineField({
      name: "active",
      title: "Show This Event on the Website",
      type: "boolean",
      description: "Turn off to keep the event in Studio without showing it on the live site.",
      initialValue: true,
    }),
    defineField({
      name: "featured",
      title: "Also Show This Event on the Homepage",
      type: "boolean",
      description: "Turn on to feature this event on the homepage as well as the Events page.",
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

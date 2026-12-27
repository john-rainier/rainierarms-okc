import { defineField, defineType } from "sanity";
import { seoField } from "@/sanity/schemaTypes/seo";

export const okcStoreSettings = defineType({
  name: "okcStoreSettings",
  title: "OKC Store Settings",
  type: "document",
  description:
    "One shared settings page for the Oklahoma City store. Save a draft while you edit, then Publish when the website should update.",
  fields: [
    defineField({
      name: "announcementEnabled",
      title: "Show announcement banner",
      type: "boolean",
      description: "Turn this on to show a banner at the top of the website. Leave it off to hide the banner.",
      initialValue: false,
    }),
    defineField({
      name: "announcementMessage",
      title: "Announcement message",
      type: "text",
      rows: 3,
      description: "Holiday hours, weather closures, or a short store update. Keep it to one or two sentences.",
      hidden: ({ document }) => !document?.announcementEnabled,
    }),
    defineField({
      name: "announcementLinkLabel",
      title: "Announcement link label",
      type: "string",
      description: "Optional button text, such as “See holiday hours”.",
      hidden: ({ document }) => !document?.announcementEnabled,
    }),
    defineField({
      name: "announcementLinkUrl",
      title: "Announcement link URL",
      type: "url",
      description: "Optional. Use a full https:// link or a site path such as /events/.",
      hidden: ({ document }) => !document?.announcementEnabled,
      validation: (rule) =>
        rule.uri({
          allowRelative: true,
          scheme: ["http", "https"],
        }),
    }),
    defineField({
      name: "hoursOverride",
      title: "Store hours override",
      type: "string",
      description:
        "Leave blank to keep the regular hours: Mon–Sat 10:00 AM – 6:00 PM CT | Sun Closed. Fill this in only when hours change.",
    }),
    defineField({
      name: "phoneOverride",
      title: "Phone override",
      type: "string",
      description: "Leave blank to keep (405) 764-0750. Use the same display format customers should see.",
    }),
    defineField({
      name: "heroEyebrowOverride",
      title: "Homepage hero eyebrow",
      type: "string",
      description: "Small label above the homepage headline. Leave blank to keep the current wording.",
    }),
    defineField({
      name: "heroHeadlineOverride",
      title: "Homepage hero headline",
      type: "string",
      description: "Main homepage headline. Leave blank to keep the current SEO headline.",
    }),
    defineField({
      name: "heroSubheadlineOverride",
      title: "Homepage hero subheadline",
      type: "text",
      rows: 4,
      description: "Paragraph under the homepage headline. Leave blank to keep the current copy.",
    }),
    seoField,
  ],
  preview: {
    prepare() {
      return { title: "OKC Store Settings" };
    },
  },
});

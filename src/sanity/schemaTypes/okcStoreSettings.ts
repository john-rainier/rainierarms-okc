import { defineField, defineType } from "sanity";
import { LIVE_STORE_SETTINGS } from "@/sanity/liveContent";

export const okcStoreSettings = defineType({
  name: "okcStoreSettings",
  title: "OKC Store Settings",
  type: "document",
  description:
    "One shared settings page for the Oklahoma City store. Use the tabs across the top. Save a draft while you edit, then Publish when the website should update.",
  groups: [
    { name: "store", title: "Store Info & Hours", default: true },
    { name: "promo", title: "Top Promo / Holiday Bar" },
    { name: "hero", title: "Homepage Hero" },
    { name: "seo", title: "Google SEO (Optional)" },
  ],
  fields: [
    defineField({
      name: "hoursOverride",
      title: "Store Hours",
      type: "string",
      group: "store",
      description:
        "Shown in the footer, Contact page, Visit bar, and other store-info spots. Type the hours the way customers should read them. Example format: Mon–Sat 10:00 AM – 6:00 PM CT | Sun Closed",
      placeholder: "Mon–Sat 10:00 AM – 6:00 PM CT | Sun Closed",
      initialValue: LIVE_STORE_SETTINGS.hoursOverride,
    }),
    defineField({
      name: "phoneOverride",
      title: "Store Phone Number",
      type: "string",
      group: "store",
      description:
        "Shown in the header, homepage Call button, footer, Contact page, and Visit bar. Use the same display format customers should see.",
      placeholder: "(405) 764-0750",
      initialValue: LIVE_STORE_SETTINGS.phoneOverride,
    }),
    defineField({
      name: "emailOverride",
      title: "Store Email",
      type: "string",
      group: "store",
      description:
        "Shown in the footer and on the Contact page. Customers tap this to email the OKC store.",
      placeholder: "storefrontokc@rainierarms.com",
      initialValue: LIVE_STORE_SETTINGS.emailOverride,
    }),
    defineField({
      name: "announcementEnabled",
      title: "Turn On Top Promo / Holiday Bar",
      type: "boolean",
      group: "promo",
      description:
        "Shows a slim announcement strip at the very top of every page on rainierarmsokc.com (great for holiday hours, sales, or closures). Leave OFF when you don't need a banner.",
      initialValue: false,
    }),
    defineField({
      name: "announcementMessage",
      title: "Promo / Holiday Bar Message",
      type: "text",
      rows: 3,
      group: "promo",
      description:
        "The sentence customers read in the slim bar at the very top of every page. Keep it to one or two sentences.",
      placeholder: "Holiday hours: we close at 4:00 PM CT on Christmas Eve. Merry Christmas from the OKC team.",
      hidden: ({ document }) => !document?.announcementEnabled,
    }),
    defineField({
      name: "announcementLinkLabel",
      title: "Promo Bar Button Text",
      type: "string",
      group: "promo",
      description:
        "Optional button on the right side of the top promo bar. Leave blank if the message does not need a button.",
      placeholder: "See holiday hours",
      hidden: ({ document }) => !document?.announcementEnabled,
    }),
    defineField({
      name: "announcementLinkUrl",
      title: "Promo Bar Button Link",
      type: "url",
      group: "promo",
      description:
        "Where the promo bar button should go. Use a site path such as /events/ or a full https:// link.",
      placeholder: "/events/",
      hidden: ({ document }) => !document?.announcementEnabled,
      validation: (rule) =>
        rule.uri({
          allowRelative: true,
          scheme: ["http", "https"],
        }),
    }),
    defineField({
      name: "heroEyebrowOverride",
      title: "Small Label Above Main Headline",
      type: "string",
      group: "hero",
      description: "Shown at the very top of the homepage over the hero background, above the main headline.",
      placeholder: "Oklahoma City Retail Showroom & Gunsmith",
      initialValue: LIVE_STORE_SETTINGS.heroEyebrowOverride,
    }),
    defineField({
      name: "heroHeadlineOverride",
      title: "Main Homepage Headline",
      type: "string",
      group: "hero",
      description: "Shown at the very top of the homepage over the hero background. This is the large homepage title.",
      placeholder: "Oklahoma City Gun Store, Gunsmithing & FFL Transfers",
      initialValue: LIVE_STORE_SETTINGS.heroHeadlineOverride,
    }),
    defineField({
      name: "heroSubheadlineOverride",
      title: "Homepage Subtitle",
      type: "text",
      rows: 4,
      group: "hero",
      description:
        "Shown at the very top of the homepage over the hero background, in the paragraph under the main headline.",
      placeholder:
        "Rainier Arms Oklahoma City is a store built by and for firearm enthusiasts. We expanded from Washington into Oklahoma City in 2023 and opened a two-story flagship showroom near Will Rogers World Airport.",
      initialValue: LIVE_STORE_SETTINGS.heroSubheadlineOverride,
    }),
    defineField({
      name: "seo",
      title: "Google Search & Link Preview (Optional)",
      type: "seo",
      group: "seo",
      description:
        "Leave blank to use the site's automatic default SEO. These fields only change the homepage Google title, search snippet, and share image.",
    }),
  ],
  preview: {
    prepare() {
      return { title: "OKC Store Settings" };
    },
  },
});

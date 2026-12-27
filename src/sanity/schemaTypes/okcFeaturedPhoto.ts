import { defineField, defineType } from "sanity";
import { PHOTO_SLOTS } from "@/sanity/liveContent";

export { PHOTO_SLOTS };

export const okcFeaturedPhoto = defineType({
  name: "okcFeaturedPhoto",
  title: "OKC Featured Photo",
  type: "document",
  description:
    "Replace one specific photo on the OKC website. Pick where it appears, upload the photo, add a short description, then Publish.",
  fields: [
    defineField({
      name: "slot",
      title: "Where This Photo Appears on the Site",
      type: "string",
      description:
        "Choose the exact website spot this photo should fill, such as Homepage — 2011s, Lights & Optics Card.",
      options: { list: [...PHOTO_SLOTS], layout: "dropdown" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "image",
      title: "Photo",
      type: "image",
      description:
        "Upload the photo customers should see in that spot. Use the hotspot circle to keep faces, guns, or the building sign in frame.",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "alt",
      title: "Photo Description (for Google & Screen Readers)",
      type: "string",
      description:
        "A short sentence describing what is in the photo. Google and screen readers use this. Example: Customers at the OKC counter.",
      placeholder: "Customers packed around the counter inside the Rainier Arms OKC showroom",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "caption",
      title: "Short Label on the Photo (Optional)",
      type: "string",
      description:
        "Optional. Used as the small label on homepage gallery photos and hero slides. Example: SHOWROOM // FLAGSHIP FLOOR",
      placeholder: "SHOWROOM // FLAGSHIP FLOOR",
    }),
    defineField({
      name: "displayOrder",
      title: "Sort Order",
      type: "number",
      description:
        "Lower numbers appear first in this Studio list. This does not move the photo to a different spot on the website.",
      placeholder: "10",
      initialValue: 10,
    }),
    defineField({
      name: "active",
      title: "Show This Photo on the Website",
      type: "boolean",
      description: "Turn off to keep the photo in Studio without showing it on the live site.",
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      slot: "slot",
      media: "image",
      active: "active",
    },
    prepare({ slot, media, active }) {
      const match = PHOTO_SLOTS.find((item) => item.value === slot);
      return {
        title: match?.title || "Featured photo",
        subtitle: `${slot || "No spot selected"}${active === false ? " · Hidden" : ""}`,
        media,
      };
    },
  },
});

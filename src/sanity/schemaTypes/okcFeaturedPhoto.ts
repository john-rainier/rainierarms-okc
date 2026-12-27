import { defineField, defineType } from "sanity";

export const PHOTO_SLOTS = [
  { title: "Homepage hero slide 1 — building exterior", value: "hero-1" },
  { title: "Homepage hero slide 2 — showroom floor", value: "hero-2" },
  { title: "Homepage hero slide 3 — optics counter", value: "hero-3" },
  { title: "Homepage hero slide 4 — Staccato / NFA", value: "hero-4" },
  { title: "Homepage section 01 — About Us", value: "home-about" },
  { title: "Homepage section 02 — Oklahoma City 2023", value: "home-flagship" },
  { title: "Homepage section 03 — The Showroom", value: "home-showroom" },
  { title: "Homepage section 04 — Top Brands", value: "home-brands" },
  { title: "Homepage section 05 — Suppressed Rifles", value: "home-suppressors" },
  { title: "Homepage section 06 — Staccato & Custom 2011s", value: "home-staccato" },
  { title: "Homepage section 07 — Gunsmithing", value: "home-gunsmithing" },
  { title: "Homepage section 08 — Community / Cars & Calibers", value: "home-community" },
  { title: "Homepage gallery photo 1", value: "gallery-1" },
  { title: "Homepage gallery photo 2", value: "gallery-2" },
  { title: "Homepage gallery photo 3", value: "gallery-3" },
  { title: "Homepage gallery photo 4", value: "gallery-4" },
  { title: "Homepage gallery photo 5", value: "gallery-5" },
  { title: "Homepage gallery photo 6", value: "gallery-6" },
  { title: "Homepage gallery photo 7", value: "gallery-7" },
  { title: "Homepage gallery photo 8", value: "gallery-8" },
  { title: "Homepage gallery photo 9", value: "gallery-9" },
  { title: "Showroom page hero", value: "showroom-hero" },
  { title: "Showroom section 01 — Custom ARs", value: "showroom-1" },
  { title: "Showroom section 02 — Suppressed hosts", value: "showroom-2" },
  { title: "Showroom section 03 — Studio builds", value: "showroom-3" },
  { title: "Showroom section 04 — Showroom rifles", value: "showroom-4" },
  { title: "Showroom section 05 — Staccato", value: "showroom-5" },
  { title: "Showroom section 06 — Custom 2011s", value: "showroom-6" },
  { title: "Events page hero", value: "events-hero" },
] as const;

export const okcFeaturedPhoto = defineType({
  name: "okcFeaturedPhoto",
  title: "OKC Featured Photo",
  type: "document",
  description:
    "Replace a specific homepage or showroom photo. Pick the slot, upload the image, add alt text, then Publish.",
  fields: [
    defineField({
      name: "slot",
      title: "Where should this photo appear?",
      type: "string",
      description: "Choose the website location this photo should replace.",
      options: { list: [...PHOTO_SLOTS], layout: "dropdown" },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "image",
      title: "Photo",
      type: "image",
      description: "Upload the photo, then use the hotspot to keep the important part of the image in frame.",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "alt",
      title: "Alt text",
      type: "string",
      description: "Short description of the photo for accessibility and search. Example: “Customers at the OKC counter.”",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "caption",
      title: "Caption",
      type: "string",
      description: "Optional short label. Used on gallery photos and hero slide labels when filled in.",
    }),
    defineField({
      name: "displayOrder",
      title: "Display order",
      type: "number",
      description: "Lower numbers appear first if more than one photo is assigned to the same slot.",
      initialValue: 10,
    }),
    defineField({
      name: "active",
      title: "Show this photo on the website",
      type: "boolean",
      description: "Turn off to keep the photo in Studio without showing it on the live site.",
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: "slot",
      media: "image",
      active: "active",
      alt: "alt",
    },
    prepare({ title, media, active, alt }) {
      const slot = PHOTO_SLOTS.find((item) => item.value === title);
      return {
        title: slot?.title || title || "Featured photo",
        subtitle: `${active === false ? "Hidden" : "Active"}${alt ? ` · ${alt}` : ""}`,
        media,
      };
    },
  },
});

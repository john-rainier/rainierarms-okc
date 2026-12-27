import type { StructureResolver } from "sanity/structure";

const SETTINGS_ID = "okcStoreSettings";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Rainier Arms OKC")
    .items([
      S.listItem()
        .title("OKC Store Settings")
        .id(SETTINGS_ID)
        .child(
          S.document()
            .schemaType("okcStoreSettings")
            .documentId(SETTINGS_ID)
            .title("OKC Store Settings"),
        ),
      S.divider(),
      S.listItem()
        .title("OKC Featured Photos")
        .schemaType("okcFeaturedPhoto")
        .child(
          S.documentTypeList("okcFeaturedPhoto")
            .title("OKC Featured Photos")
            .defaultOrdering([{ field: "displayOrder", direction: "asc" }]),
        ),
      S.listItem()
        .title("OKC Events & Specials")
        .schemaType("okcEvent")
        .child(S.documentTypeList("okcEvent").title("OKC Events & Specials")),
      S.listItem()
        .title("OKC News & Blog Posts")
        .schemaType("okcNewsPost")
        .child(
          S.documentTypeList("okcNewsPost")
            .title("OKC News & Blog Posts")
            .defaultOrdering([{ field: "publishedAt", direction: "desc" }]),
        ),
    ]);

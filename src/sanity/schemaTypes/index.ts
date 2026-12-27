import { okcEvent } from "@/sanity/schemaTypes/okcEvent";
import { okcFeaturedPhoto } from "@/sanity/schemaTypes/okcFeaturedPhoto";
import { okcNewsPost } from "@/sanity/schemaTypes/okcNewsPost";
import { okcStoreSettings } from "@/sanity/schemaTypes/okcStoreSettings";
import { seo } from "@/sanity/schemaTypes/seo";

export const schemaTypes = [seo, okcStoreSettings, okcFeaturedPhoto, okcEvent, okcNewsPost];

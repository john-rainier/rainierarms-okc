import "server-only";

import { cacheLife } from "next/cache";
import type { QueryParams } from "next-sanity";
import { client } from "@/sanity/lib/client";

export async function sanityFetch<T>(query: string, params: QueryParams = {}): Promise<T | null> {
  "use cache";
  cacheLife({ stale: 60, revalidate: 60, expire: 3600 });

  try {
    return await client.fetch<T>(query, params);
  } catch {
    return null;
  }
}

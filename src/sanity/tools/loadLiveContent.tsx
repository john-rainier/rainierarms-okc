"use client";

import { DownloadIcon } from "@sanity/icons/Download";
import { definePlugin, useClient, type SanityClient } from "sanity";
import { useState } from "react";
import postsData from "@/content/posts.json";
import {
  LIVE_FEATURED_PHOTOS,
  LIVE_STORE_SETTINGS,
  SETTINGS_ID,
  filenameFromSrc,
  photoDocumentId,
} from "@/sanity/liveContent";

type ExistingPhoto = {
  _id: string;
  slot?: string;
  image?: { asset?: { _ref?: string } };
};

type ExistingSettings = {
  _id: string;
  hoursOverride?: string;
  phoneOverride?: string;
  emailOverride?: string;
  heroEyebrowOverride?: string;
  heroHeadlineOverride?: string;
  heroSubheadlineOverride?: string;
  announcementMessage?: string;
};

function filled(value?: string | null): boolean {
  return Boolean(value?.trim());
}

function settingsHaveContent(doc?: ExistingSettings | null): boolean {
  if (!doc) return false;
  return (
    filled(doc.hoursOverride) ||
    filled(doc.phoneOverride) ||
    filled(doc.emailOverride) ||
    filled(doc.heroEyebrowOverride) ||
    filled(doc.heroHeadlineOverride) ||
    filled(doc.heroSubheadlineOverride) ||
    filled(doc.announcementMessage)
  );
}

function photoHasImage(doc?: ExistingPhoto | null): boolean {
  return Boolean(doc?.image?.asset?._ref);
}

async function fetchExisting(client: SanityClient) {
  return client.fetch<{
    settings: ExistingSettings[];
    photos: ExistingPhoto[];
  }>(
    `{
      "settings": *[_id in [$settingsId, $settingsDraftId]]{_id, hoursOverride, phoneOverride, emailOverride, heroEyebrowOverride, heroHeadlineOverride, heroSubheadlineOverride, announcementMessage},
      "photos": *[_type == "okcFeaturedPhoto"]{_id, slot, image}
    }`,
    {
      settingsId: SETTINGS_ID,
      settingsDraftId: `drafts.${SETTINGS_ID}`,
    },
  );
}

async function uploadLivePhoto(client: SanityClient, src: string) {
  const response = await fetch(new URL(src, window.location.origin));
  if (!response.ok) {
    throw new Error(`Could not load the current photo at ${src}.`);
  }
  const blob = await response.blob();
  return client.assets.upload("image", blob, { filename: filenameFromSrc(src) });
}

async function loadLiveContent(
  client: SanityClient,
  onProgress: (message: string) => void,
) {
  const existing = await fetchExisting(client);
  const publishedSettings = existing.settings.find((doc) => doc._id === SETTINGS_ID);
  const draftSettings = existing.settings.find((doc) => doc._id === `drafts.${SETTINGS_ID}`);
  const settingsAlreadyFilled =
    settingsHaveContent(publishedSettings) || settingsHaveContent(draftSettings);

  if (!settingsAlreadyFilled) {
    onProgress("Saving current store hours, phone, email, and homepage text…");
    const settingsDoc = {
      _id: SETTINGS_ID,
      _type: "okcStoreSettings" as const,
      ...LIVE_STORE_SETTINGS,
    };
    await client.createIfNotExists(settingsDoc);
    if (publishedSettings && !settingsHaveContent(publishedSettings)) {
      await client.patch(SETTINGS_ID).set(LIVE_STORE_SETTINGS).commit();
    }
    if (draftSettings && !settingsHaveContent(draftSettings)) {
      await client.createOrReplace({
        ...settingsDoc,
        _id: `drafts.${SETTINGS_ID}`,
      });
    }
  }

  const photosBySlot = new Map<string, ExistingPhoto>();
  for (const photo of existing.photos) {
    if (!photo.slot) continue;
    const current = photosBySlot.get(photo.slot);
    if (!current || photoHasImage(photo)) photosBySlot.set(photo.slot, photo);
  }

  const photosToLoad = LIVE_FEATURED_PHOTOS.filter((photo) => {
    const current = photosBySlot.get(photo.slot);
    return !photoHasImage(current);
  });

  let uploaded = 0;
  for (const photo of photosToLoad) {
    uploaded += 1;
    onProgress(`Uploading ${uploaded} of ${photosToLoad.length} photos…`);
    const asset = await uploadLivePhoto(client, photo.src);
    const documentId = photoDocumentId(photo.slot);
    const photoDoc = {
      _id: documentId,
      _type: "okcFeaturedPhoto" as const,
      slot: photo.slot,
      alt: photo.alt,
      caption: photo.caption,
      displayOrder: photo.displayOrder,
      active: true,
      image: {
        _type: "image" as const,
        asset: {
          _type: "reference" as const,
          _ref: asset._id,
        },
      },
    };

    const current = photosBySlot.get(photo.slot);
    if (current && !photoHasImage(current)) {
      await client
        .patch(current._id)
        .set({
          slot: photo.slot,
          alt: photo.alt,
          caption: photo.caption,
          displayOrder: photo.displayOrder,
          active: true,
          image: photoDoc.image,
        })
        .commit();
    } else {
      await client.createIfNotExists(photoDoc);
    }
  }

  return {
    settingsSkipped: settingsAlreadyFilled,
    photosLoaded: photosToLoad.length,
    photosAlreadyPresent: LIVE_FEATURED_PHOTOS.length - photosToLoad.length,
  };
}

function LoadLiveContentTool() {
  const client = useClient({ apiVersion: "2024-01-01" });
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const blogPosts = postsData as Array<{ title: string; slug: string }>;

  async function handleLoad() {
    setBusy(true);
    setError(null);
    setStatus("Checking what is already in Studio…");
    try {
      const result = await loadLiveContent(client.withConfig({ useCdn: false }), setStatus);
      const photoMessage =
        result.photosLoaded > 0
          ? `Loaded ${result.photosLoaded} current live photo${result.photosLoaded === 1 ? "" : "s"}.`
          : "Current live photos were already in Studio, so nothing was overwritten.";
      const settingsMessage = result.settingsSkipped
        ? "Store settings already had saved edits, so those were left unchanged."
        : "Store hours, phone, email, and homepage text are filled in.";
      setStatus(`Done! ${photoMessage} ${settingsMessage} Switch to Structure to view and edit them.`);
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : "The live content could not be loaded.";
      setError(message);
      setStatus(null);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      style={{
        minHeight: "100%",
        background: "#f6f6f8",
        color: "#1b1b1f",
        padding: "32px 20px 48px",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <div style={{ maxWidth: 760, margin: "0 auto" }}>
        <p style={{ margin: 0, letterSpacing: "0.12em", textTransform: "uppercase", fontSize: 12, color: "#6b6b76" }}>
          Rainier Arms OKC
        </p>
        <h1 style={{ margin: "8px 0 12px", fontSize: 32, lineHeight: 1.2 }}>Load Current Live Content</h1>
        <p style={{ margin: "0 0 20px", fontSize: 16, lineHeight: 1.6 }}>
          The Studio starts empty, so the current website photos and store details are hard to recognize.
          Click the button once to copy the live OKC photos, hours, phone, email, and homepage text into
          Studio. You will see real photo thumbnails and clear spot names such as Homepage — 2011s, Lights
          & Optics Card. This never overwrites edits the team already made.
        </p>
        <button
          type="button"
          onClick={handleLoad}
          disabled={busy}
          style={{
            appearance: "none",
            border: 0,
            borderRadius: 6,
            background: busy ? "#8a8a96" : "#c8102e",
            color: "white",
            fontSize: 16,
            fontWeight: 700,
            padding: "14px 18px",
            cursor: busy ? "wait" : "pointer",
          }}
        >
          {busy ? "Loading current live content…" : "Load Current Live Photos & Settings into Studio"}
        </button>
        {status ? (
          <p style={{ margin: "16px 0 0", fontSize: 15, lineHeight: 1.5 }}>{status}</p>
        ) : null}
        {error ? (
          <p style={{ margin: "16px 0 0", fontSize: 15, lineHeight: 1.5, color: "#9b1c1c" }}>{error}</p>
        ) : null}

        <section style={{ marginTop: 36 }}>
          <h2 style={{ fontSize: 20, marginBottom: 8 }}>What this loads</h2>
          <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.7 }}>
            <li>OKC Store Settings: current hours, (405) 764-0750, store email, and homepage headline text.</li>
            <li>
              {LIVE_FEATURED_PHOTOS.length} current live photos, each labeled with the exact website spot.
            </li>
            <li>The live website stays the same after loading, because these are the photos and words already on the site.</li>
          </ul>
        </section>

        <section style={{ marginTop: 28 }}>
          <h2 style={{ fontSize: 20, marginBottom: 8 }}>Current live photo spots</h2>
          <ol style={{ margin: 0, paddingLeft: 20, lineHeight: 1.7 }}>
            {LIVE_FEATURED_PHOTOS.map((photo) => (
              <li key={photo.slot}>{photo.title}</li>
            ))}
          </ol>
        </section>

        <section style={{ marginTop: 28 }}>
          <h2 style={{ fontSize: 20, marginBottom: 8 }}>Blog stories already on the live site</h2>
          <p style={{ marginTop: 0, lineHeight: 1.6 }}>
            These {blogPosts.length} journal stories already appear on /blog/. They stay on the live site as
            they are. Use OKC News & Blog Posts only when you want to add a new story.
          </p>
          <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.7 }}>
            {blogPosts.map((post) => (
              <li key={post.slug}>{post.title}</li>
            ))}
          </ul>
        </section>

        <section style={{ marginTop: 28 }}>
          <h2 style={{ fontSize: 20, marginBottom: 8 }}>Events</h2>
          <p style={{ margin: 0, lineHeight: 1.6 }}>
            The Events page already has the current Cars & Calibers and demo-day copy. Add a Studio event
            only when you have a new date or special to publish.
          </p>
        </section>
      </div>
    </div>
  );
}

export const loadLiveContentTool = definePlugin({
  name: "load-live-content",
  tools: [
    {
      name: "load-live",
      title: "Load Live Site",
      icon: DownloadIcon,
      component: LoadLiveContentTool,
    },
  ],
});

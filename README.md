# Rainier Arms Oklahoma City

Modern Next.js rebuild of [rainierarmsokc.com](https://rainierarmsokc.com/).

## Store facts

- Address: 3208 Cooke Way, Oklahoma City, OK 73179
- Phone: (405) 764-0750
- Hours: Mon–Sat 10:00 AM – 6:00 PM CT, closed Sunday
- Email: set in `src/lib/site-config.ts` (`STORE_EMAIL`)

## Develop

```bash
npm install
npm run dev
```

## Apply form

Copy `.env.example` and set `RESEND_API_KEY`. Applications post to `/api/apply/` and default to `jordan@rainierarms.com`.

## Sanity Studio

Editors manage store updates, photos, events, and news at `/studio/`. The Studio uses Sanity project `ap78l3lq` and dataset `production` unless `NEXT_PUBLIC_SANITY_PROJECT_ID` or `NEXT_PUBLIC_SANITY_DATASET` is set.

Drafts stay private until someone clicks **Publish**. If Sanity has no published override yet, the website keeps the current static copy, photos, hours, and phone number.

If OKC Featured Photos or OKC Store Settings look empty, open the **Load Live Site** tab in Studio and click **Load Current Live Photos & Settings into Studio**. That copies the current live photos and store details into Studio with thumbnails and clear spot names, and it never overwrites edits the team already made.

Before the team can sign in on a deployed site, add these CORS origins in the Sanity project with credentials allowed:

- `http://localhost:3000`
- `https://rainierarms-okc.vercel.app`
- `https://rainierarmsokc.com`
- `https://www.rainierarmsokc.com`

Invite John, Jonah, Jordan, Ari, Terry, and Daniel as project members. Optional SEO fields on Store Settings, Events, and News posts override page titles, descriptions, and share images only after Publish. Empty SEO fields keep the current static metadata.

## Google reviews

Set `GOOGLE_PLACES_API_KEY` to load live Google Places ratings and review cards on the homepage. `GOOGLE_PLACE_ID` is optional and defaults to the Oklahoma City store. The key stays on the server.

## Scripts

- `npm run build`
- `npx tsc --noEmit`

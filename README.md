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

## Google reviews

Set `GOOGLE_PLACES_API_KEY` to load live Google Places ratings and review cards on the homepage. `GOOGLE_PLACE_ID` is optional and defaults to the Oklahoma City store. The key stays on the server.

## Scripts

- `npm run build`
- `npx tsc --noEmit`

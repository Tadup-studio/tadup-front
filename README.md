# TadUp

TadUp’s landing page presents the studio’s services and packs and gives visitors a way to request the free Idea Discovery diagnostic.

## Run locally

```sh
npm ci
npm run dev
```

Open the local URL printed by Next.js. Use `npm run lint`, `npx tsc --noEmit`, and `npm run build` to check the project. Set `TADUP_SITE_URL` to the final public origin before a production build so canonical and social sharing metadata use the right host.

## Project layout

- `app/` contains the App Router entry point, metadata and CSS design tokens.
- `components/landing/` contains the page sections, navigation, horizontal pack carousel and progress-based motion. ScrollTrigger is loaded only when motion is allowed.
- `components/lead/` contains the delayed invitation, Radix dialog and shared form. The form validates inputs and simulates a submission in the browser in both development and production.
- `lib/content.ts` holds copy, services, packs and contact details. `lib/lead.ts` holds validation and timing. The artwork under `public/tadup/` comes from the landing design, with photographs served as WebP.

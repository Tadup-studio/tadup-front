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
- `components/lead/` contains the delayed invitation, Radix dialog, shared form and production contact options.
- `lib/content.ts` holds copy, services, packs and contact details. `lib/lead.ts` holds validation and timing. The artwork under `public/tadup/` comes from the landing design, with photographs served as WebP.

The display font is Affinik where installed locally, with Raleway as the fallback. Apply a licensed Affinik webfont to the display token when that file is available. The Events link opens the workshop and partnership section. The footer uses the verified email and phone in the catalogue.

## Lead submission

Development validates the form and runs an in-memory mock. Production uses the catalogue email and phone links, and the email’s subject reflects the selected service or pack. The browser stores only a session flag and a dismissal timestamp. The invitation thresholds are configurable in `leadPromptConfig`.

To connect a submission service, replace the production `null` in `lib/lead-submission.ts` with a `LeadSubmissionAdapter`. Forward the supplied abort signal and report `sent` only after a confirmed submission. Keep CRM credentials on the receiving server, validate incoming data there, and use the independent newsletter opt-in only for newsletter subscriptions. The app currently has no submission endpoint.

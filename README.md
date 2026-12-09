# TadUp

TadUp’s landing page presents the studio’s services and packs and gives visitors a way to request the free Idea Discovery diagnostic.

## Run locally

```sh
npm ci
npm run dev
```

Open the local URL printed by Next.js. Use `npm run lint`, `npx tsc --noEmit`, and `npm run build` to check the project. Set `TADUP_SITE_URL` to the final public origin before a production build so canonical and social sharing metadata use the right host.

## Test Google Sheets locally

Enable the Google Sheets API in your Google Cloud project. Share the spreadsheet with the service account as an Editor and keep its downloaded JSON key outside the repository. Use a test tab such as `Leads Test` with these columns in row 1, in order.

Submitted At (UTC), Lead ID, Full Name, Email, Phone, Project Stage, Service or Pack, Description, Newsletter Opt-in, Form Source

Run the following in PowerShell from the project folder, replacing the key path and the spreadsheet ID. The ID is the part of the spreadsheet URL between `/d/` and `/edit`.

```powershell
npm ci
$env:GOOGLE_SHEETS_SERVICE_ACCOUNT_JSON = Get-Content -Raw -LiteralPath 'C:\path\to\service-account.json' | ConvertFrom-Json | ConvertTo-Json -Compress
$env:GOOGLE_SHEETS_SPREADSHEET_ID = 'your-spreadsheet-id'
$env:GOOGLE_SHEETS_TAB = 'Leads Test'
npm run dev
```

Open the local site and submit a clearly labeled test lead from the contact section and another from the popup. Each should show **Request sent** and add one row to the test tab. Check the phone number, selected service or pack, newsletter flag and form source. The popup leaves project stage and description blank. Try an invalid phone number and confirm it adds no row.

Opening `/api/leads` on the local site shows the configured mode. `live` means the values loaded. A successful form submission verifies Google access. If a write fails, check the terminal for the Google response status. Google HTTP 403 usually points to the API being disabled or the service account lacking access. Check the spreadsheet ID and exact tab name for HTTP 404 or 400. The form simulates submission in the browser when all three variables are absent.

## Verify on Netlify

Use the existing Next.js build on Netlify so the `/api/leads` route runs server-side. Set the same three variables in the Netlify dashboard for the deploy context you want to test, using **Functions** scope if available. Mark the JSON value as secret. Use the test tab for a Deploy Preview and the real leads tab for Production. Keep the credential server-side by using the variable names above.

Redeploy after saving the variables. Open `/api/leads` on that deployment and confirm it reports `live`. Submit a clearly labeled lead from each form and check that exactly one row per submission appears in the intended tab. Use Netlify function logs for submission errors.

## Project layout

- `app/` contains the App Router entry point, metadata and CSS design tokens.
- `components/landing/` contains the page sections, navigation, horizontal pack carousel and progress-based motion. ScrollTrigger is loaded only when motion is allowed.
- `components/lead/` contains the delayed invitation, Radix dialog and shared form. `app/api/leads/` validates submissions and sends them to Google Sheets when configured.
- `lib/content.ts` holds copy, services, packs and contact details. `lib/lead.ts` holds validation and timing. The artwork under `public/tadup/` comes from the landing design, with photographs served as WebP.

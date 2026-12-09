import "server-only";
import { randomUUID } from "node:crypto";
import { JWT } from "google-auth-library";
import { z } from "zod";
import { leadInterestLabel, type LeadSubmission } from "./lead";

const credentialsSchema = z.object({
  type: z.literal("service_account"),
  client_email: z.email(),
  private_key: z.string().min(1),
});

export function getSheetsConfig() {
  const json = process.env.GOOGLE_SHEETS_SERVICE_ACCOUNT_JSON?.trim();
  const spreadsheetId = process.env.GOOGLE_SHEETS_SPREADSHEET_ID?.trim();
  const tab = process.env.GOOGLE_SHEETS_TAB?.trim();
  if (!json && !spreadsheetId && !tab) return null;
  if (!json || !spreadsheetId || !/^[A-Za-z0-9_-]+$/.test(spreadsheetId)) {
    throw new Error("Set a Google service account JSON key and a valid spreadsheet ID.");
  }

  let credentials;
  try {
    credentials = credentialsSchema.parse(JSON.parse(json));
  } catch {
    throw new Error("GOOGLE_SHEETS_SERVICE_ACCOUNT_JSON must contain a service account JSON key.");
  }

  return { credentials, spreadsheetId, tab: tab || "Leads" };
}

type SheetsConfig = NonNullable<ReturnType<typeof getSheetsConfig>>;

let auth: JWT | undefined;

export async function appendLead({ credentials, spreadsheetId, tab }: SheetsConfig, { lead, source }: LeadSubmission) {
  auth ??= new JWT({
    email: credentials.client_email,
    key: credentials.private_key,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    transporterOptions: { timeout: 6000 },
  });

  let token;
  try {
    ({ token } = await auth.getAccessToken());
  } catch {
    throw new Error("Google authentication failed. Check that the service account key is active.");
  }
  if (!token) throw new Error("Google did not return an access token.");

  const range = encodeURIComponent(`'${tab.replace(/'/g, "''")}'!A:J`);
  const url = new URL(`https://sheets.googleapis.com/v4/spreadsheets/${spreadsheetId}/values/${range}:append`);
  url.search = new URLSearchParams({ valueInputOption: "RAW", insertDataOption: "INSERT_ROWS" }).toString();
  const row = [
    new Date().toISOString(), randomUUID(), lead.name, lead.email, lead.phone, lead.stage,
    leadInterestLabel(lead.interest), lead.description, lead.newsletter, source,
  ];

  let response;
  try {
    response = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ values: [row] }),
      signal: AbortSignal.timeout(10000),
    });
  } catch {
    throw new Error("The Google Sheets write could not be confirmed.");
  }
  if (!response.ok) throw new Error(`Google Sheets rejected the write (HTTP ${response.status}).`);
  const result = await response.json().catch(() => null);
  if (result?.updates?.updatedRows !== 1) throw new Error("Google Sheets did not confirm a row was added.");
}

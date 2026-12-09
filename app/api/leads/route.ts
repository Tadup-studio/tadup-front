import { connection } from "next/server";
import { leadSubmissionSchema } from "@/lib/lead";
import { appendLead, getSheetsConfig } from "@/lib/lead-sheets";

function unavailable(error: unknown) {
  console.error("[leads]", error instanceof Error ? error.message : "Lead submission failed.");
  return Response.json({ status: "error" }, { status: 503 });
}

export async function GET() {
  await connection();
  try {
    return Response.json({ mode: getSheetsConfig() ? "live" : "demo" }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    return unavailable(error);
  }
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (contentType !== "application/json") return Response.json({ status: "error" }, { status: 415 });

  const body = await request.text().catch(() => "");
  if (body.length > 16_384) return Response.json({ status: "error" }, { status: 413 });
  let input: unknown;
  try {
    input = JSON.parse(body);
  } catch {
    return Response.json({ status: "invalid" }, { status: 400 });
  }
  const submission = leadSubmissionSchema.safeParse(input);
  if (!submission.success) return Response.json({ status: "invalid" }, { status: 400 });

  try {
    const config = getSheetsConfig();
    if (!config) return Response.json({ status: "error" }, { status: 503 });
    await appendLead(config, submission.data);
    return Response.json({ status: "sent" }, { status: 201 });
  } catch (error) {
    return unavailable(error);
  }
}

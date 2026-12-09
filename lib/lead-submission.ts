import type { LeadSubmission } from "./lead";

type LeadResult = { status: "sent" } | { status: "demo" };

export interface LeadSubmissionAdapter {
  submit(submission: LeadSubmission, signal: AbortSignal): Promise<LeadResult>;
}

export const leadSubmissionAdapter: LeadSubmissionAdapter = {
  async submit(submission, signal) {
    const check = await fetch("/api/leads", { cache: "no-store", signal });
    if (!check.ok) throw new Error("Lead submission unavailable.");
    const { mode } = await check.json();

    if (mode === "live") {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submission),
        signal,
      });
      if (!response.ok || (await response.json()).status !== "sent") {
        throw new Error("Lead submission failed.");
      }
      return { status: "sent" };
    }

    if (mode !== "demo") throw new Error("Unknown lead submission mode.");
    signal.throwIfAborted();
    await new Promise<void>((resolve, reject) => {
      const timeout = window.setTimeout(() => {
        signal.removeEventListener("abort", abort);
        resolve();
      }, 550);
      function abort() {
        window.clearTimeout(timeout);
        reject(signal.reason);
      }
      signal.addEventListener("abort", abort, { once: true });
    });
    return { status: "demo" };
  },
};

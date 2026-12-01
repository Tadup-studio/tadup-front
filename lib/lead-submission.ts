import type { Lead } from "./lead";

type LeadResult = { status: "sent" } | { status: "demo" };

export interface LeadSubmissionAdapter {
  submit(lead: Lead, signal: AbortSignal): Promise<LeadResult>;
}

export const leadSubmissionAdapter: LeadSubmissionAdapter | null =
  process.env.NODE_ENV === "development"
    ? {
        async submit(_lead, signal) {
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
      }
    : null;

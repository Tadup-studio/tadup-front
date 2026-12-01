"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { business } from "@/lib/content";
import type { LeadInterest } from "@/lib/lead";
import { LeadForm } from "./lead-form";

export default function LeadDialog({ open, interest, onDismiss, restoreFocus }: {
  open: boolean;
  interest?: LeadInterest;
  onDismiss: () => void;
  restoreFocus: () => void;
}) {
  const isPartner = interest === "partnership";

  return (
    <Dialog.Root open={open} onOpenChange={(next) => { if (!next) onDismiss(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="lead-overlay" />
        <Dialog.Content
          className="lead-dialog"
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            document.getElementById("lead-dialog-title")?.focus();
          }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            restoreFocus();
          }}
        >
          <div className="dialog-actions">
            <Dialog.Close className="dialog-close" aria-label="Close dialog">
              <span aria-hidden="true">×</span>
            </Dialog.Close>
          </div>
          <div className="lead-dialog-header">
            <span className="eyebrow">{isPartner ? "Work with TadUp" : "From Idea to Startup"}</span>
            <Dialog.Title id="lead-dialog-title" tabIndex={-1}>
              {isPartner ? "Become a partner" : "Start with a free diagnostic."}
            </Dialog.Title>
            <Dialog.Description>
              {isPartner ? "Bring TadUp’s workshops, competitions or support programs to your community." : business.diagnostic}
            </Dialog.Description>
          </div>
          <div className="lead-dialog-body"><LeadForm key={interest ?? "diagnostic"} interest={interest} compact /></div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
